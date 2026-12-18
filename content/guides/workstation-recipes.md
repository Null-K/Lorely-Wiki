---
title: 工作站配方
summary: 用圆石制作石头和石台阶，酿造粗制的药水，再把钻石镐升级为下界合金镐。
aliases: [Workstation Recipes]
tags: [烧炼, 切石, 酿造, 锻造]
sprite: sprites/furnace.png
updated: "2026-12-19"
---
# 工作站配方

## 熔炉 · 烧炼石头

把圆石放进[[熔炉]]上格，煤炭放进下格。一次放入 8 块圆石，正好用完 1 个煤炭。

```crafting
type: furnace
input: cobblestone
fuel: coal
result: stone
```

## 切石机 · 制作石台阶

把刚烧好的石头放进切石机，选中石台阶。每块石头能切出 2 个石台阶。

```crafting
type: stonecutting
input: stone
result: stone-slab
count: 2
```

## 酿造台（炼药台）· 粗制的药水

左侧放烈焰粉，底部放 3 瓶水，顶部放 1 个下界疣。酿造完成后，保留底部的药水，换上金胡萝卜就能继续酿造夜视药水。

```crafting
type: brewing
ingredient: nether-wart
base: water-bottle
fuel: blaze-powder
result: awkward-potion
count: 3
```

## 锻造台 · 升级钻石镐

从左到右放入下界合金升级锻造模板、钻石镐和下界合金锭。取出下界合金镐时会消耗模板，如果只有一份，建议先复制。

```crafting
type: smithing
template: netherite-upgrade
base: diamond-pickaxe
addition: netherite-ingot
result: netherite-pickaxe
```
