---
title: 村民
summary: 向村民出售物资换取绿宝石，再用绿宝石购买食物和工具。
aliases: [Villager]
tags: [友好生物, 交易, 服务器]
sprite: sprites/villager.png
updated: "2026-12-19"
---
# 村民

与村民交谈时，先看职业和等级，再核对交易所需的物品。下方两组交易的价格、等级和次数均为**示例生存服的自定义设置**。

## 农民

把多余的[[苹果]]卖给农民可以换到[[绿宝石]]。急需补给时，也可以用绿宝石买回一些苹果。

```trade
profession: 农民
level: 新手
trades:
  - cost: { item: apple, count: 8 }
    result: emerald
    maxUses: 12
  - cost: emerald
    result: apple
    count: 4
    maxUses: 8
```

## 工具匠

先把多余的[[铁锭]]卖给工具匠。攒够绿宝石后，再带上[[钻石]]，就能找大师级工具匠换一把[[钻石镐]]。

```trade
profession: 工具匠
trades:
  - level: 学徒
    cost: { item: iron-ingot, count: 4 }
    result: emerald
    maxUses: 10
  - level: 大师
    cost:
      - { item: emerald, count: 6 }
      - diamond
    result: diamond-pickaxe
    maxUses: 2
```
