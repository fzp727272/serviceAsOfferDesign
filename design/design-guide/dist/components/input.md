# Input 输入框

**输入框组件还未 release 请勿使用**

## 概述

Input 是一个搜索输入框组件，提供明暗两种主题模式，支持圆角样式和前置图标，适用于搜索和输入场景。

## 特性

- 🌓 支持明暗两种主题模式（Light、Dark）
- 🔘 支持圆角样式
- 🎨 支持前置图标
- 📏 可自定义高度
- 🔍 专为搜索场景优化
- 📱 适配小程序环境

## 引入

```json
{
  "usingComponents": {
    "v-input": "plugin://vitamin-plugins/input"
  }
}
```

## 基础用法

### 基本输入框

```xml
<v-input></v-input>
```

### 明暗主题

```xml
<!-- 浅色主题 -->
<v-input mode="Light"></v-input>

<!-- 深色主题 -->
<v-input mode="Dark"></v-input>
```

### 圆角样式

```xml
<v-input round="{{true}}"></v-input>
```

### 带前置图标

```xml
<v-input iconPerfix="search"></v-input>
```

### 自定义高度

```xml
<v-input height="80rpx"></v-input>
```

### 组合使用

```xml
<v-input 
  mode="Light" 
  round="{{true}}" 
  iconPerfix="search" 
  height="88rpx">
</v-input>
```

## API

### Properties

| 属性名 | 类型 | 默认值 | 说明 |
|--------|------|--------|------|
| mode | String | `'Light'` | 主题模式，可选值：`Light`、`Dark` |
| round | Boolean | `false` | 是否启用圆角样式 |
| iconPerfix | String | `''` | 前置图标名称 |
| height | String | `''` | 自定义高度，如：`80rpx`、`40px` |

### Events

继承小程序原生 input 组件的所有事件：

| 事件名 | 说明 | 回调参数 |
|--------|------|----------|
| input | 输入内容时触发 | `{value: string, detail: {...}}` |
| focus | 获得焦点时触发 | `{value: string, detail: {...}}` |
| blur | 失去焦点时触发 | `{value: string, detail: {...}}` |
| confirm | 点击确认键时触发 | `{value: string, detail: {...}}` |

## 使用场景

### 1. 搜索页面

```xml
<view class="search-page">
  <view class="search-header">
    <v-input 
      mode="Light" 
      round="{{true}}" 
      iconPerfix="search" 
      placeholder="搜索商品、店铺、品牌"
      bind:input="onSearchInput"
      bind:confirm="onSearchConfirm">
    </v-input>
  </view>
  
  <view class="search-suggestions" wx:if="{{suggestions.length > 0}}">
    <view wx:for="{{suggestions}}" wx:key="index" class="suggestion-item" bind:tap="onSuggestionTap">
      {{item}}
    </view>
  </view>
</view>
```

### 2. 导航栏搜索

```xml
<view class="navbar">
  <view class="navbar-search">
    <v-input 
      mode="Light" 
      round="{{true}}" 
      iconPerfix="search" 
      height="64rpx"
      placeholder="搜索">
    </v-input>
  </view>
</view>
```

### 3. 暗色主题页面

```xml
<view class="dark-theme-page">
  <view class="search-section">
    <v-input 
      mode="Dark" 
      round="{{true}}" 
      iconPerfix="search" 
      placeholder="输入关键词搜索">
    </v-input>
  </view>
</view>
```

### 4. 筛选输入

```xml
<view class="filter-section">
  <view class="filter-item">
    <text class="filter-label">价格范围</text>
    <view class="price-inputs">
      <v-input mode="Light" height="60rpx" placeholder="最低价"></v-input>
      <text class="price-separator">-</text>
      <v-input mode="Light" height="60rpx" placeholder="最高价"></v-input>
    </view>
  </view>
</view>
```

## 主题样式

### Light 主题
- 浅色背景
- 深色文本
- 适用于浅色界面

### Dark 主题
- 深色背景
- 浅色文本
- 适用于深色界面或夜间模式

## 自定义样式

```css
/* 搜索页面样式 */
.search-header {
  padding: 20rpx 24rpx;
  background-color: #f8f8f8;
}

/* 导航栏样式 */
.navbar-search {
  flex: 1;
  margin: 0 20rpx;
}

/* 暗色主题页面 */
.dark-theme-page {
  background-color: #1a1a1a;
  color: #ffffff;
}

/* 筛选区域样式 */
.filter-section {
  padding: 24rpx;
  background-color: #ffffff;
}

.filter-item {
  margin-bottom: 32rpx;
}

.filter-label {
  display: block;
  font-size: 28rpx;
  color: #333;
  margin-bottom: 16rpx;
}

.price-inputs {
  display: flex;
  align-items: center;
  gap: 16rpx;
}

.price-separator {
  font-size: 24rpx;
  color: #999;
}
```

## 注意事项

1. 组件基于小程序原生 input 组件封装，支持所有原生属性和事件
2. `height` 属性使用字符串格式，需要包含单位（如 rpx、px）
3. 图标名称需要在图标库中存在
4. 主题模式会影响整体的颜色方案
5. 圆角样式在不同主题下可能有不同的视觉效果

## 设计指导

- 根据页面整体色调选择合适的主题模式
- 搜索场景建议使用前置搜索图标
- 合理设置输入框高度，确保良好的触摸体验
- 保持输入框样式与页面设计风格一致
- 考虑不同屏幕尺寸下的显示效果
