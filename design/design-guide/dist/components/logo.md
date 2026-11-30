# Logo 标志

## 概述

Logo 是一个标志组件，用于显示品牌标志、产品图标等，支持多种尺寸和样式。

## 特性

- 🏷️ 品牌标志显示
- 📏 多种尺寸支持
- 🎨 可自定义样式
- 🖼️ 支持图片和文字
- 📱 适配小程序环境

## 引入

```json
{
  "usingComponents": {
    "v-logo": "plugin://vitamin-plugins/logo"
  }
}
```

## 基础用法

### 基本标志

```xml
<v-logo type="complete-brand" width="200rpx"></v-logo>
```

### 不同类型

```xml
<!-- 图标样式 -->
<v-logo type="favicon-white" width="60rpx"></v-logo>
<v-logo type="favicon-brand" width="60rpx"></v-logo>

<!-- 符号样式 -->
<v-logo type="symbol-white" width="80rpx"></v-logo>
<v-logo type="symbol-brand" width="80rpx"></v-logo>

<!-- 完整标志 -->
<v-logo type="complete-white" width="200rpx"></v-logo>
<v-logo type="complete-brand" width="200rpx"></v-logo>
```

### 不同尺寸

```xml
<v-logo type="complete-brand" width="300rpx"></v-logo>
<v-logo type="complete-brand" width="200rpx"></v-logo>
<v-logo type="complete-brand" width="150rpx"></v-logo>
```

## API

### Properties

| 属性名 | 类型 | 默认值 | 说明 |
|--------|------|--------|------|
| type | String | `'favicon-white'` | Logo类型，可选值：`favicon-white`、`favicon-brand`、`symbol-white`、`symbol-brand`、`complete-white`、`complete-brand` |
| width | String | `'200px'` | Logo宽度，支持rpx、px等单位 |

### Events

| 事件名 | 说明 | 回调参数 |
|--------|------|----------|
| tap | 点击Logo时触发 | 事件对象 |

### Slots

无插槽内容。

## Logo类型说明

### favicon 系列（图标型）
- **favicon-white**：白色图标，适用于深色背景
- **favicon-brand**：品牌色图标，适用于浅色背景

### symbol 系列（符号型）
- **symbol-white**：白色符号标志，适用于深色背景
- **symbol-brand**：品牌色符号标志，适用于浅色背景

### complete 系列（完整型）
- **complete-white**：白色完整标志，包含图标和文字
- **complete-brand**：品牌色完整标志，包含图标和文字

## 完整示例

```xml
<!-- 不同场景的Logo使用 -->
<view class="logo-showcase">
  <!-- 深色背景使用白色Logo -->
  <view class="dark-section">
    <v-logo type="favicon-white" width="60rpx"></v-logo>
    <v-logo type="symbol-white" width="80rpx"></v-logo>
    <v-logo type="complete-white" width="200rpx"></v-logo>
  </view>
  
  <!-- 浅色背景使用品牌色Logo -->
  <view class="light-section">
    <v-logo type="favicon-brand" width="60rpx"></v-logo>
    <v-logo type="symbol-brand" width="80rpx"></v-logo>
    <v-logo type="complete-brand" width="200rpx"></v-logo>
  </view>
  
  <!-- 可点击的Logo -->
  <v-logo 
    type="complete-brand" 
    width="180rpx"
    bind:tap="onLogoClick">
  </v-logo>
</view>
```

```javascript
Page({
  onLogoClick() {
    wx.navigateTo({
      url: '/pages/about/index'
    });
  }
});
```

## 使用场景

### 1. 页面头部

```xml
<view class="page-header">
  <v-logo type="complete-brand" width="160rpx"></v-logo>
  <text class="brand-name">品牌名称</text>
</view>
```

### 2. 启动页

```xml
<view class="splash-screen">
  <v-logo type="complete-brand" width="300rpx"></v-logo>
  <text class="welcome-text">欢迎使用</text>
</view>
```

### 3. 导航栏

