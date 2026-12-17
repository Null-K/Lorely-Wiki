# Lorely AI 协作指南

Lorely 用 Markdown 编写游戏词条，通过 Vite 和原生 JavaScript 生成静态 Wiki。当前示例使用 Minecraft Java 版。处理其他游戏时，以用户提供的资料、[站点配置](./src/config.js) 和现有词条为准。

## 先根据任务选择文件

| 用户想做什么 | 从哪里开始 |
| --- | --- |
| 新增或修改词条 | 查看 `content/<分类 ID>/` 下的同类词条。可参考[物品](./content/items/diamond.md)、[装备与配方](./content/equipment/diamond-pickaxe.md)、[图文指南](./content/guides/first-night.md) |
| 修改站名、首页、分类、主题或冒险清单 | 编辑 `src/config.js` 中的 `site`、`categories`、`journeyTasks` |
| 更换图片或标志 | 像素图放在 `public/sprites/`，场景图放在 `public/scenes/`，网站图标、侧边栏和加载页共用 `public/favicon.svg` |
| 修改界面或交互 | `src/render.js` 负责站点外框和首页，`src/pages.js` 负责词条、列表等页面，`src/main.js` 负责交互。样式见 `src/style.css` 和 `src/content.css` |
| 扩展 Markdown 或数据格式 | 先读 `src/content.mjs`，再核对 `scripts/wiki-assets.mjs`、`src/data.js` 和对应页面的渲染逻辑 |

先检查工作区已有改动。只改与请求相关的源文件，保留用户已有内容。构建会自动生成词条页面、统计每个分类的词条数并更新反向链接和搜索索引，勿手改 `dist/`。

## 编写词条

1. 从 `categories` 选择已注册的分类。文件放在 `content/<分类 ID>/<slug>.md`，分类下可以再分子目录。未注册的顶层目录不会被扫描。
2. 文件名去掉 `.md` 就是 `slug`，对应页面 `/wiki/<slug>/`。新文件建议用小写英文和连字符。中文和内部空格也可用，避开首尾空白、末尾句点、Windows 保留名和 `index.html`。
3. 检查其他已发布词条的文件名、标题和别名。三者共用一个全站索引，匹配时忽略大小写。不同分类或子目录也不能重名。
4. 沿用同类词条的术语和标签。开头直接说明用途或获取方式，步骤按玩家的操作顺序写。核对游戏版本、配方和数值，缺少依据时省略可选字段，并在交付时说明待确认项。

### 示例词条

在示例数据中，`content/items/torch.md` 可写成下面这样。它引用已有的 `coal` 和 `stick`，无需新增图片。

```markdown
---
title: 火把
summary: 用煤炭和木棍合成，每次得到 4 支，可用于矿道照明。
aliases: [Torch]
tags: [照明, 合成]
stats:
  每份产量: 4 支
recipe:
  - item: coal
    count: 1
  - item: stick
    count: 1
---
# 火把

火把可以照亮矿道，也能用来标记返回入口的方向。

## 合成方法

将 1 个[[coal|煤炭]]放在 1 根[[stick|木棍]]正上方，一次合成 4 支火把。

> [!TIP]
> 进入矿道时沿右墙插火把，返回时让火把始终在左侧。
```

### YAML 字段

文件开头的 YAML 区块和所有字段均可省略。使用时从第一行开始，用两行独立的 `---` 包围字段。用空格缩进，同一层级的键不能重复。

| 字段 | 写法与行为 |
| --- | --- |
| `title`、`summary` | 字符串。标题依次取 `title`、首个一级标题、文件名去掉扩展名后的部分。简介缺省时取首个正文段落 |
| `aliases`、`tags` | 字符串数组。别名可用于双链和搜索，标签可用于分类页筛选和搜索 |
| `sprite`、`image` | 分别为像素图标和封面。填相对 `public/` 的路径，如 `sprites/diamond.png`、`scenes/forest.webp`。没有对应文件时省略 |
| `rarity`、`stats` | 稀有度为字符串。速览属性为键值表，值只接受字符串、有限数字或布尔值，带单位的数值写成字符串 |
| `recipe` | 每份配方的材料列表。`item` 必须是已发布词条的 **slug**，标题和别名不能代替它。`count` 为正整数，默认 `1`。材料用量随份数缩放，产量、摆放方式及替代材料写在正文或速览中 |
| `updated` | 真实更新日期，如 `"2026-12-18"`。首页最近更新按此字段降序展示前四篇 |
| `featured` | 非负数。打开搜索框且未输入关键词时，正数越小越靠前。省略或填 `0` 表示不置顶 |
| `draft` | 布尔值。设为 `true` 会从页面、搜索和可引用的配方材料中排除该词条 |

