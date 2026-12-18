---
title: 会员等级与权限
summary: 对比普通玩家、VIP 和 SVIP 的月费、家园数量、传送冷却和聊天权限。
aliases: [权限组对比, 会员权限, VIP, SVIP]
tags: [服务器, 会员]
sprite: sprites/emerald.png
updated: "2026-12-19"
---
# 会员等级与权限

在主城、矿区和农场各设一个传送点，需要 3 个家园名额。下表中的权限和价格仅作示例。

```permissions
groups:
  - name: 普通玩家
    price: 免费
  - name: VIP
    price: ¥15 / 月
    highlight: true
  - name: SVIP
    price: ¥30 / 月
permissions:
  - name: 返回主城
    values: [true, true, true]
  - name: 家园上限
    values: [1, 3, 5]
  - name: 传送冷却
    values: [60 秒, 30 秒, 10 秒]
  - name: 商店摊位
    values: [1, 2, 4]
  - name: 彩色聊天
    node: chat.color
    values: [false, true, true]
  - name: 自定义昵称
    values: [false, false, true]
  - name: 聊天前缀
    values: ['§7[玩家]', '§a[VIP]', '<gold>[SVIP]</gold>']
```

获得彩色聊天权限后，可以用 `&a` 把消息改为绿色。更多写法见[[colored-text|彩色聊天与称号]]。