```xml
<view class="navigation-bar">
  <v-logo type="symbol-brand" width="64rpx" bind:tap="goHome"></v-logo>
  <view class="nav-title">页面标题</view>
  <view class="nav-actions">操作按钮</view>
</view>
```

### 4. 登录页面

```xml
<view class="login-page">
  <view class="login-header">
    <v-logo type="complete-brand" width="240rpx"></v-logo>
    <text class="login-subtitle">请登录您的账户</text>
  </view>
  <!-- 登录表单 -->
</view>
```

### 5. 关于页面

```xml
<view class="about-page">
  <v-logo type="complete-brand" width="200rpx"></v-logo>
  <view class="app-info">
    <text class="app-name">应用名称</text>
    <text class="app-version">版本 1.0.0</text>
  </view>
</view>
```

### 6. 适配不同主题

```xml
<!-- 深色主题 -->
<view class="dark-theme">
  <v-logo type="complete-white" width="180rpx"></v-logo>
</view>

<!-- 浅色主题 -->
<view class="light-theme">
  <v-logo type="complete-brand" width="180rpx"></v-logo>
</view>
```

## 样式变量

组件使用以下 CSS 类名进行样式控制：

- `.vitamin-logo` - Logo基础样式类
- `.vitamin-logo.favicon-white` - 白色图标样式类
- `.vitamin-logo.favicon-brand` - 品牌色图标样式类
- `.vitamin-logo.symbol-white` - 白色符号样式类
- `.vitamin-logo.symbol-brand` - 品牌色符号样式类
- `.vitamin-logo.complete-white` - 白色完整标志样式类
- `.vitamin-logo.complete-brand` - 品牌色完整标志样式类

## 自定义样式

```css
/* 自定义Logo容器样式 */
.custom-logo-container {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20rpx;
}

/* Logo悬停效果 */
.interactive-logo .vitamin-logo {
  transition: transform 0.3s ease;
}

.interactive-logo .vitamin-logo:active {
  transform: scale(0.95);
}

/* Logo阴影效果 */
.logo-with-shadow .vitamin-logo {
  filter: drop-shadow(0 4rpx 8rpx rgba(0, 0, 0, 0.1));
}

/* 圆形Logo容器 */
.circular-logo {
  width: 120rpx;
  height: 120rpx;
  border-radius: 50%;
  background-color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
}
```

## 注意事项

1. **类型选择**：根据背景色选择合适的Logo类型（白色或品牌色）
2. **尺寸设置**：`width` 属性支持各种CSS单位，推荐使用rpx进行适配
3. **图片加载**：Logo图片托管在CDN上，确保网络连接正常
4. **虚拟主机**：组件设置了 `virtualHost: true`，在DOM中不会产生额外包装元素
5. **点击事件**：可以绑定 `tap` 事件实现点击交互
6. **比例保持**：使用 `mode="widthFix"` 保持Logo的宽高比不变
7. **性能优化**：SVG格式的Logo具有较好的缩放性和文件大小

## 设计指导

### 使用原则
- **品牌一致性**：在同一应用中保持Logo使用的一致性
- **对比度**：确保Logo与背景有足够的对比度
- **尺寸适当**：根据使用场景选择合适的Logo尺寸
- **响应式**：在不同屏幕尺寸下保持Logo的可读性

### 类型选择指导
- **favicon系列**：适用于小尺寸显示，如标签页图标、小按钮等
- **symbol系列**：适用于中等尺寸显示，如导航栏、工具栏等
- **complete系列**：适用于大尺寸显示，如页面头部、启动页等

### 背景适配
- **深色背景**：使用 `*-white` 系列保证可见性
- **浅色背景**：使用 `*-brand` 系列保持品牌识别度
- **渐变背景**：根据主要色调选择合适的Logo类型

### 交互设计
- 重要的Logo（如首页Logo）应该可以点击返回首页
- 在可点击的Logo上提供适当的视觉反馈
- 考虑为Logo添加loading状态（特别是网络较慢时）

### 布局建议
- Logo通常居中或左对齐显示
- 在头部导航中，Logo一般放在左侧
- 在启动页中，Logo通常垂直居中显示
- 为Logo周围留出适当的空白空间
