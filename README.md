<h1 align="center">Lorely</h1>

<p align="center">
  <a href="https://github.com/Null-K/Lorely-Wiki/stargazers">
    <img src="https://img.shields.io/github/stars/Null-K/Lorely-Wiki?style=flat-square&logo=github&color=f59e0b" alt="GitHub Stars">
  </a>
  <a href="https://github.com/Null-K/Lorely-Wiki/blob/main/LICENSE">
    <img src="https://img.shields.io/github/license/Null-K/Lorely-Wiki?style=flat-square&color=10b981" alt="License">
  </a>
  <img src="https://img.shields.io/badge/Node.js-22.12%2B-339933?style=flat-square&logo=node.js&logoColor=white" alt="Node.js">
  <img src="https://img.shields.io/badge/Built%20with-Vite-646CFF?style=flat-square&logo=vite&logoColor=white" alt="Vite">
</p>

---

一个轻量、可定制的游戏 Wiki 起步框架。只需用 Markdown 编写词条，即可构建为静态网站，轻松部署到 GitHub Pages 或 Cloudflare Pages。

> 在线演示：https://null-k.github.io/Lorely-Wiki/

![界面展示](./screenshots/Lorely-all.png)

## 开始使用

建议使用 Node.js 22.12 或更高版本（也支持 20.19 及以上的 20.x 版本）。

```bash
npm install
npm run dev
```

运行 `npm run build` 构建静态站点至 `dist/` 目录，运行 `npm run preview` 可本地预览构建结果。

<!-- ## 编辑词条

将 Markdown 文件放入 `content/<分类 id>/<slug>.md`（分类 id 对应 `src/config.js`）。支持在分类下继续建子目录，保存后重新构建即可更新。

```text
content/
├── blocks/       方块图鉴
├── items/        物品图鉴
├── mobs/         生物图鉴
├── equipment/    工具与装备
├── biomes/       生物群系
└── guides/       生存指南
```

- **命名规范：** 文件名即唯一 `slug`，支持中文和中间空格。请避开首尾空白、末尾句点、Windows 非法字符/设备名及保留名 `index.html`。文件名、标题与别名在全局不可重名，修改文件名会变更链接与收藏标识。

- **示例：** 新建 `content/items/torch.md` 并写入 `# 火把` 与正文，即可通过 `/wiki/torch/` 访问。

### Frontmatter 字段
以下 YAML 字段均为可选：

| 字段 | 格式 | 用途 |
| --- | --- | --- |
| `title` | 字符串 | 显示标题（默认取首个一级标题或文件名） |
| `summary` | 字符串 | 词条简介 |
| `tags` | 字符串列表 | 搜索与词条标签 |
| `aliases` | 字符串列表 | 双链别名 |
| `sprite` | 字符串 | 图标路径，相对 `public/`（例 `sprites/diamond-pickaxe.png`） |
| `image` | 字符串 | 封面图路径，相对 `public/`（例 `art/mine.webp`） |
| `rarity` | 字符串 | 稀有度 |
| `stats` | 键值映射 | 生命、攻击、效果等属性 |
| `recipe` | `[{ item, count }]` | 配方材料，`item` 为其他已发布词条的 slug |
| `updated` | `YYYY-MM-DD` 日期 | 最近更新日期 |
| `featured` | 数字 | 搜索推荐排序，正数越小越靠前，省略或 `0` 表示不置顶 |
| `draft` | 布尔值 | 设为 `true` 时不发布 |

以 `content/equipment/diamond-pickaxe.md` 为例：

```markdown
---
title: 钻石镐
summary: 由钻石和木棍合成的采矿工具。
tags: [工具, 采矿]
aliases: [钻镐, Diamond Pickaxe]
sprite: sprites/diamond-pickaxe.png
rarity: 普通
updated: "2026-12-18"
stats:
  耐久度: 1561
recipe:
  - item: diamond
    count: 3
  - item: stick
    count: 2
---
# 钻石镐

## 合成方法

在 [[crafting-table|工作台]] 的第一行放三颗 [[diamond|钻石]]，下方两行的中间各放一根 [[stick|木棍]]。
``` -->
