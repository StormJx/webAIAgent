# 局域网传文件

[![License: MITNC-1.0](https://img.shields.io/badge/License-MITNC--1.0-red.svg)](https://github.com/the-shop/mitnc/blob/main/LICENSE)

同一 WiFi 下，用浏览器在 Android、iPhone、Mac、Windows 之间互传文件。不用登录，也不用安装 App。

单次发送合计不超过 **200MB**。传输时双方都要保持页面打开。

## 启动

需要 Node.js 18 或更高版本。在一台电脑上运行：

```bash
cd file-share
npm install
npm start
```

终端会打印本机地址，例如：

```text
http://127.0.0.1:3789
http://192.168.1.8:3789
```

电脑自己打开 `http://127.0.0.1:3789`。  
手机和其他电脑打开带局域网 IP 的那个地址，例如 `http://192.168.1.8:3789`。

如果手机打不开，检查电脑防火墙是否放行 3789 端口，并确认设备连的是同一个 WiFi。

## 怎么传

1. 两台设备都打开页面，必要时改一下设备名称。
2. 在「附近的设备」里点选对方。
3. 选择或拖入文件，或者在「发送文字」里输入一段话。
4. 文件需要对方点「接收」后才会下载。文字会直接出现在对方的「收到的文字」里，点「复制」即可粘贴。

如果访客网络隔离了设备，双方可以输入同一个 4 到 8 位房间码。

## 说明

- 页面和发现设备需要这台电脑上的服务；同一网络下，文件本身走设备之间的直连，不经过网盘。
- 这是给自己局域网用的工具。服务本身没有账号系统，能打开该地址的人都能看到同一网络里的在线页面。
- 当前仓库里原来的 `public/` 仍是 Meta 文档答疑展示页，和这个传文件站点相互独立。

## 许可证

本目录的自有代码采用仓库根目录的 [MITNC-1.0](../LICENSE)，SPDX 标识为 `LicenseRef-MITNC-1.0`。依赖 `ws` 仍使用 MIT，见 [THIRD_PARTY_NOTICES.md](../THIRD_PARTY_NOTICES.md)。

本站通过 `public/robots.txt` 限制 Anthropic 相关爬虫。
