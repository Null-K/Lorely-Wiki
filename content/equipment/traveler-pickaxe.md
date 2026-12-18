---
title: 远行者之镐
summary: 示例生存服的专属工具，由钻石镐升级而成，可用指令修复。
aliases: [Traveler's Pickaxe, 远行镐]
tags: [服务器, 自定义装备]
updated: 2026-12-18
sprite: sprites/traveler-pickaxe.png
rarity: 史诗
enchantments: [效率 IV, 耐久 III]
lore:
  - '矿道尽头，仍有<gradient:#94e6ff:#ffda8b>星光</gradient>。'
stats:
  采掘等级: 钻石
  耐久度: 1561
  修复费用: 50 金币
---
# 远行者之镐

远行者之镐自带**效率 IV** 和**耐久 III**。以下配方和指令仅适用于示例生存服。

## 合成方法

将 :item[diamond-pickaxe] 放在 :item[crafting-table] 中心，四周各放 1 颗 :item[diamond]。

```crafting
grid:
  - [null, diamond, null]
  - [diamond, diamond-pickaxe, diamond]
  - [null, diamond, null]
```

## 修复指令

```command
command: /repair <槽位>
description: 消耗 50 金币，恢复指定工具的全部耐久度。
args:
  槽位: 主手填 hand，副手填 offhand。
permission: traveler.repair
cooldown: 30 秒
```

将镐拿在主手时，可以直接使用这条指令。

```command
/repair hand
```
