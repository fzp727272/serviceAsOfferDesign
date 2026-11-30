# Tabs 标签页

## 概述

Tabs 是一个功能强大的标签页组件，支持多种样式类型、横向滚动、动画效果等功能，适用于内容分类展示场景。

## 特性

- 🎨 多种样式类型（underline、button-white、button-brand）
- 📱 支持横向滚动
- ✨ 支持切换动画
- 🎯 可自定义默认激活项
- 📐 支持自定义定位
- 🔄 支持首次加载滚动
- 📱 适配小程序环境

## 引入

```json
{
  "usingComponents": {
    "v-tabs": "plugin://vitamin-plugins/tabs"
  }
}
```

## 基础用法

### 基本标签页

```xml
<v-tabs 
  items="{{tabItems}}" 
  bind:change="onTabChange">
</v-tabs>
```

```javascript
Page({
  data: {
    tabItems: [
      { key: 'tab1', name: '标签1' },
      { key: 'tab2', name: '标签2' },
      { key: 'tab3', name: '标签3' }
    ]
  },

  onTabChange(event) {
    const { activeKey } = event.detail;
    console.log('当前激活标签:', activeKey);
  }
});
```

### 不同样式类型

```xml
<!-- 下划线样式 -->
<v-tabs type="underline" items="{{tabItems}}"></v-tabs>

<!-- 白色按钮样式 -->
<v-tabs type="button-white" items="{{tabItems}}"></v-tabs>

<!-- 品牌色按钮样式 -->
<v-tabs type="button-brand" items="{{tabItems}}"></v-tabs>
```

### 可滚动标签页

```xml
<v-tabs 
  type="underline" 
  scrollable="{{true}}" 
  items="{{manyTabItems}}">
</v-tabs>
```

```javascript
Page({
  data: {
    manyTabItems: [
      { key: 'category1', name: '运动户外' },
      { key: 'category2', name: '时尚服饰' },
      { key: 'category3', name: '数码电器' },
      { key: 'category4', name: '家居生活' },
      { key: 'category5', name: '美食酒水' },
      { key: 'category6', name: '母婴用品' },
      { key: 'category7', name: '图书文娱' }
    ]
  }
});
```

### 设置默认激活项

```xml
<v-tabs 
  items="{{tabItems}}" 
  defaultActiveKey="tab2">
</v-tabs>
```

### 自定义定位和动画

```xml
<v-tabs 
  items="{{tabItems}}" 
  position="fixed" 
  enableAnimation="{{false}}" 
  enableFirstScroll="{{false}}">
</v-tabs>
```

## API

### Properties

| 属性名 | 类型 | 默认值 | 说明 |
|--------|------|--------|------|
| type | String | `'underline'` | 标签样式类型，可选值：`underline`、`button-white`、`button-brand` |
| scrollable | Boolean | `false` | 是否可横向滚动 |
| items | Array | `[]` | 标签数据数组，格式：`[{key: string, name: string, badge?: number, badgeType?: string}]` |
| defaultActiveKey | String | `''` | 默认激活的标签key |
| position | String | `'relative'` | 定位方式，用于解决微信scroll-view的bug |
| enableFirstScroll | Boolean | `true` | 首次加载组件时是否触发滚动事件 |
| enableAnimation | Boolean | `true` | 是否启用切换动画 |

### Events

| 事件名 | 说明 | 回调参数 |
|--------|------|----------|
| change | 标签切换时触发 | `{activeKey: string}` |

### Items 数据格式

```javascript
// 标签项数据结构
{
  key: 'unique-key',    // 唯一标识
  name: 'Display Name', // 显示名称
  badge: 1,             // 徽标数字，可选；0 或缺省不显示，超过 99 显示 99+
  badgeType: 'negative' // 徽标主题色，可选：primary / negative
}
```

## 样式类型说明

### Underline 下划线样式
- 经典的下划线指示器
- 适用于大多数场景
- 简洁清晰的视觉效果

### Button-white 白色按钮样式
- 按钮式的标签设计
- 白色背景，适合深色主题
- 更强的视觉层次感

### Button-brand 品牌色按钮样式
- 使用品牌主色调
- 更突出的视觉效果
- 适合重要的功能区域

