(() => {
  "use strict";

  const MAX_FILE_BYTES = 200 * 1024 * 1024;
  const MAX_TEXT_CHARS = 20000;
  const CHUNK_SIZE = 16 * 1024;
  const BUFFER_HIGH = 1024 * 1024;
  const NAME_KEY = "lan-file-share-name";

  const deviceNameInput = document.getElementById("deviceName");
  const connState = document.getElementById("connState");
  const peerList = document.getElementById("peerList");
  const peerHint = document.getElementById("peerHint");
  const dropzone = document.getElementById("dropzone");
  const fileInput = document.getElementById("fileInput");
  const targetHint = document.getElementById("targetHint");
  const transferList = document.getElementById("transferList");
  const textForm = document.getElementById("textForm");
  const textInput = document.getElementById("textInput");
  const textHint = document.getElementById("textHint");
  const textList = document.getElementById("textList");
  const roomForm = document.getElementById("roomForm");
  const roomInput = document.getElementById("roomInput");
  const leaveRoomBtn = document.getElementById("leaveRoom");
  const roomState = document.getElementById("roomState");
  const incomingDialog = document.getElementById("incomingDialog");
  const incomingText = document.getElementById("incomingText");

  const state = {
    id: null,
    peers: [],
    selectedId: null,
    room: null,
    ws: null,
    connections: new Map(),
    pendingIncoming: null,
  };

  function randomName() {
    const left = ["安静", "清晨", "路过", "晚风", "南窗", "青石"];
    const right = ["手机", "电脑", "平板", "旅人", "纸船", "台灯"];
    return left[Math.floor(Math.random() * left.length)] + right[Math.floor(Math.random() * right.length)];
  }

  function loadName() {
    const saved = localStorage.getItem(NAME_KEY);
    const name = saved || randomName();
    localStorage.setItem(NAME_KEY, name);
    deviceNameInput.value = name;
    return name;
  }

  function setConn(text, kind) {
    connState.textContent = text;
    connState.className = "state" + (kind ? " " + kind : "");
  }

  function formatSize(bytes) {
    if (bytes < 1024) return bytes + " B";
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB";
    return (bytes / (1024 * 1024)).toFixed(1) + " MB";
  }

  function safeFileName(name) {
    return String(name || "未命名文件").replace(/[\\/:*?"<>|]/g, "_").slice(0, 180);
  }

  function makeId() {
    if (globalThis.crypto && typeof crypto.randomUUID === "function") {
      return crypto.randomUUID();
    }
    const bytes = new Uint8Array(16);
    if (globalThis.crypto && typeof crypto.getRandomValues === "function") {
      crypto.getRandomValues(bytes);
    } else {
      for (let i = 0; i < bytes.length; i += 1) bytes[i] = Math.floor(Math.random() * 256);
    }
    bytes[6] = (bytes[6] & 0x0f) | 0x40;
    bytes[8] = (bytes[8] & 0x3f) | 0x80;
    const hex = Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0")).join("");
    return hex.slice(0, 8) + "-" + hex.slice(8, 12) + "-" + hex.slice(12, 16) + "-" + hex.slice(16, 20) + "-" + hex.slice(20);
  }

  function peerById(id) {
    return state.peers.find((peer) => peer.id === id) || null;
  }

  function renderPeers() {
    peerList.innerHTML = "";
    if (!state.peers.length) {
      const empty = document.createElement("div");
      empty.className = "empty";
      empty.innerHTML = "<strong>还没有发现其他设备</strong><small>请确认对方也打开了这个页面，并且连着同一个 WiFi。</small>";
      peerList.appendChild(empty);
      peerHint.textContent = "打开另一台设备上的同一页面后，会出现在这里。";
      if (state.ws && state.ws.readyState === WebSocket.OPEN) {
        setConn("已连接，正在寻找附近设备", "ok");
      }
      return;
    }

    peerHint.textContent = "点选一台设备，再发送文件或文字。";
    if (state.ws && state.ws.readyState === WebSocket.OPEN) {
      setConn("已连接，发现 " + state.peers.length + " 台设备", "ok");
    }
    for (const peer of state.peers) {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "peer" + (peer.id === state.selectedId ? " selected" : "");
      button.dataset.id = peer.id;
      const via = peer.via === "room" ? "房间码" : peer.via === "both" ? "同一网络 · 房间码" : "同一网络";
      button.innerHTML = "<strong></strong><small></small>";
      button.querySelector("strong").textContent = peer.name;
      button.querySelector("small").textContent = via;
      button.addEventListener("click", () => {
        state.selectedId = peer.id;
        targetHint.textContent = "将发送给：" + peer.name;
        renderPeers();
      });
      peerList.appendChild(button);
    }
  }

  function addTransfer(entry) {
    const item = document.createElement("li");
    item.className = "transfer";
    item.dataset.id = entry.id;
    item.innerHTML =
      '<div class="transfer__row"><strong></strong><small class="status"></small></div>' +
      '<small class="meta"></small>' +
      '<div class="bar"><span></span></div>';
    item.querySelector("strong").textContent = entry.name;
    item.querySelector(".meta").textContent = entry.meta;
    item.querySelector(".status").textContent = entry.status;
    transferList.prepend(item);
    return item;
  }

  function updateTransfer(id, patch) {
    const item = transferList.querySelector('[data-id="' + id + '"]');
    if (!item) return;
    if (patch.status) item.querySelector(".status").textContent = patch.status;
    if (patch.meta) item.querySelector(".meta").textContent = patch.meta;
    if (typeof patch.ratio === "number") {
      item.querySelector(".bar > span").style.width = Math.max(0, Math.min(100, patch.ratio * 100)) + "%";
    }
  }

  function sendSignal(to, data) {
    if (!state.ws || state.ws.readyState !== WebSocket.OPEN) return;
    state.ws.send(JSON.stringify({ type: "signal", to, data }));
  }

  function getConnection(peerId) {
    let conn = state.connections.get(peerId);
    if (conn) return conn;

    const pc = new RTCPeerConnection({
      iceServers: [{ urls: "stun:stun.l.google.com:19302" }],
    });
    conn = {
      pc,
      channel: null,
      makingOffer: false,
      pendingIce: [],
      queue: Promise.resolve(),
    };
    state.connections.set(peerId, conn);

    pc.onicecandidate = (event) => {
      if (event.candidate) {
        sendSignal(peerId, { kind: "ice", candidate: event.candidate });
      }
    };

    pc.onconnectionstatechange = () => {
      if (["failed", "disconnected", "closed"].includes(pc.connectionState)) {
        closeConnection(peerId);
      }
    };

    pc.ondatachannel = (event) => {
      bindChannel(peerId, event.channel);
    };

    return conn;
  }

  function closeConnection(peerId) {
    const conn = state.connections.get(peerId);
    if (!conn) return;
    try { conn.channel && conn.channel.close(); } catch {}
    try { conn.pc.close(); } catch {}
    state.connections.delete(peerId);
  }

  function bindChannel(peerId, channel) {
    const conn = getConnection(peerId);
    conn.channel = channel;
    channel.binaryType = "arraybuffer";

    const incoming = {
      meta: null,
      chunks: [],
      received: 0,
      transferId: null,
    };

    let incomingChain = Promise.resolve();
    channel.onmessage = (event) => {
      incomingChain = incomingChain.then(() => handleChannelMessage(event)).catch(() => {});
    };

    async function handleChannelMessage(event) {
      if (typeof event.data === "string") {
        const message = JSON.parse(event.data);
        if (message.t === "meta") {
          incoming.meta = message;
          incoming.chunks = [];
          incoming.received = 0;
          incoming.transferId = message.id;
          const accepted = await askReceive(peerId, message);
          channel.send(JSON.stringify({ t: accepted ? "accept" : "reject", id: message.id }));
          if (accepted) {
            addTransfer({
              id: message.id,
              name: message.name,
              meta: "来自 " + (peerById(peerId)?.name || "对方") + " · " + formatSize(message.size),
              status: "接收中",
            });
          }
          if (!accepted) incoming.meta = null;
          return;
        }

        if (message.t === "accept" || message.t === "reject") {
          const accepted = message.t === "accept";
          if (conn.waitingAccept) {
            conn.waitingAccept.resolve(accepted);
            conn.waitingAccept = null;
          } else {
            conn.earlyAccept = accepted;
          }
          return;
        }

        if (message.t === "text") {
          showReceivedText(peerId, message);
          return;
        }

        if (message.t === "done" && incoming.meta && incoming.meta.id === message.id) {
          const blob = new Blob(incoming.chunks, { type: incoming.meta.mime || "application/octet-stream" });
          downloadBlob(blob, incoming.meta.name);
          updateTransfer(message.id, { status: "已保存", ratio: 1 });
          incoming.meta = null;
          incoming.chunks = [];
        }
        return;
      }

      if (!incoming.meta) return;
      incoming.chunks.push(event.data);
      incoming.received += event.data.byteLength;
      updateTransfer(incoming.transferId, {
        ratio: incoming.meta.size ? incoming.received / incoming.meta.size : 0,
        status: "接收中 " + formatSize(incoming.received),
      });
    }
  }

  function showReceivedText(peerId, message) {
    const text = String(message.text || "");
    if (!text) return;
    const item = document.createElement("li");
    item.className = "text-item";
    item.innerHTML =
      '<div class="text-item__row"><small></small><button type="button" class="ghost">复制</button></div><p></p>';
    item.querySelector("small").textContent = "来自 " + (peerById(peerId)?.name || "对方");
    item.querySelector("p").textContent = text;
    item.querySelector("button").addEventListener("click", async () => {
      const button = item.querySelector("button");
      try {
        await copyText(text);
        button.textContent = "已复制";
        setTimeout(() => { button.textContent = "复制"; }, 1500);
      } catch {
        button.textContent = "请手动复制";
      }
    });
    textList.prepend(item);
  }

  async function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return;
    }
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.left = "-9999px";
    document.body.appendChild(area);
    area.select();
    const ok = document.execCommand("copy");
    area.remove();
    if (!ok) throw new Error("copy failed");
  }

  function askReceive(peerId, meta) {
    const from = peerById(peerId)?.name || "对方设备";
    incomingText.textContent =
      from + " 想发送「" + meta.name + "」（" + formatSize(meta.size) + "）。接收后会下载到这台设备。";
    incomingDialog.showModal();
    return new Promise((resolve) => {
      const onClose = () => {
        incomingDialog.removeEventListener("close", onClose);
        resolve(incomingDialog.returnValue === "accept");
      };
      incomingDialog.addEventListener("close", onClose);
    });
  }

  function downloadBlob(blob, name) {
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = safeFileName(name);
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 4000);
  }

  async function ensureChannel(peerId) {
    const conn = getConnection(peerId);
    if (conn.channel && conn.channel.readyState === "open") return conn.channel;

    if (!conn.makingOffer) {
      conn.makingOffer = true;
      const channel = conn.pc.createDataChannel("files");
      bindChannel(peerId, channel);
      const offer = await conn.pc.createOffer();
      await conn.pc.setLocalDescription(offer);
      sendSignal(peerId, { kind: "offer", sdp: conn.pc.localDescription });
    }

    await waitFor(() => conn.channel && conn.channel.readyState === "open", 12000);
    conn.makingOffer = false;
    if (!conn.channel || conn.channel.readyState !== "open") {
      throw new Error("无法连上对方设备，请确认双方页面都还开着");
    }
    return conn.channel;
  }

  function waitFor(check, timeoutMs) {
    return new Promise((resolve, reject) => {
      const start = Date.now();
      const timer = setInterval(() => {
        if (check()) {
          clearInterval(timer);
          resolve();
        } else if (Date.now() - start > timeoutMs) {
          clearInterval(timer);
          reject(new Error("连接超时"));
        }
      }, 50);
    });
  }

  async function handleSignal(from, data) {
    const conn = getConnection(from);
    if (data.kind === "offer") {
      await conn.pc.setRemoteDescription(data.sdp);
      await flushIce(conn);
      const answer = await conn.pc.createAnswer();
      await conn.pc.setLocalDescription(answer);
      sendSignal(from, { kind: "answer", sdp: conn.pc.localDescription });
      return;
    }
    if (data.kind === "answer") {
      await conn.pc.setRemoteDescription(data.sdp);
      await flushIce(conn);
      return;
    }
    if (data.kind === "ice" && data.candidate) {
      if (!conn.pc.remoteDescription) {
        conn.pendingIce.push(data.candidate);
        return;
      }
      try {
        await conn.pc.addIceCandidate(data.candidate);
      } catch {}
    }
  }

  async function flushIce(conn) {
    const pending = conn.pendingIce.splice(0);
    for (const candidate of pending) {
      try {
        await conn.pc.addIceCandidate(candidate);
      } catch {}
    }
  }

  function waitAccept(conn) {
    if (typeof conn.earlyAccept === "boolean") {
      const accepted = conn.earlyAccept;
      conn.earlyAccept = undefined;
      return Promise.resolve(accepted);
    }
    return new Promise((resolve) => {
      conn.waitingAccept = { resolve };
    });
  }

  async function sendFiles(files) {
    const peer = peerById(state.selectedId);
    if (!peer) {
      targetHint.textContent = "请先点选一台接收设备";
      return;
    }

    const list = Array.from(files);
    const total = list.reduce((sum, file) => sum + file.size, 0);
    if (!list.length) return;
    if (total > MAX_FILE_BYTES) {
      targetHint.textContent = "这次选择的文件合计超过 200MB";
      return;
    }

    const conn = getConnection(peer.id);
    conn.queue = conn.queue.then(() => sendFilesNow(peer, list)).catch((error) => {
      targetHint.textContent = error.message || "发送失败";
    });
    await conn.queue;
  }

  async function sendFilesNow(peer, files) {
    const channel = await ensureChannel(peer.id);

    for (const file of files) {
      const transferId = makeId();
      addTransfer({
        id: transferId,
        name: file.name,
        meta: "发给 " + peer.name + " · " + formatSize(file.size),
        status: "等待对方确认",
      });

      const acceptedPromise = waitAccept(connFor(peer.id));
      channel.send(JSON.stringify({
        t: "meta",
        id: transferId,
        name: safeFileName(file.name),
        size: file.size,
        mime: file.type || "application/octet-stream",
      }));

      const accepted = await acceptedPromise;
      if (!accepted) {
        updateTransfer(transferId, { status: "对方已拒绝" });
        continue;
      }

      updateTransfer(transferId, { status: "发送中" });
      let offset = 0;
      while (offset < file.size) {
        while (channel.bufferedAmount > BUFFER_HIGH) {
          await new Promise((resolve) => setTimeout(resolve, 20));
        }
        const slice = file.slice(offset, offset + CHUNK_SIZE);
        const buffer = await slice.arrayBuffer();
        channel.send(buffer);
        offset += buffer.byteLength;
        updateTransfer(transferId, {
          ratio: offset / file.size,
          status: "发送中 " + formatSize(offset),
        });
      }
      channel.send(JSON.stringify({ t: "done", id: transferId }));
      updateTransfer(transferId, { status: "已发送", ratio: 1 });
    }
  }

  function connFor(peerId) {
    return getConnection(peerId);
  }

  async function sendText() {
    const peer = peerById(state.selectedId);
    const text = textInput.value.replace(/\s+$/g, "");
    if (!peer) {
      textHint.textContent = "请先点选一台接收设备";
      return;
    }
    if (!text.trim()) {
      textHint.textContent = "请先输入要发送的文字";
      return;
    }
    if (text.length > MAX_TEXT_CHARS) {
      textHint.textContent = "文字太长了，请缩短后再发";
      return;
    }

    const conn = getConnection(peer.id);
    conn.queue = conn.queue.then(async () => {
      const channel = await ensureChannel(peer.id);
      channel.send(JSON.stringify({ t: "text", id: makeId(), text }));
      textHint.textContent = "已发送给 " + peer.name;
      textInput.value = "";
    }).catch((error) => {
      textHint.textContent = error.message || "文字发送失败";
    });
    await conn.queue;
  }

  function connect() {
    const protocol = location.protocol === "https:" ? "wss:" : "ws:";
    const ws = new WebSocket(protocol + "//" + location.host);
    state.ws = ws;

    ws.addEventListener("open", () => {
      setConn("已连接，正在寻找附近设备", "ok");
      ws.send(JSON.stringify({ type: "hello", name: deviceNameInput.value }));
      if (state.room) {
        ws.send(JSON.stringify({ type: "join-room", room: state.room }));
      }
    });

    ws.addEventListener("message", async (event) => {
      const message = JSON.parse(event.data);
      if (message.type === "welcome") {
        state.id = message.id;
        return;
      }
      if (message.type === "peers") {
        state.peers = message.peers || [];
        state.room = message.room || null;
        if (state.selectedId && !peerById(state.selectedId)) {
          state.selectedId = null;
          targetHint.textContent = "尚未选择接收设备";
          textHint.textContent = "文字会直接出现在对方页面上";
        }
        leaveRoomBtn.hidden = !state.room;
        roomState.textContent = state.room
          ? "已加入房间 " + state.room + "，同一网络的设备仍会自动出现"
          : "当前按同一网络自动发现设备";
        renderPeers();
        return;
      }
      if (message.type === "signal") {
        await handleSignal(message.from, message.data);
        return;
      }
      if (message.type === "error") {
        roomState.textContent = message.message;
      }
    });

    ws.addEventListener("close", () => {
      setConn("连接已断开，正在重试…", "bad");
      setTimeout(connect, 1200);
    });
  }

  deviceNameInput.addEventListener("change", () => {
    const name = deviceNameInput.value.trim() || randomName();
    deviceNameInput.value = name;
    localStorage.setItem(NAME_KEY, name);
    if (state.ws && state.ws.readyState === WebSocket.OPEN) {
      state.ws.send(JSON.stringify({ type: "set-name", name }));
    }
  });

  dropzone.addEventListener("click", () => fileInput.click());
  fileInput.addEventListener("change", () => {
    sendFiles(fileInput.files);
    fileInput.value = "";
  });

  ["dragenter", "dragover"].forEach((eventName) => {
    dropzone.addEventListener(eventName, (event) => {
      event.preventDefault();
      dropzone.classList.add("dragover");
    });
  });
  ["dragleave", "drop"].forEach((eventName) => {
    dropzone.addEventListener(eventName, (event) => {
      event.preventDefault();
      dropzone.classList.remove("dragover");
    });
  });
  dropzone.addEventListener("drop", (event) => {
    sendFiles(event.dataTransfer.files);
  });

  textForm.addEventListener("submit", (event) => {
    event.preventDefault();
    sendText();
  });

  roomForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const room = roomInput.value.trim().toUpperCase();
    if (!state.ws || state.ws.readyState !== WebSocket.OPEN) return;
    state.ws.send(JSON.stringify({ type: "join-room", room }));
  });

  leaveRoomBtn.addEventListener("click", () => {
    if (!state.ws || state.ws.readyState !== WebSocket.OPEN) return;
    state.ws.send(JSON.stringify({ type: "leave-room" }));
    roomInput.value = "";
  });

  loadName();
  renderPeers();
  connect();
})();
