# Loading 加载组件

## 概述

Loading 是一个加载状态组件，包含基础加载组件（v-loading）和列表加载组件（v-loading-list），用于在数据加载或操作进行时向用户显示加载状态，提升用户体验。

## 特性

- ⏳ 多种加载动画效果
- 🎭 支持全屏遮罩和列表加载两种模式
- 🎨 可自定义样式和颜色
-  适配小程序环境
- 🔧 轻量级实现
- 🎯 支持点击事件

## 引入

```json
{
  "usingComponents": {
    "v-loading": "plugin://vitamin-plugins/loading",
    "v-loading-list": "plugin://vitamin-plugins/loading/list"
  }
}
```

## 基础用法

### v-loading（全屏遮罩加载）

```xml
<!-- 基本加载 -->
<v-loading showLoading="{{isLoading}}"></v-loading>

<!-- 可点击隐藏的加载 -->
<v-loading showLoading="{{isLoading}}" bind:tap="hideLoading"></v-loading>
```

### v-loading-list（列表加载）

```xml
<!-- 列表加载 -->
<v-loading-list showLoading="{{isLoadingList}}"></v-loading-list>

<!-- 可点击隐藏的列表加载 -->
<v-loading-list showLoading="{{isLoadingList}}" bind:tap="hideLoadingList"></v-loading-list>
```

## API

### v-loading Properties

| 属性名 | 类型 | 默认值 | 说明 |
|--------|------|--------|------|
| showLoading | Boolean | `false` | 是否显示加载状态 |

### v-loading-list Properties

| 属性名 | 类型 | 默认值 | 说明 |
|--------|------|--------|------|
| showLoading | Boolean | `false` | 是否显示加载状态 |

### Events（两个组件通用）

| 事件名 | 说明 | 回调参数 |
|--------|------|----------|
| tap | 点击加载区域时触发 | 事件对象 |

### Slots

无插槽内容。

## 使用场景

### 1. 全屏数据加载（v-loading）

```xml
<view class="page-container">
  <view wx:if="{{!isLoading && data.length > 0}}">
    <!-- 数据内容 -->
    <view wx:for="{{data}}" wx:key="id" class="data-item">
      {{item.title}}
    </view>
  </view>
  <v-empty wx:elif="{{!isLoading && data.length === 0}}" text="暂无数据"></v-empty>
  
  <!-- 全屏加载遮罩 -->
  <v-loading showLoading="{{isLoading}}" bind:tap="cancelLoading"></v-loading>
</view>
```

### 2. 列表加载更多（v-loading-list）

```xml
<view class="list-container">
  <view wx:for="{{list}}" wx:key="id" class="list-item">
    {{item.title}}
  </view>
  
  <!-- 列表底部加载 -->
  <v-loading-list showLoading="{{isLoadingMore}}"></v-loading-list>
</view>
```

### 3. 按钮提交状态

```xml
<view class="form-container">
  <input placeholder="请输入内容" bind:input="onInput" />
  <button bind:tap="onSubmit" disabled="{{isSubmitting}}">
    提交
  </button>
  
  <!-- 提交时的加载遮罩 -->
  <v-loading showLoading="{{isSubmitting}}"></v-loading>
</view>
```

### 4. 下拉刷新配合使用

```xml
<scroll-view 
  scroll-y 
  refresher-enabled 
  refresher-triggered="{{isRefreshing}}"
  bind:refresherrefresh="onRefresh"
  bind:scrolltolower="onLoadMore">
  
  <view wx:for="{{list}}" wx:key="id" class="list-item">
    {{item.content}}
  </view>
  
  <!-- 上拉加载更多 -->
  <v-loading-list showLoading="{{isLoadingMore}}"></v-loading-list>
</scroll-view>

<!-- 初始加载 -->
<v-loading showLoading="{{isInitialLoading}}"></v-loading>
```

## 完整示例

```xml
<view class="demo-container">
  <!-- 控制按钮 -->
  <view class="control-buttons">
    <button bind:tap="showFullLoading">显示全屏加载</button>
    <button bind:tap="showListLoading">显示列表加载</button>
    <button bind:tap="hideAllLoading">隐藏所有加载</button>
  </view>
  
  <!-- 内容区域 -->
  <view class="content-area">
    <view wx:for="{{mockData}}" wx:key="index" class="content-item">
      项目 {{index + 1}}
    </view>
    
    <!-- 列表加载 -->
    <v-loading-list showLoading="{{showListLoading}}"></v-loading-list>
  </view>
  
  <!-- 全屏加载 -->
  <v-loading showLoading="{{showFullLoading}}" bind:tap="hideFullLoading"></v-loading>
</view>
```

