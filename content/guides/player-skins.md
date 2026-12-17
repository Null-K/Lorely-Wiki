---
title: 玩家皮肤与开发团队
summary: 旋转查看皮肤的正面与背面，对比外层细节，认识林地小队的三位成员。
aliases: [玩家皮肤, 开发团队, Skin]
tags: [皮肤, 多人游戏]
sprite: sprites/fern.png
updated: "2026-12-18"
---
# 玩家皮肤与开发团队

拖动模型，看看林间旅人背包上的细节。点击图层按钮，可以对比穿上披肩前后的样子。

```skin
name: 林间旅人
src: skins/fern.png
```

## 开发团队

林地小队是示例服务器的开发团队。点击头像，查看每位成员的完整皮肤。

```team
members:
  - name: Fern
    role: 玩法设计
    skin: skins/fern.png
    description: 设计林地探索路线和新手任务。
  - name: Iris
    role: 视觉设计
    skin: skins/iris.png
    description: 绘制角色皮肤与物品图标。
  - name: Ember
    role: 插件开发
    skin: skins/ember.png
    description: 编写任务插件，维护服务器。
```
