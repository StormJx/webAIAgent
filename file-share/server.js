import crypto from "node:crypto";
import fs from "node:fs";
import http from "node:http";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { WebSocketServer } from "ws";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PUBLIC_DIR = path.join(__dirname, "public");
const PORT = Number(process.env.PORT) || 3789;
const MAX_SIGNAL_BYTES = 64 * 1024;
const ROOM_CODE_RE = /^[A-Z0-9]{4,8}$/;

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".svg": "image/svg+xml",
  ".json": "application/json; charset=utf-8",
  ".ico": "image/x-icon",
  ".webmanifest": "application/manifest+json",
};

const clients = new Map();

function normalizeIp(ip) {
  if (!ip) return "";
  if (ip.startsWith("::ffff:")) return ip.slice(7);
  if (ip === "::1") return "127.0.0.1";
  return ip;
}

function clientIp(req) {
  const forwarded = req.headers["x-forwarded-for"];
  if (typeof forwarded === "string" && forwarded.trim()) {
    return normalizeIp(forwarded.split(",")[0].trim());
  }
  return normalizeIp(req.socket.remoteAddress || "");
}

function isPrivateIpv4(ip) {
  const parts = ip.split(".").map(Number);
  if (parts.length !== 4 || parts.some((n) => !Number.isInteger(n) || n < 0 || n > 255)) {
    return false;
  }
  if (parts[0] === 10 || parts[0] === 127) return true;
  if (parts[0] === 192 && parts[1] === 168) return true;
  if (parts[0] === 172 && parts[1] >= 16 && parts[1] <= 31) return true;
  return false;
}

function networkRoom(ip) {
  if (!ip || ip === "127.0.0.1") return "lan:local";
  if (isPrivateIpv4(ip)) {
    return "lan:" + ip.split(".").slice(0, 3).join(".");
  }
  return "wan:" + ip;
}

function lanAddresses() {
  const result = [];
  for (const list of Object.values(os.networkInterfaces())) {
    for (const item of list || []) {
      if (item.family === "IPv4" && !item.internal) {
        result.push(item.address);
      }
    }
  }
  return result;
}

function safeJoin(root, requestPath) {
  const decoded = decodeURIComponent(requestPath.split("?")[0]);
  const resolved = path.normalize(path.join(root, decoded));
  if (!resolved.startsWith(root)) return null;
  return resolved;
}

function send(ws, payload) {
  if (ws.readyState === ws.OPEN) {
    ws.send(JSON.stringify(payload));
  }
}

function peersFor(client) {
  const peers = [];
  for (const other of clients.values()) {
    if (other.id === client.id) continue;
    const sameNetwork = other.networkRoom === client.networkRoom;
    const sameRoom = Boolean(client.customRoom) && other.customRoom === client.customRoom;
    if (!sameNetwork && !sameRoom) continue;
    peers.push({
      id: other.id,
      name: other.name,
      via: sameNetwork && sameRoom ? "both" : sameRoom ? "room" : "network",
    });
  }
  peers.sort((a, b) => a.name.localeCompare(b.name, "zh-CN"));
  return peers;
}

function canReach(from, toId) {
  const target = clients.get(toId);
  if (!target) return false;
  return peersFor(from).some((peer) => peer.id === toId);
}

function broadcastPeerLists() {
  for (const client of clients.values()) {
    send(client.ws, {
      type: "peers",
      room: client.customRoom,
      peers: peersFor(client),
    });
  }
}

function sanitizeName(name) {
  const text = String(name || "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 24);
  return text || "未命名设备";
}

function sanitizeRoom(code) {
  const text = String(code || "")
    .trim()
    .toUpperCase();
  if (!text) return null;
  return ROOM_CODE_RE.test(text) ? text : undefined;
}

const server = http.createServer((req, res) => {
  const urlPath = req.url === "/" ? "/index.html" : req.url || "/index.html";
  const filePath = safeJoin(PUBLIC_DIR, urlPath);
  if (!filePath) {
    res.writeHead(400);
    res.end("Bad request");
    return;
  }

  fs.stat(filePath, (err, stat) => {
    const target = !err && stat.isDirectory() ? path.join(filePath, "index.html") : filePath;
    fs.readFile(target, (readErr, data) => {
      if (readErr) {
        res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
        res.end("Not found");
        return;
      }
      const ext = path.extname(target);
      res.writeHead(200, {
        "Content-Type": MIME[ext] || "application/octet-stream",
        "Cache-Control": "no-cache",
        "X-Content-Type-Options": "nosniff",
      });
      res.end(data);
    });
  });
});

const wss = new WebSocketServer({ server, maxPayload: MAX_SIGNAL_BYTES });

wss.on("connection", (ws, req) => {
  const ip = clientIp(req);
  const client = {
    id: crypto.randomUUID(),
    ws,
    ip,
    networkRoom: networkRoom(ip),
    customRoom: null,
    name: "未命名设备",
    alive: true,
  };
  clients.set(client.id, client);

  send(ws, {
    type: "welcome",
    id: client.id,
    maxFileBytes: 200 * 1024 * 1024,
  });
  broadcastPeerLists();

  ws.on("pong", () => {
    client.alive = true;
  });

  ws.on("message", (raw) => {
    let message;
    try {
      message = JSON.parse(String(raw));
    } catch {
      return;
    }
    if (!message || typeof message !== "object") return;

    if (message.type === "hello") {
      client.name = sanitizeName(message.name);
      broadcastPeerLists();
      return;
    }

    if (message.type === "set-name") {
      client.name = sanitizeName(message.name);
      broadcastPeerLists();
      return;
    }

    if (message.type === "join-room") {
      const room = sanitizeRoom(message.room);
      if (room === undefined) {
        send(ws, { type: "error", message: "房间码须为 4 到 8 位字母或数字" });
        return;
      }
      client.customRoom = room;
      broadcastPeerLists();
      return;
    }

    if (message.type === "leave-room") {
      client.customRoom = null;
      broadcastPeerLists();
      return;
    }

    if (message.type === "signal") {
      const to = String(message.to || "");
      if (!canReach(client, to)) return;
      const target = clients.get(to);
      send(target.ws, {
        type: "signal",
        from: client.id,
        data: message.data,
      });
    }
  });

  ws.on("close", () => {
    clients.delete(client.id);
    broadcastPeerLists();
  });
});

const heartbeat = setInterval(() => {
  for (const client of clients.values()) {
    if (!client.alive) {
      client.ws.terminate();
      clients.delete(client.id);
      continue;
    }
    client.alive = false;
    client.ws.ping();
  }
  broadcastPeerLists();
}, 30000);

server.listen(PORT, "0.0.0.0", () => {
  const urls = [`http://127.0.0.1:${PORT}`];
  for (const ip of lanAddresses()) {
    urls.push(`http://${ip}:${PORT}`);
  }
  console.log("局域网传文件已启动，无需登录。");
  console.log("请让同一 WiFi 下的设备打开：");
  for (const url of urls) console.log("  " + url);
});

function shutdown() {
  clearInterval(heartbeat);
  wss.close();
  server.close(() => process.exit(0));
}

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);
