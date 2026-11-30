# Sticker 贴纸

## 概述

Sticker 是一个贴纸组件，用于在界面上添加装饰性的贴纸元素，如角标、徽章、促销标签等。

## 特性

- 🏷️ 多种贴纸样式
- 📍 灵活的定位
- 🎨 可自定义内容
- 📱 适配小程序环境

## 引入

```json
{
  "usingComponents": {
    "v-sticker": "plugin://vitamin-plugins/sticker"
  }
}
```

## 基础用法

### 基本贴纸

```xml
<view class="product-card">
  <image src="{{product.image}}" class="product-image"></image>
  <v-sticker text="NEW" position="top-right"></v-sticker>
</view>
```

### 不同位置

```xml
<v-sticker text="HOT" position="top-left"></v-sticker>
<v-sticker text="SALE" position="top-right"></v-sticker>
<v-sticker text="50%" position="bottom-left"></v-sticker>
```

## 使用场景

### 1. 商品角标

```xml
<view class="product-item">
  <image src="{{item.image}}" class="product-image"></image>
  <v-sticker wx:if="{{item.isNew}}" text="新品" color="blue"></v-sticker>
  <v-sticker wx:if="{{item.discount}}" text="{{item.discount}}折" color="gold"></v-sticker>
</view>
```

### 2. 状态标识

```xml
<view class="card">
  <v-sticker wx:if="{{item.isRecommended}}" text="推荐" color="blue"></v-sticker>
  <view class="card-content">...</view>
</view>
```

## API

### Properties

| 属性 | 类型 | 默认值 | 必填 | 说明 |
|------|------|--------|------|------|
| size | String | 'large' | 否 | 贴纸尺寸，可选值：'large'、'small' |
| color | String | 'gold' | 否 | 贴纸颜色，可选值：'gold'、'gray'、'blue' |

### Slots

| 名称 | 说明 |
|------|------|
| default | 贴纸内容，支持文字、图标等自定义内容 |

### 使用示例

#### 完整功能演示

```xml
<!-- 大尺寸金色贴纸 -->
<v-sticker size="large" color="gold">新品</v-sticker>

<!-- 小尺寸灰色贴纸 -->
<v-sticker size="small" color="gray">已售罄</v-sticker>

<!-- 蓝色品牌贴纸 -->
<v-sticker size="large" color="blue">官方推荐</v-sticker>
```

#### 不同尺寸对比

```xml
<view class="sticker-demo">
  <!-- 大尺寸 -->
  <view class="demo-row">
    <text class="demo-label">Large:</text>
    <v-sticker size="large" color="gold">HOT</v-sticker>
    <v-sticker size="large" color="gray">NEW</v-sticker>
    <v-sticker size="large" color="blue">推荐</v-sticker>
  </view>
  
  <!-- 小尺寸 -->
  <view class="demo-row">
    <text class="demo-label">Small:</text>
    <v-sticker size="small" color="gold">HOT</v-sticker>
    <v-sticker size="small" color="gray">NEW</v-sticker>
    <v-sticker size="small" color="blue">推荐</v-sticker>
  </view>
</view>
```

#### 不同颜色主题

```xml
<view class="color-demo">
  <!-- 金色主题 - 适用于促销、优惠 -->
  <v-sticker color="gold">限时优惠</v-sticker>
  <v-sticker color="gold">9.9折</v-sticker>
  
  <!-- 灰色主题 - 适用于状态、信息 -->
  <v-sticker color="gray">预售中</v-sticker>
  <v-sticker color="gray">库存不足</v-sticker>
  
  <!-- 蓝色主题 - 适用于品牌、推荐 -->
  <v-sticker color="blue">品牌直营</v-sticker>
  <v-sticker color="blue">编辑推荐</v-sticker>
</view>
```

#### 商品卡片应用

```xml
<view class="product-card">
  <view class="product-image-wrapper">
    <image src="{{product.image}}" class="product-image"></image>
    
    <!-- 多个贴纸组合使用 -->
    <view class="sticker-group">
      <v-sticker wx:if="{{product.isNew}}" size="small" color="blue">新品</v-sticker>
      <v-sticker wx:if="{{product.discount}}" size="small" color="gold">{{product.discount}}折</v-sticker>
      <v-sticker wx:if="{{product.isBrand}}" size="small" color="gray">品牌</v-sticker>
    </view>
  </view>
  
  <view class="product-info">
    <text class="product-title">{{product.title}}</text>
    <text class="product-price">¥{{product.price}}</text>
  </view>
</view>
```

```javascript
Page({
  data: {
    product: {
      image: '/images/product.jpg',
      title: '商品名称',
      price: 199,
      isNew: true,
      discount: '8.5',
      isBrand: true
    }
  }
});
```

#### 自定义内容贴纸