## 使用场景

### 1. 商品分类

```xml
<view class="product-categories">
  <v-tabs 
    type="underline" 
    scrollable="{{true}}" 
    items="{{categoryTabs}}" 
    bind:change="onCategoryChange">
  </v-tabs>
  
  <view class="product-list">
    <view wx:for="{{currentProducts}}" wx:key="id" class="product-item">
      <!-- 商品内容 -->
    </view>
  </view>
</view>
```

```javascript
Page({
  data: {
    categoryTabs: [
      { key: 'all', name: '全部' },
      { key: 'sports', name: '运动户外' },
      { key: 'fashion', name: '时尚服饰' },
      { key: 'digital', name: '数码电器' }
    ],
    currentCategory: 'all',
    allProducts: {},
    currentProducts: []
  },

  onCategoryChange(event) {
    const { activeKey } = event.detail;
    this.setData({
      currentCategory: activeKey,
      currentProducts: this.data.allProducts[activeKey] || []
    });
    
    // 加载对应分类的商品数据
    this.loadCategoryProducts(activeKey);
  }
});
```

### 2. 个人中心功能

```xml
<view class="profile-page">
  <v-tabs 
    type="button-white" 
    items="{{profileTabs}}" 
    defaultActiveKey="orders" 
    bind:change="onProfileTabChange">
  </v-tabs>
  
  <view class="tab-content">
    <view wx:if="{{activeTab === 'orders'}}">
      <!-- 订单内容 -->
    </view>
    <view wx:elif="{{activeTab === 'favorites'}}">
      <!-- 收藏内容 -->
    </view>
    <view wx:elif="{{activeTab === 'coupons'}}">
      <!-- 优惠券内容 -->
    </view>
  </view>
</view>
```

### 3. 新闻资讯

```xml
<view class="news-page">
  <v-tabs 
    type="underline" 
    items="{{newsTabs}}" 
    enableAnimation="{{true}}" 
    bind:change="onNewsTabChange">
  </v-tabs>
  
  <swiper current="{{currentTabIndex}}" bind:change="onSwiperChange">
    <swiper-item wx:for="{{newsTabs}}" wx:key="key">
      <scroll-view scroll-y class="tab-scroll-view">
        <!-- 新闻列表内容 -->
      </scroll-view>
    </swiper-item>
  </swiper>
</view>
```

### 4. 数据统计

```xml
<view class="statistics-page">
  <v-tabs 
    type="button-brand" 
    items="{{statisticsTabs}}" 
    bind:change="onStatisticsTabChange">
  </v-tabs>
  
  <view class="chart-container">
    <!-- 图表组件 -->
  </view>
</view>
```

## 自定义样式

```css
/* 标签容器样式 */
.tabs-container {
  background-color: #ffffff;
  border-bottom: 1rpx solid #f0f0f0;
}

/* 内容区域样式 */
.tab-content {
  min-height: calc(100vh - 100rpx);
  background-color: #f8f8f8;
}

/* 滚动视图样式 */
.tab-scroll-view {
  height: 100%;
  padding: 24rpx;
}

/* 固定定位样式 */
.fixed-tabs {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 100;
  background-color: #ffffff;
}

/* 响应式调整 */
@media (max-width: 750rpx) {
  .tabs-container {
    font-size: 28rpx;
  }
}
```

## 注意事项

1. `position` 属性主要用于解决微信小程序scroll-view的已知bug
2. `enableAnimation` 在某些情况下可能影响滚动性能，可根据需要关闭
3. 标签数量较多时建议启用 `scrollable` 属性
4. `defaultActiveKey` 必须在 `items` 数组中存在
5. 动画执行未完成时连续滚动可能失效，这是微信小程序的已知问题

## 性能优化

1. 对于大量标签，使用虚拟滚动或分页加载
2. 合理使用 `enableAnimation` 属性
3. 避免在标签切换时进行大量DOM操作
4. 使用防抖处理频繁的切换操作

## 设计指导

- 标签数量建议控制在合理范围内
- 标签名称应简洁明了
- 根据页面风格选择合适的样式类型
- 重要功能使用醒目的按钮样式
- 保持标签样式在整个应用中的一致性
