---
title: 彩色聊天与称号
summary: 用颜色代码和 MiniMessage 设置聊天文字、称号与多行公告的样式。
aliases: [彩色文本, MiniMessage, 颜色代码]
tags: [服务器, 聊天, 称号]
sprite: sprites/pink-dye.png
updated: "2026-12-19"
---
# 彩色聊天与称号

在示例生存服中，名字前的 :mc[§6§l[向导]] 表示这位玩家可以带新人熟悉主城。其他服务器支持的格式和权限由各自的插件决定。

## 聊天颜色

用 `&a` 设置绿色，`&l` 加粗，`&r` 恢复默认样式。例如 `&a&l集合&r，东门见！` 会显示为 :mc[&a&l集合&r，东门见！]。

```mc-text
§6§l[向导] §r§fFern §8› §a集合！§r 主城东门见。
&b[队伍] &fIris &8› &r我带了火把和镐。
```

## 渐变称号

用 MiniMessage 写 `<gradient:#75e8b3:#90caff>林间旅人</gradient>`，就能得到 :mc[<gradient:#75e8b3:#90caff>林间旅人</gradient>]。用 `<rainbow>` 还可以做出彩虹称号 :mc[<rainbow>星光庆典</rainbow>]。

## 活动公告

:item[traveler-pickaxe] 是这次的通关奖励。把指针移到物品上，或在手机上轻触它，就能看到彩色描述。

```minimessage
<bold><gradient:#86efac:#7dd3fc:#d8b4fe>星光矿道 · 组队探险</gradient></bold>
<gray>集合地点</gray>  主城东门  <dark_gray>·</dark_gray>  <aqua>四人小队</aqua>
<gray>通关奖励</gray>  <gold>远行者之镐</gold> <yellow>× 1</yellow>
```
