---
title: 木棍
summary: 两块木板竖向排列可合成四根木棍，用来做工具柄和火把。
aliases: [Stick, 木棒]
tags: [合成材料, 燃料]
updated: 2026-12-10
sprite: sprites/stick.png
stats:
  合成区域: 个人物品栏
  每份产量: 4 根
  堆叠上限: 64
---
# 木棍

在个人物品栏里，把 2 块 :item[oak-planks] 放在上下相邻的两格，一次得到 4 根木棍。不同树种的木板也能混用。

```crafting
grid:
  - [oak-planks, null]
  - [oak-planks, null]
count: 4
```

## 工具用量

做一把[[木镐]]、[[铁镐]]或[[钻石镐]]都需要 2 根木棍。剑柄更短，一把[[钻石剑]]只用 1 根。

## 矿道照明

把[[煤炭]]或木炭放在木棍正上方即可合成 4 支火把。一份木棍配上 4 个煤炭，刚好能做 16 支火把。
