# Empty 空状态

## 概述

Empty 是一个空状态组件，用于在没有数据或内容为空时向用户显示友好的提示信息。提供多种预设场景图标和自定义功能，帮助改善用户体验。

## 特性

- 🎨 丰富的预设场景图标（订单、购物车、优惠券等）
- 🖼️ 支持自定义图标和图片
- 📝 可自定义提示文本
- 🔘 可选的操作按钮
- 📐 灵活的布局配置
- 🌐 CDN 托管的图标资源

## 引入

```json
{
  "usingComponents": {
    "v-empty": "plugin://vitamin-plugins/empty"
  }
}
```

## 基础用法

### 默认空状态

```xml
<v-empty></v-empty>
```

### 带文本的空状态

```xml
<v-empty text="暂无数据"></v-empty>
```

### 带按钮的空状态

```xml
<v-empty 
  text="购物车空空如也" 
  buttonText="去购物" 
  bind:buttonClick="goShopping">
</v-empty>
```

### 不同场景的空状态

```xml
<!-- 订单为空 -->
<v-empty icon="order" text="暂无订单" buttonText="去下单"></v-empty>

<!-- 购物车为空 -->
<v-empty icon="cart" text="购物车空空如也" buttonText="去购物"></v-empty>

<!-- 收藏为空 -->
<v-empty icon="collection" text="还没有收藏商品" buttonText="去收藏"></v-empty>

<!-- 404页面 -->
<v-empty icon="404" text="页面不存在" buttonText="返回首页"></v-empty>
```

### 自定义图标

```xml
<v-empty 
  icon="https://your-domain.com/custom-empty-icon.png" 
  text="自定义空状态">
</v-empty>
```

### 自定义布局

```xml
<v-empty 
  top="20vh" 
  side="100rpx" 
  icon="general" 
  text="自定义位置的空状态">
</v-empty>
```

## API

### Properties

| 属性名 | 类型 | 默认值 | 说明 |
|--------|------|--------|------|
| top | String | `'10vh'` | 组件距离顶部的距离 |
| side | String | `'120rpx'` | 组件的侧边距 |
| icon | String | `'general'` | 图标类型或自定义图片URL |
| text | String | `''` | 提示文本 |
| buttonText | String | `''` | 按钮文本，为空时不显示按钮 |

### Events

| 事件名 | 说明 | 回调参数 |
|--------|------|----------|
| buttonClick | 点击按钮时触发 | 无 |

## 预设图标类型

组件提供以下预设场景图标：

| 图标类型 | 说明 | 适用场景 |
|----------|------|----------|
| order | 订单 | 订单列表为空 |
| cart | 购物车 | 购物车为空 |
| giftcard | 礼品卡 | 礼品卡列表为空 |
| coupon | 优惠券 | 优惠券列表为空 |
| exchange | 兑换 | 兑换记录为空 |
| bill | 账单 | 账单列表为空 |
| stores | 门店 | 门店列表为空 |
| delivery | 门店自提 | 自提订单为空 |
| collection | 收藏 | 收藏列表为空 |
| evaluation | 评价 | 评价列表为空 |
| general | 通用 | 通用空状态 |
| 404 | 404错误 | 页面不存在 |

## 使用场景

### 1. 列表页面空状态

```xml
<view class="order-list">
  <view wx:if="{{orders.length > 0}}">
    <view wx:for="{{orders}}" wx:key="id" class="order-item">
      <!-- 订单项内容 -->
    </view>
  </view>
  <v-empty wx:else="" icon="order" text="您还没有任何订单" buttonText="去下单" bind:buttonClick="goShopping"></v-empty>
</view>
```

### 2. 搜索结果为空

```xml
<view class="search-results">
  <view wx:if="{{searchResults.length > 0}}">
    <!-- 搜索结果内容 -->
  </view>
  <v-empty 
    wx:else="" 
    icon="general" 
    text="没有找到相关商品" 
    buttonText="重新搜索"
    bind:buttonClick="clearSearch">
  </v-empty>
</view>
```

### 3. 网络错误状态

```xml
<view class="content-container">
  <view wx:if="{{!networkError && data.length > 0}}">
    <!-- 正常内容 -->
  </view>
  <v-empty 
    wx:elif="{{networkError}}" 
    icon="404" 
    text="网络连接失败" 
    buttonText="重试"
    bind:buttonClick="retry">
  </v-empty>
  <v-empty 
    wx:else="" 
    icon="general" 
    text="暂无数据">
  </v-empty>
</view>
```

