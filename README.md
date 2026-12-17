<h1 align="center">Lorely</h1>

<p align="center">
  <img src="https://img.shields.io/github/stars/Null-K/Lorely-Wiki?style=flat-square&logo=github&color=f59e0b" alt="GitHub Stars">
  <img src="https://img.shields.io/github/license/Null-K/Lorely-Wiki?style=flat-square&color=10b981" alt="License">
  <img src="https://img.shields.io/badge/Node.js-22.12%2B-339933?style=flat-square&logo=node.js&logoColor=white" alt="Node.js">
  <img src="https://img.shields.io/badge/Built%20with-Vite-646CFF?style=flat-square&logo=vite&logoColor=white" alt="Vite">
</p>

---

一个轻量、可定制的游戏 Wiki 起步框架。只需用 Markdown 编写词条，即可构建为静态网站，轻松部署到 GitHub Pages 或 Cloudflare Pages。  
支持双链与反向链接、配方用量缩放、冒险清单以及客户端搜索等功能。

同时还针对 Minecraft 加入了专属增强支持：提供行内物品与提示框、可一键复制的指令卡片和可视化合成表，服务器卡片还能展示在线状态、玩家人数与彩色 MOTD。

> 在线演示：https://null-k.github.io/Lorely-Wiki/

![界面展示](./screenshots/Lorely-all.png)

## 开始使用

建议使用 Node.js 22.12 或更高版本（也支持 20.19 及以上的 20.x 版本）。

```bash
npm install
npm run dev
```

运行 `npm run build` 构建静态站点至 `dist/` 目录，运行 `npm run preview` 可本地预览构建结果。
