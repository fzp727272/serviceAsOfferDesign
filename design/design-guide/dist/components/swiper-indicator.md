# Swiper Indicator 轮播指示器

## 概述

Swiper Indicator 是一个轮播指示器组件，用于显示当前轮播的进度和位置。支持数字指示器和进度条两种样式，以及明暗两种主题。

## 特性

- 📊 支持两种指示器类型（数字指示器、进度条）
- 🎨 支持明暗两种主题（Light、Dark）
- 📱 自动计算进度和位置
- 🔄 平滑的过渡动画
- 📐 响应式设计

## 引入

```json
{
  "usingComponents": {
    "v-swiper-indicator": "plugin://vitamin-plugins/swiper-indicator"
  }
}
```

## 基础用法

### 数字指示器

```xml
<v-swiper-indicator 
  type="indicator" 
  theme="Light" 
  total="{{5}}" 
  current="{{1}}">
</v-swiper-indicator>
```

### 进度条指示器

```xml
<v-swiper-indicator 
  type="bar" 
  theme="Light" 
  total="{{5}}" 
  current="{{1}}">
</v-swiper-indicator>
```

## 完整示例

### 与轮播图结合使用

```xml
<swiper current="{{swiperCurrent}}" bind:change="onSwiperChange" indicator-dots="{{false}}">
  <swiper-item wx:for="{{images}}" wx:key="index">
    <image src="{{item}}" class="swiper-image" mode="aspectFill"></image>
  </swiper-item>
</swiper>

<!-- 数字指示器 -->
<v-swiper-indicator 
  type="indicator" 
  theme="Light" 
  total="{{total}}" 
  current="{{current}}">
</v-swiper-indicator>

<!-- 进度条指示器 -->
<v-swiper-indicator 
  type="bar" 
  theme="Dark" 
  total="{{total}}" 
  current="{{current}}">
</v-swiper-indicator>
```

```javascript
Page({
  data: {
    current: 1,
    total: 5,
    swiperCurrent: 0,
    images: [
      'https://example.com/image1.jpg',
      'https://example.com/image2.jpg',
      'https://example.com/image3.jpg',
      'https://example.com/image4.jpg',
      'https://example.com/image5.jpg'
    ]
  },

  onSwiperChange(e) {
    const current = e.detail.current + 1;
    this.setData({
      current: current,
      swiperCurrent: e.detail.current
    });
  }
});
```

## 不同主题

### 明亮主题（Light）

```xml
<!-- 适用于深色背景 -->
<v-swiper-indicator type="indicator" theme="Light" total="{{5}}" current="{{1}}"></v-swiper-indicator>
<v-swiper-indicator type="bar" theme="Light" total="{{5}}" current="{{1}}"></v-swiper-indicator>
```

### 暗色主题（Dark）

```xml
<!-- 适用于浅色背景 -->
<v-swiper-indicator type="indicator" theme="Dark" total="{{5}}" current="{{1}}"></v-swiper-indicator>
<v-swiper-indicator type="bar" theme="Dark" total="{{5}}" current="{{1}}"></v-swiper-indicator>
```

## API

### Properties

| 属性名 | 类型 | 默认值 | 说明 |
|--------|------|--------|------|
| type | String | `'bar'` | 指示器类型，可选值：`indicator`（数字指示器）、`bar`（进度条） |
| theme | String | `'Dark'` | 主题，可选值：`Light`（明亮主题）、`Dark`（暗色主题） |
| total | Number | `4` | 轮播图总数 |
| current | Number | `1` | 当前轮播图索引（从1开始） |

### 样式说明

#### 数字指示器样式
- 圆角矩形背景
- 显示"当前页/总页数"格式（如：1/5）
- 尺寸：72rpx × 48rpx
- 字体大小：20rpx

#### 进度条样式
- 横向进度条
- 高度：4rpx
- 支持平滑过渡动画
- 进度宽度自动计算

## 样式变量

组件使用以下CSS类名进行样式控制：

### 数字指示器
- `.v-swiper-indicator` - 基础样式类
- `.v-swiper-indicator.Light` - 明亮主题样式
- `.v-swiper-indicator.Dark` - 暗色主题样式

### 进度条
- `.v-swiper-bar` - 进度条容器样式
- `.v-swiper-bar-current` - 当前进度样式
- `.v-swiper-bar.Light` - 明亮主题样式
- `.v-swiper-bar.Dark` - 暗色主题样式

## 设计指导

### 使用场景
- 轮播图指示器
- 步骤进度显示
- 分页指示器
- 内容导航指示

### 主题选择
- **Light主题**：适用于深色背景，提供白色文本和浅色边框
- **Dark主题**：适用于浅色背景，提供深色文本和深色边框

### 类型选择
- **数字指示器**：适用于需要明确显示当前位置和总数的场景
- **进度条**：适用于更简洁的进度展示，通常与页面信息文本配合使用

## 注意事项

1. `current` 属性从1开始计数，而不是从0开始
2. 进度条的宽度和位置通过WXS自动计算，确保动画流畅
3. 组件会自动处理边界情况，如current超出范围时的显示
4. 建议在不同背景色下选择合适的主题以确保可读性
5. 进度条类型适合与页面信息文本结合使用，提供更完整的用户体验

## 性能优化

- 使用WXS进行样式计算，避免频繁的setData调用
- 过渡动画使用CSS transition，性能更好
- 组件内部无状态管理，完全由外部props控制