```javascript
Page({
  data: {
    showFullLoading: false,
    showListLoading: false,
    mockData: Array.from({length: 10}, (_, i) => i)
  },

  showFullLoading() {
    this.setData({ showFullLoading: true });
    
    // 模拟异步操作
    setTimeout(() => {
      this.setData({ showFullLoading: false });
    }, 2000);
  },

  showListLoading() {
    this.setData({ showListLoading: true });
    
    // 模拟加载更多
    setTimeout(() => {
      const newData = Array.from({length: 5}, (_, i) => this.data.mockData.length + i);
      this.setData({
        mockData: [...this.data.mockData, ...newData],
        showListLoading: false
      });
    }, 1500);
  },

  hideFullLoading() {
    this.setData({ showFullLoading: false });
  },

  hideAllLoading() {
    this.setData({
      showFullLoading: false,
      showListLoading: false
    });
  }
});
```

## 样式变量

### v-loading 样式类
- `.v-loading-mask` - 加载遮罩容器
- `.v-loading-hide` - 隐藏状态类
- `.v-loading-box` - 加载内容容器
- `.v-loading` - 加载动画元素

### v-loading-list 样式类
- `.v-loading-list` - 列表加载容器
- `.v-hide` - 隐藏状态类
- `.v-loading-scale` - 缩放容器
- `.v-loading` - 加载动画元素

## 自定义样式

```css
/* v-loading 自定义样式 */
.custom-full-loading .v-loading-mask {
  background-color: rgba(0, 0, 0, 0.5);
}

.custom-full-loading .v-loading-box {
  background-color: rgba(255, 255, 255, 0.9);
  border-radius: 16rpx;
  padding: 40rpx;
}

/* v-loading-list 自定义样式 */
.custom-list-loading .v-loading-list {
  padding: 40rpx;
  background-color: #f5f5f5;
}

.custom-list-loading .v-loading {
  width: 60rpx;
  height: 60rpx;
}

/* 自定义动画颜色 */
.custom-loading .v-loading {
  border-color: #1890ff transparent transparent transparent;
}

/* 小尺寸加载 */
.small-loading .v-loading {
  width: 32rpx;
  height: 32rpx;
  border-width: 3rpx;
}

/* 大尺寸加载 */
.large-loading .v-loading {
  width: 80rpx;
  height: 80rpx;
  border-width: 6rpx;
}
```

## 组件对比

| 特性 | v-loading | v-loading-list |
|------|-----------|----------------|
| 使用场景 | 全屏加载、页面加载、表单提交 | 列表加载更多、分页加载 |
| 显示效果 | 全屏遮罩，带半透明背景 | 内联显示，无遮罩 |
| 用户交互 | 阻止用户操作 | 不阻止用户操作 |
| 位置 | 固定定位，覆盖整个页面 | 相对定位，嵌入内容流 |
| 适用布局 | 任何位置 | 列表底部、内容区域内 |

## 注意事项

1. **显示控制**：两个组件都通过 `showLoading` 属性控制显示/隐藏状态
2. **点击事件**：可以绑定 `tap` 事件来处理用户点击（如提前取消加载）
3. **性能考虑**：避免长时间显示加载状态，建议设置超时机制
4. **用户体验**：`v-loading` 会阻止用户操作，应谨慎使用
5. **动画性能**：组件使用CSS动画，性能较好，但在低端设备上可能有轻微卡顿
6. **层级管理**：`v-loading` 会覆盖页面内容，确保正确的 z-index 层级
7. **状态管理**：建议在页面 onHide 或组件销毁时清理加载状态

## 设计指导

### 使用原则
- **反馈及时**：在操作开始时立即显示加载状态
- **信息明确**：让用户知道系统正在处理他们的请求
- **避免过度**：不要在每个小操作上都显示加载状态
- **提供取消**：对于耗时操作，考虑提供取消机制

### 选择指导
- **v-loading**：适用于页面级操作，如初始化加载、表单提交
- **v-loading-list**：适用于内容级操作，如列表分页、数据追加

### 最佳实践
- 结合错误处理，加载失败时及时隐藏加载状态
- 设置合理的超时时间，避免无限加载
- 在网络较慢时提供更多的用户反馈
- 考虑使用骨架屏等更友好的加载方式

### 常见场景建议
- **首次进入页面**：使用 v-loading 进行全屏加载
- **下拉刷新**：配合 scroll-view 的 refresher 使用
- **上拉加载更多**：使用 v-loading-list 在列表底部
- **表单提交**：使用 v-loading 阻止重复提交
- **图片加载**：在图片加载完成前显示加载状态
