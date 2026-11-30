# Divider 分割线

## 概述

Divider 是一个分割线组件，用于在内容之间创建视觉分隔，帮助改善页面布局和内容层次。

## 特性

- 📏 简洁的分割线效果
- 🎨 可自定义样式
- 📱 适配小程序环境
- 🔧 轻量级组件

## 引入

```json
{
  "usingComponents": {
    "v-divider": "plugin://vitamin-plugins/divider"
  }
}
```

## 基础用法

### 基本分割线

```xml
<view>内容区域1</view>
<v-divider></v-divider>
<view>内容区域2</view>
```

### 垂直分割线

```xml
<view class="horizontal-layout">
  <view>左侧内容</view>
  <v-divider direction="vertical" length="40rpx"></v-divider>
  <view>右侧内容</view>
</view>
```

### 自定义长度

```xml
<!-- 水平分割线自定义宽度 -->
<v-divider length="50%"></v-divider>

<!-- 垂直分割线自定义高度 -->
<v-divider direction="vertical" length="100rpx"></v-divider>
```

### 自定义颜色

```xml
<!-- 使用默认语义化颜色 -->
<v-divider></v-divider>

<!-- 自定义颜色 -->
<v-divider color="#D9A441"></v-divider>

<!-- 垂直分割线自定义颜色 -->
<v-divider direction="vertical" length="40rpx" color="rgba(26, 42, 52, 0.2)"></v-divider>
```

### 在列表中使用

```xml
<view class="list-container">
  <view wx:for="{{items}}" wx:key="index">
    <view class="list-item">{{item.title}}</view>
    <v-divider wx:if="{{index < items.length - 1}}"></v-divider>
  </view>
</view>
```

## API

### Properties

| 属性名 | 类型 | 默认值 | 说明 |
|--------|------|--------|------|
| direction | String | `'horizontal'` | 分割线方向，可选值：`horizontal`（水平）、`vertical`（垂直） |
| length | String | `'100%'` | 分割线长度，水平时为宽度，垂直时为高度，支持rpx、px、%等单位 |
| color | String | `''` | 分割线颜色；不传时默认使用 `@vp_semantic_color_border_quiet` |

### Events

无特定事件。

### Slots

无插槽内容。

## 使用场景

### 1. 列表分隔

```xml
<view class="setting-list">
  <view class="setting-item">账户设置</view>
  <v-divider></v-divider>
  <view class="setting-item">隐私设置</view>
  <v-divider></v-divider>
  <view class="setting-item">通知设置</view>
</view>
```

### 2. 内容区块分隔

```xml
<view class="content-page">
  <view class="section">基本信息</view>
  <v-divider></v-divider>
  <view class="section">详细描述</view>
  <v-divider></v-divider>
  <view class="section">相关推荐</view>
</view>
```

### 3. 水平布局中的垂直分隔

```xml
<view class="action-bar">
  <button>按钮1</button>
  <v-divider direction="vertical" length="32rpx"></v-divider>
  <button>按钮2</button>
  <v-divider direction="vertical" length="32rpx"></v-divider>
  <button>按钮3</button>
</view>

<style>
.action-bar {
  display: flex;
  align-items: center;
  padding: 20rpx;
}
</style>
```

### 4. 不同长度的分割线

```xml
<view class="content">
  <view class="title">主标题</view>
  <v-divider length="100%"></v-divider>
  
  <view class="subtitle">副标题</view>
  <v-divider length="60%"></v-divider>
  
  <view class="description">描述内容</view>
  <v-divider length="30%"></v-divider>
</view>
```

## 样式变量

组件使用以下 CSS 类名进行样式控制：

- `.v-divider` - 分割线基础样式类
- `.v-divider-horizontal` - 水平分割线样式类
- `.v-divider-vertical` - 垂直分割线样式类

默认使用语义化颜色变量：
- `@vp_semantic_color_border_quiet` - 默认边框颜色

也可以通过 `color` 属性直接覆盖分割线颜色。

## 自定义样式

```css
/* 自定义分割线样式 */
.custom-divider {
  height: 2rpx;
  background-color: #e0e0e0;
  margin: 24rpx 0;
}

/* 渐变分割线 */
.gradient-divider {
  height: 2rpx;
  background: linear-gradient(90deg, transparent, #ddd, transparent);
}

/* 虚线分割线 */
.dashed-divider {
  border-style: dashed;
}

/* 粗分割线 */
.thick-divider {
  border-width: 2rpx;
}
```

## 注意事项

1. **virtualHost 选项**：组件设置了 `virtualHost: true`，在DOM中不会产生额外的包装元素
2. **长度单位**：`length` 属性支持各种CSS长度单位（rpx、px、%、vw、vh等）
3. **垂直分割线**：在使用垂直分割线时，确保父容器有足够的高度或设置合适的 `length` 值
4. **响应式设计**：使用百分比长度时会自动适应父容器尺寸
5. **颜色覆盖**：推荐优先通过 `color` 属性覆盖分割线颜色，不传时自动使用默认语义化颜色
6. **样式覆盖**：仍然可以通过外部样式覆盖默认的边框颜色和粗细

## 设计指导

### 使用场景
- **内容分组**：在不同内容区块之间创建视觉分隔
- **列表分隔**：在列表项之间添加分割线提升可读性
- **导航分隔**：在导航栏或工具栏中分隔不同功能区域
- **表单分组**：在表单中分隔不同的信息组

### 设计原则
- **简洁性**：分割线应该足够细，不喧宾夺主
- **一致性**：在同一页面中保持分割线样式的一致性
- **适度使用**：避免过度使用分割线造成视觉混乱
- **层次感**：通过不同长度的分割线体现内容层次

### 最佳实践
- 水平分割线适用于垂直排列的内容分隔
- 垂直分割线适用于水平排列的内容分隔
- 在密集的列表中使用分割线可以提升内容可读性
- 考虑使用不同透明度的分割线来创建视觉层次