```xml
<!-- 文字 + 图标组合 -->
<v-sticker color="gold">
  <v-icon name="fire" size="size12"></v-icon>
  <text style="margin-left: 4rpx;">热销</text>
</v-sticker>

<!-- 纯图标贴纸 -->
<v-sticker color="blue">
  <v-icon name="crown" size="size16"></v-icon>
</v-sticker>

<!-- 数字徽章 -->
<v-sticker size="small" color="gold">99+</v-sticker>

<!-- 多行文字 -->
<v-sticker color="gray">
  <view class="multi-line-sticker">
    <text class="sticker-line">限时</text>
    <text class="sticker-line">特价</text>
  </view>
</v-sticker>
```

#### 动态贴纸显示

```xml
<view class="dynamic-stickers">
  <view wx:for="{{products}}" wx:key="id" class="product-item">
    <image src="{{item.image}}" class="item-image"></image>
    
    <!-- 根据商品状态动态显示贴纸 -->
    <v-sticker 
      wx:if="{{item.status}}"
      size="{{item.status === 'hot' ? 'large' : 'small'}}"
      color="{{getStickerColor(item.status)}}">
      {{getStickerText(item.status)}}
    </v-sticker>
  </view>
</view>
```

```javascript
Page({
  data: {
    products: [
      { id: 1, image: '/img1.jpg', status: 'new' },
      { id: 2, image: '/img2.jpg', status: 'hot' },
      { id: 3, image: '/img3.jpg', status: 'sale' }
    ]
  },
  
  getStickerColor(status) {
    const colorMap = {
      'new': 'blue',
      'hot': 'gold',
      'sale': 'gold',
      'sold': 'gray'
    };
    return colorMap[status] || 'gray';
  },
  
  getStickerText(status) {
    const textMap = {
      'new': '新品',
      'hot': '热销',
      'sale': '特价',
      'sold': '售罄'
    };
    return textMap[status] || '';
  }
});
```

#### 贴纸定位应用

```xml
<!-- 使用自定义样式实现定位 -->
<view class="positioned-container">
  <image src="{{image}}" class="main-image"></image>
  
  <!-- 右上角贴纸 -->
  <v-sticker class="sticker-top-right" color="gold">NEW</v-sticker>
  
  <!-- 左下角贴纸 -->
  <v-sticker class="sticker-bottom-left" color="blue" size="small">品牌</v-sticker>
</view>
```

```css
.positioned-container {
  position: relative;
  display: inline-block;
}

.sticker-top-right {
  position: absolute;
  top: 8rpx;
  right: 8rpx;
  z-index: 10;
}

.sticker-bottom-left {
  position: absolute;
  bottom: 8rpx;
  left: 8rpx;
  z-index: 10;
}
```

## 样式变量

### 组件样式类
- `.v-sticker` - 组件主容器
- `.v-sticker.large` - 大尺寸样式（高度34rpx，左右内边距8rpx）
- `.v-sticker.small` - 小尺寸样式（高度28rpx，左右内边距6rpx）
- `.v-sticker.gold` - 金色主题样式
- `.v-sticker.gray` - 灰色主题样式
- `.v-sticker.blue` - 蓝色主题样式
 - `.v-sticker.red` - 红色主题样式

### 尺寸规格
- **Large**: 高度 34rpx，内边距 0 8rpx
- **Small**: 高度 28rpx，内边距 0 6rpx

### 颜色主题
- **Gold**: 金色背景，适用于促销、优惠标签
- **Gray**: 灰色背景，适用于状态、信息标签  
- **Blue**: 蓝色背景，适用于品牌、推荐标签

## 自定义样式

```css
/* 自定义贴纸颜色 */
.custom-red.v-sticker {
  background-color: #ff4d4f;
  color: white;
}

.custom-green.v-sticker {
  background-color: #52c41a;
  color: white;
}

/* 圆形贴纸 */
.round-sticker.v-sticker {
  border-radius: 50%;
  width: 48rpx;
  height: 48rpx;
  padding: 0;
  justify-content: center;
}

/* 边框贴纸 */
.bordered-sticker.v-sticker {
  background-color: transparent;
  border: 2rpx solid #1890ff;
  color: #1890ff;
}

/* 阴影效果 */
.shadow-sticker.v-sticker {
  box-shadow: 0 4rpx 8rpx rgba(0, 0, 0, 0.1);
}

/* 渐变背景 */
.gradient-sticker.v-sticker {
  background: linear-gradient(45deg, #ff6b6b, #ffd93d);
  color: white;
}

/* 动画效果 */
.animated-sticker.v-sticker {
  animation: pulse 2s infinite;
}

@keyframes pulse {
  0% { transform: scale(1); }
  50% { transform: scale(1.05); }
  100% { transform: scale(1); }
}

/* 定位辅助样式 */
.sticker-positioned {
  position: relative;
}

.sticker-top-left {
  position: absolute;
  top: 8rpx;
  left: 8rpx;
  z-index: 10;
}

.sticker-top-right {
  position: absolute;
  top: 8rpx;
  right: 8rpx;
  z-index: 10;
}

.sticker-bottom-left {
  position: absolute;
  bottom: 8rpx;
  left: 8rpx;
  z-index: 10;
}

.sticker-bottom-right {
  position: absolute;
  bottom: 8rpx;
  right: 8rpx;
  z-index: 10;
}

/* 多行文字样式 */
.multi-line-sticker {
  display: flex;
  flex-direction: column;
  align-items: center;
  line-height: 1.2;
}

.sticker-line {
  font-size: 20rpx;
}
```

