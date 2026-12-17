---
title: 熔炉
summary: 用燃料烧炼粗铁、烹饪肉类，或将原木烧成木炭。
aliases: [Furnace, 石炉]
tags: [烧炼, 功能方块]
updated: 2026-12-12
sprite: sprites/furnace.png
stats:
  每件耗时: 10 秒
  回收工具: 镐
  堆叠上限: 64
---
# 熔炉

在 :item[crafting-table] 上沿外圈摆满 8 块 :item[cobblestone]，中心留空即可合成。搬家前用镐回收，空手敲碎不会掉落熔炉。

```crafting
grid:
  - [cobblestone, cobblestone, cobblestone]
  - [cobblestone, null, cobblestone]
  - [cobblestone, cobblestone, cobblestone]
```

## 放入原料和燃料

左上格放原料，左下格放燃料，完成后从右边取出成品。1 个[[煤炭]]在普通熔炉中能连续处理 8 件物品。

| 原料 | 成品 | 用途 |
| --- | --- | --- |
| 粗铁 | [[铁锭]] | 制作工具 |
| [[橡木原木]] | 木炭 | 制作火把 |
| 生牛肉 | 牛排 | 补充饥饿值 |
| [[圆石]] | 石头 | 建筑 |

## 节省燃料

一份燃料点燃后会持续消耗。备好同类原料再开炉，烧炼期间可以去附近整理物资，回来后集中取走成品。
