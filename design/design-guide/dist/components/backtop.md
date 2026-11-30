# Backtop 回到顶部

## 概述

Backtop 是一个回到顶部组件，当页面滚动到一定距离时显示，点击可快速返回页面顶部，提升用户浏览体验。
Backtop 组件已经被整合到了 [layout](./layout.md) 中，可以移步查看

## 特性

- 🔼 一键回到页面顶部
- 👁️ 智能显示/隐藏
- ✨ 平滑滚动动画
- 🎨 可自定义样式和位置
- 📱 适配小程序环境

## 引入

```json
{
  "usingComponents": {
    "v-backtop": "plugin://vitamin-plugins/backtop"
  }
}
```

## 基础用法

### 基本回到顶部

```xml
<scroll-view scroll-y class="page-scroll" bind:scroll="onPageScroll">
  <!-- 页面内容 -->
  <view class="content">...</view>
  
  <v-backtop show="{{showBackTop}}" bind:click="scrollToTop"></v-backtop>
</scroll-view>
```

```javascript
Page({
  data: {
    showBackTop: false,
    scrollTop: 0
  },

  onPageScroll(event) {
    const scrollTop = event.detail.scrollTop;
    this.setData({
      scrollTop,
      showBackTop: scrollTop > 500 // 滚动超过500px时显示
    });
  },

  scrollToTop() {
    this.setData({
      scrollTop: 0
    });
  }
});
```

### 自定义触发距离

```xml
<v-backtop 
  show="{{showBackTop}}" 
  threshold="{{800}}"
  bind:click="scrollToTop">
</v-backtop>
```

## 使用场景

### 1. 长列表页面

```xml
<view class="list-page">
  <scroll-view scroll-y class="list-scroll" bind:scroll="onScroll">
    <view wx:for="{{longList}}" wx:key="id" class="list-item">
      {{item.title}}
    </view>
  </scroll-view>
  
  <v-backtop show="{{showBackTop}}" bind:click="backToTop"></v-backtop>
</view>
```

### 2. 文章详情页

```xml
<view class="article-page">
  <scroll-view scroll-y class="article-scroll" bind:scroll="onArticleScroll">
    <view class="article-header">
      <text class="article-title">{{article.title}}</text>
    </view>
    <view class="article-content">{{article.content}}</view>
  </scroll-view>
  
  <v-backtop show="{{showBackTop}}" class="article-backtop"></v-backtop>
</view>
```

### 3. 商品列表

```xml
<view class="product-list-page">
  <scroll-view scroll-y class="product-scroll" bind:scroll="onProductScroll">
    <view class="product-grid">
      <view wx:for="{{products}}" wx:key="id" class="product-item">
        <!-- 商品内容 -->
      </view>
    </view>
  </scroll-view>
  
  <v-backtop 
    show="{{showBackTop}}" 
    position="right-bottom"
    bind:click="scrollToTop">
  </v-backtop>
</view>
```

## API

### Properties

| 属性名 | 类型 | 默认值 | 说明 |
|--------|------|--------|------|
| show | Boolean | `false` | 是否显示回到顶部按钮 |
| threshold | Number | `500` | 显示按钮的滚动距离阈值（px） |
| position | String | `'right-bottom'` | 按钮位置，可选值：`right-bottom`、`left-bottom` |

### Events

| 事件名 | 说明 | 回调参数 |
|--------|------|----------|
| click | 点击回到顶部按钮时触发 | 无 |

## 自定义样式

```css
/* 基础样式自定义 */
.custom-backtop {
  position: fixed;
  right: 40rpx;
  bottom: 100rpx;
  width: 80rpx;
  height: 80rpx;
  background-color: rgba(0, 0, 0, 0.5);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 999;
}

/* 文章页面样式 */
.article-backtop {
  right: 30rpx;
  bottom: 150rpx;
  background-color: #007aff;
  box-shadow: 0 4rpx 12rpx rgba(0, 122, 255, 0.3);
}

/* 动画效果 */
.backtop-fade-in {
  animation: fadeIn 0.3s ease-in-out;
}

.backtop-fade-out {
  animation: fadeOut 0.3s ease-in-out;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: scale(0.8);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}

@keyframes fadeOut {
  from {
    opacity: 1;
    transform: scale(1);
  }
  to {
    opacity: 0;
    transform: scale(0.8);
  }
}
```

## 最佳实践

### 1. 智能显示逻辑

```javascript
Page({
  data: {
    showBackTop: false,
    lastScrollTop: 0
  },

  onPageScroll(event) {
    const scrollTop = event.detail.scrollTop;
    const threshold = 500;
    
    // 向下滚动且超过阈值时显示
    if (scrollTop > threshold && scrollTop > this.data.lastScrollTop) {
      this.setData({ showBackTop: true });
    }
    // 滚动到顶部附近时隐藏
    else if (scrollTop < 100) {
      this.setData({ showBackTop: false });
    }
    
    this.setData({ lastScrollTop: scrollTop });
  }
});
```

### 2. 平滑滚动实现

```javascript
Page({
  scrollToTop() {
    // 使用动画滚动到顶部
    wx.pageScrollTo({
      scrollTop: 0,
      duration: 300
    });
  }
});
```

### 3. 防抖处理

```javascript
import { debounce } from '../../utils/util';

Page({
  onPageScroll: debounce(function(event) {
    const scrollTop = event.detail.scrollTop;
    this.setData({
      showBackTop: scrollTop > 500
    });
  }, 100)
});
```

## 注意事项

1. 确保在正确的滚动容器上监听滚动事件
2. 合理设置显示阈值，避免过早或过晚显示
3. 考虑与其他浮动元素的位置冲突
4. 在页面卸载时清理事件监听器
5. 注意在不同屏幕尺寸下的显示效果

## 设计指导

- 按钮位置应避免遮挡重要内容
- 按钮样式应与页面整体风格协调
- 合理设置按钮大小，确保易于点击
- 考虑添加适当的视觉反馈和动画效果
- 在长内容页面中是必要的用户体验优化