## 注意事项

1. **内容长度**：贴纸内容不宜过长，建议控制在2-4个字符以内
2. **尺寸选择**：根据使用场景选择合适的尺寸，避免过大影响界面美观
3. **颜色对比**：确保贴纸与背景有足够的对比度，保证可读性
4. **定位使用**：需要定位的贴纸，父容器要设置 `position: relative`
5. **层级管理**：合理使用 `z-index` 确保贴纸显示在正确的层级
6. **响应式**：在不同设备上测试贴纸的显示效果
7. **可访问性**：为纯图标贴纸提供适当的文字说明

## 设计指导

### 使用场景建议

#### 电商场景
- **促销标签**：使用金色主题，如"限时特价"、"9折优惠"
- **商品状态**：使用灰色主题，如"预售中"、"库存紧张"
- **品牌推荐**：使用蓝色主题，如"官方推荐"、"编辑精选"

```xml
<view class="product-stickers">
  <v-sticker color="gold" size="small">限时特价</v-sticker>
  <v-sticker color="gray" size="small">现货</v-sticker>
  <v-sticker color="blue" size="small">品牌直营</v-sticker>
</view>
```

#### 内容分类
- **文章标签**：使用小尺寸贴纸标识文章类型
- **重要程度**：用不同颜色表示内容的重要等级
- **状态标识**：标识内容的审核、发布状态

```xml
<view class="content-item">
  <v-sticker size="small" color="blue">置顶</v-sticker>
  <v-sticker size="small" color="gold">热门</v-sticker>
  <text class="content-title">{{title}}</text>
</view>
```

#### 功能引导
- **新功能**：使用醒目的颜色引导用户关注
- **活动入口**：标识特殊活动或功能入口
- **版本标识**：标识功能的版本或状态

### 视觉设计原则

#### 层次感
- 重要信息使用大尺寸和醒目颜色
- 次要信息使用小尺寸和低调颜色
- 避免在同一视图中使用过多贴纸

#### 一致性
- 同类型的贴纸保持统一的样式和颜色
- 建立清晰的颜色语义规范
- 保持尺寸使用的一致性

#### 可读性
- 确保文字内容清晰可读
- 选择合适的字体大小和颜色对比
- 避免背景干扰文字识别

### 最佳实践

#### 组合使用
```xml
<!-- 推荐：贴纸组合有序排列 -->
<view class="sticker-group">
  <v-sticker size="small" color="blue">新品</v-sticker>
  <v-sticker size="small" color="gold">8折</v-sticker>
</view>

<!-- 不推荐：贴纸过多混乱 -->
<view class="sticker-chaos">
  <v-sticker size="large" color="gold">新品</v-sticker>
  <v-sticker size="small" color="blue">热销</v-sticker>
  <v-sticker size="large" color="gray">推荐</v-sticker>
  <v-sticker size="small" color="gold">限时</v-sticker>
</view>
```

#### 动态显示
```javascript
// 根据业务逻辑动态显示贴纸
Page({
  data: {
    productStickers: []
  },
  
  updateProductStickers(product) {
    const stickers = [];
    
    if (product.isNew) {
      stickers.push({ text: '新品', color: 'blue', size: 'small' });
    }
    
    if (product.discount > 0) {
      stickers.push({ 
        text: `${product.discount}折`, 
        color: 'gold', 
        size: 'small' 
      });
    }
    
    if (product.stock < 10) {
      stickers.push({ text: '库存紧张', color: 'gray', size: 'small' });
    }
    
    this.setData({ productStickers: stickers });
  }
});
```

#### 性能考虑
- 避免在长列表中使用过多动画贴纸
- 合理使用条件渲染减少不必要的DOM节点
- 对于静态贴纸内容，考虑使用图片替代

#### 可维护性
```javascript
// 建立贴纸配置常量
const STICKER_CONFIG = {
  NEW: { text: '新品', color: 'blue', size: 'small' },
  HOT: { text: '热销', color: 'gold', size: 'small' },
  SALE: { text: '特价', color: 'gold', size: 'large' },
  SOLD_OUT: { text: '售罄', color: 'gray', size: 'small' }
};

// 统一的贴纸生成方法
getStickerConfig(type) {
  return STICKER_CONFIG[type] || null;
}
```