### 4. 分类页面

```javascript
// 页面逻辑
data: {
  currentCategory: 'electronics',
  categoryData: {
    electronics: [],
    clothing: [],
    books: []
  }
},

getCurrentCategoryData() {
  return this.data.categoryData[this.data.currentCategory] || [];
},

getEmptyConfig() {
  const configs = {
    electronics: { icon: 'general', text: '该分类暂无商品', buttonText: '看看其他分类' },
    clothing: { icon: 'general', text: '服装分类暂时缺货', buttonText: '查看推荐' },
    books: { icon: 'general', text: '图书分类建设中', buttonText: '返回首页' }
  };
  return configs[this.data.currentCategory] || configs.electronics;
}
```

```xml
<view class="category-page">
  <view wx:if="{{getCurrentCategoryData().length > 0}}">
    <!-- 分类商品列表 -->
  </view>
  <v-empty 
    wx:else=""
    icon="{{getEmptyConfig().icon}}"
    text="{{getEmptyConfig().text}}"
    buttonText="{{getEmptyConfig().buttonText}}"
    bind:buttonClick="handleEmptyAction">
  </v-empty>
</view>
```

### 5. 个人中心功能模块

```xml
<!-- 我的优惠券 -->
<view class="coupon-section">
  <view class="section-title">我的优惠券</view>
  <view wx:if="{{coupons.length > 0}}" class="coupon-list">
    <!-- 优惠券列表 -->
  </view>
  <v-empty 
    wx:else="" 
    icon="coupon" 
    text="暂无可用优惠券" 
    buttonText="去领券"
    top="5vh"
    side="60rpx"
    bind:buttonClick="getCoupons">
  </v-empty>
</view>
```

## 自定义样式

```css
/* 自定义空状态容器样式 */
.custom-empty-container {
  min-height: 60vh;
  display: flex;
  align-items: center;
  justify-content: center;
}

/* 自定义文本样式 */
.custom-empty-text {
  color: #999;
  font-size: 28rpx;
  margin-top: 40rpx;
}

/* 自定义按钮样式 */
.custom-empty-button {
  margin-top: 40rpx;
  background-color: #007aff;
  color: white;
  border-radius: 40rpx;
  padding: 20rpx 60rpx;
}
```

## 最佳实践

### 1. 根据业务场景选择合适的图标

```javascript
// 统一的空状态配置
const EmptyConfigs = {
  ORDER_LIST: { icon: 'order', text: '暂无订单', buttonText: '去购物' },
  CART: { icon: 'cart', text: '购物车是空的', buttonText: '去逛逛' },
  SEARCH: { icon: 'general', text: '没有找到相关内容', buttonText: '换个关键词试试' },
  NETWORK_ERROR: { icon: '404', text: '网络连接失败', buttonText: '重试' },
  COLLECTION: { icon: 'collection', text: '还没有收藏', buttonText: '去收藏' }
};
```

### 2. 响应式布局适配

```javascript
// 根据屏幕尺寸调整布局
onLoad() {
  const systemInfo = wx.getSystemInfoSync();
  const screenHeight = systemInfo.screenHeight;
  
  this.setData({
    emptyTop: screenHeight < 600 ? '15vh' : '20vh',
    emptySide: screenHeight < 600 ? '80rpx' : '120rpx'
  });
}
```

### 3. 动态内容处理

```javascript
// 根据不同状态显示不同的空状态
computed: {
  emptyConfig() {
    if (this.data.isLoading) return null;
    if (this.data.isError) return EmptyConfigs.NETWORK_ERROR;
    if (this.data.isSearchMode) return EmptyConfigs.SEARCH;
    return EmptyConfigs.ORDER_LIST;
  }
}
```

## 注意事项

1. 图标资源托管在CDN上，确保网络连接正常
2. 自定义图标URL需要确保图片资源的可访问性
3. 按钮文本为空时不会显示按钮
4. 合理设置 `top` 和 `side` 参数以适配不同屏幕尺寸
5. 在列表数据加载时避免显示空状态组件

## 设计指导

- 选择与业务场景匹配的图标类型
- 提示文本应该友好且具有指导性
- 操作按钮应该提供明确的下一步行动
- 保持空状态样式与整体应用风格一致
- 考虑用户的心理感受，避免让用户感到沮丧
