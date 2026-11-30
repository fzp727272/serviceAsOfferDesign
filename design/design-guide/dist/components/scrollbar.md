# Scrollbar 滚动条

## 概述

Scrollbar 是一个轮播图指示器，显示当前状态用， 已经迁移合并到。swiper-indicator 组件一起，老的名字继续沿用。

## 特性

- 📜 自定义滚动条样式
- 🎨 可定制外观
- 📱 适配小程序环境
- ⚡ 性能优化

## 引入

```json
{
  "usingComponents": {
    "v-scrollbar": "plugin://vitamin-plugins/scrollbar"
  }
}
```

## 基础用法

### 基本滚动条

```xml
<v-scrollbar>
  <view class="content">
    <!-- 长内容 -->
  </view>
</v-scrollbar>
```

## 使用场景

### 1. 长列表

```xml
<v-scrollbar class="list-container">
  <view wx:for="{{longList}}" wx:key="index" class="list-item">
    {{item.title}}
  </view>
</v-scrollbar>
```

### 2. 文章内容

```xml
<v-scrollbar class="article-content">
  <text>{{article.content}}</text>
</v-scrollbar>
```