### 正文与引用

- 页面会显示标题并移除正文开头的一级标题。章节从 `##` 开始，二级及以下标题自动生成目录。原始 HTML 已禁用。
- 双链支持 `[[钻石]]`、`[[diamond|钻石]]` 和 `[[钻镐]]`。省略显示文字时直接显示输入的目标。也可写相对文件链接，如从 `items/` 链接到 `[工作台](../blocks/crafting-table.md)`。成功解析的词条链接和配方材料都会产生反向链接。
- 正文插图写成 `![森林](/scenes/forest.webp)`，保留开头的 `/`。提示块沿用示例中的引用格式，支持 `NOTE`、`TIP`、`IMPORTANT`、`WARNING` 和 `CAUTION`。
- 只改显示名称时，保留原文件名，并考虑把旧标题加入 `aliases`。重命名文件会改变网址和收藏标识。移动、改名、删除或转为草稿前，查找双链、相对路径、配方、首页入口和清单中的引用。别名不能恢复旧网址。

## 定制站点

在 `src/config.js` 中优先使用现有配置项。

- **站点信息**　`site.title`、`game`、`version`、`description`、`author` 控制名称、游戏、版本、简介和署名。`site.githubUrl` 填 HTTPS 地址，留空可隐藏按钮。更换游戏时同步核对 `demoNotice` 和首页文案。
- **外观**　`site.accent` 设置强调色。`theme` 默认 `'auto'`，跟随系统并允许手动切换，`'light'` 和 `'dark'` 强制指定配色。`animations` 默认 `'on'`，也可用 `'off'` 禁用或 `'system'` 跟随系统。`backToTop` 使用布尔值。
- **首页**　`site.home` 中的 `heroImage`、`heroImageSmall` 和 `heroAlt` 控制横幅、小屏横幅和替代文字。`startSlug` 填已发布词条的 slug，`startLabel` 设置按钮文字。目标缺失时按钮会转向最近更新。
- **分类**　在 `categories` 添加包含 `id`、`title`、`icon`、`description` 的对象，按需填 `image`，再创建同名内容目录。`id` 使用唯一的字母、数字、下划线或连字符组合。`icon` 取自 `src/icons.js` 的 `nodes`，新增 Lucide 图标时同时导入并注册。
- **冒险清单**　`journeyTasks` 每项使用 `{ id, title, detail, slug }`。任务进度按 `id` 保存，修改文案时保持 ID 稳定。`slug` 和首页的 `startSlug` 都要与目标文件名大小写一致。空数组可隐藏清单入口。`site.journeyLabel` 和 `site.journeyDescription` 控制清单的标题和说明。

## 本地验证与交付

使用 Node.js 20.19 及以上的 20.x 版本，或 22.12 及以上版本。在仓库根目录执行命令。

| 目的 | 命令 |
| --- | --- |
| 首次安装锁文件中的依赖 | `npm ci` |
| 边编辑边预览 | `npm run dev` |
| 验证内容并生成静态页面 | `npm run build` |
| 本地查看最近一次构建 | `npm run preview` |
| 工作区有 `tests/*.test.mjs` 时运行测试 | `npm test` |

按修改范围检查结果。

- **内容**　运行构建，确认新增词条出现在 `dist/wiki-data.json` 中，目标页面位于 `dist/wiki/<slug>/index.html`。缺失的配方材料会使构建失败。未解析的双链只会标记为 `wiki-missing`，相对链接和图片也可能失效，需单独核对。
- **界面**　检查桌面和手机宽度下的相关页面。改动配色或动效时检查对应设置，改动交互时验证键盘操作和焦点。保留现有像素图的整数倍缩放。
- **框架**　检查直接打开页面和站内跳转两种路径。构建时预渲染 HTML，浏览器按需请求正文 `body.json` 和全文索引 `wiki-search.json`。生成链接时复用 `base` 或 `entry.url`。

交付时简要列出改动文件、实际执行的验证和未确认事项。如果只能通过聊天提供内容，给出目标文件路径和可直接保存的 Markdown 或配置片段。
