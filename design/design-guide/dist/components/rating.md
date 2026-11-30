# Rating 评分

## 概述

Rating 是一个评分组件，用于显示和选择评分，支持星级显示、半星显示、只读模式等功能。

## 特性

- ⭐ 星级评分显示
- 🌟 支持半星显示
- 👆 可交互评分选择
- 👁️ 只读模式
- 🎨 可自定义样式
- 📏 多种尺寸选择

## 引入

```json
{
  "usingComponents": {
    "v-rating": "plugin://vitamin-plugins/rating"
  }
}
```

## 基础用法

### 基本评分

```xml
<v-rating value="{{4.5}}" bind:change="onRatingChange"></v-rating>
```

### 只读模式

```xml
<v-rating value="{{product.rating}}" readonly="{{true}}"></v-rating>
```

### 不同尺寸

```xml
<v-rating value="{{4}}" size="large"></v-rating>
<v-rating value="{{4}}" size="medium"></v-rating>
<v-rating value="{{4}}" size="small"></v-rating>
```

## 使用场景

### 1. 商品评分

```xml
<view class="product-rating">
  <v-rating value="{{product.avgRating}}" readonly size="small"></v-rating>
  <text class="rating-text">{{product.avgRating}}分</text>
  <text class="review-count">({{product.reviewCount}}条评价)</text>
</view>
```

### 2. 评价页面

```xml
<view class="review-form">
  <view class="rating-section">
    <text class="section-title">商品评分</text>
    <v-rating value="{{userRating}}" bind:change="onUserRatingChange"></v-rating>
  </view>
</view>
```

## API

### Properties

| 属性 | 类型 | 默认值 | 必填 | 说明 |
|------|------|--------|------|------|
| allowClear | Boolean | false | 否 | 是否允许清除，再次点击当前评分可清零 |
| size | String | 'large' | 否 | 尺寸大小，可选值：'large'、'medium' |
| row | String | 'single' | 否 | 文字排版模式，可选值：'single'、'double' |
| showResult | Boolean | true | 否 | 是否显示评分文字说明 |
| starSpan | String | '' | 否 | 星星间距，CSS 单位值 |
| disabled | Boolean | false | 否 | 是否禁用 |
| textWidth | String | 'auto' | 否 | 单行模式下文字区域宽度 |
| defaultValue | Number | 0 | 否 | 默认评分值 |
| rateList | Array | ['非常不满意','不满意','一般','满意','非常满意'] | 否 | 评分等级描述数组 |

### Events

| 事件名 | 说明 | 参数 |
|--------|------|------|
| change | 评分改变时触发 | event.detail = { rating: Number } |

### 使用示例

#### 完整功能演示

```xml
<v-rating 
  defaultValue="{{rating}}"
  size="large"
  row="single"
  showResult="{{true}}"
  allowClear="{{true}}"
  disabled="{{false}}"
  textWidth="120rpx"
  starSpan="16rpx"
  rateList="{{customRateList}}"
  bind:change="onRatingChange">
</v-rating>
```

```javascript
Page({
  data: {
    rating: 3,
    customRateList: ['很差', '较差', '一般', '较好', '很好']
  },
  
  onRatingChange(e) {
    const { rating } = e.detail;
    console.log('当前评分:', rating);
    this.setData({ rating });
  }
});
```

#### 不同尺寸对比

```xml
<!-- 大尺寸 -->
<view class="rating-demo">
  <text class="demo-title">Large 尺寸</text>
  <v-rating defaultValue="{{4}}" size="large" bind:change="onLargeChange"></v-rating>
</view>

<!-- 中等尺寸 -->
<view class="rating-demo">
  <text class="demo-title">Medium 尺寸</text>
  <v-rating defaultValue="{{4}}" size="medium" bind:change="onMediumChange"></v-rating>
</view>
```

#### 不同排版模式

```xml
<!-- 单行模式 -->
<v-rating 
  defaultValue="{{3}}" 
  row="single"
  textWidth="100rpx"
  bind:change="onSingleRowChange">
</v-rating>

<!-- 双行模式 -->
<v-rating 
  defaultValue="{{3}}" 
  row="double"
  bind:change="onDoubleRowChange">
</v-rating>
```

#### 只读评分显示

```xml
<v-rating 
  defaultValue="{{product.avgRating}}" 
  disabled="{{true}}"
  showResult="{{false}}"
  size="medium">
</v-rating>
```

#### 自定义评分描述

```xml
<v-rating 
  defaultValue="{{serviceRating}}"
  rateList="{{['极差服务', '差服务', '一般服务', '好服务', '优质服务']}}"
  bind:change="onServiceRatingChange">
</v-rating>
```

#### 可清除评分

```xml
<v-rating 
  defaultValue="{{userRating}}"
  allowClear="{{true}}"
  bind:change="onClearableRatingChange">
</v-rating>
```

```javascript
Page({
  data: {
    userRating: 0
  },
  
  onClearableRatingChange(e) {
    const { rating } = e.detail;
    this.setData({ userRating: rating });
    
    if (rating === 0) {
      wx.showToast({
        title: '已清除评分',
        icon: 'none'
      });
    }
  }
});
```

#### 评分统计显示

```xml
<view class="rating-statistics">
  <view wx:for="{{ratingStats}}" wx:key="index" class="rating-stat-item">
    <text class="rating-level">{{item.level}}</text>
    <v-rating 
      defaultValue="{{index + 1}}"
      disabled="{{true}}"
      showResult="{{false}}"
      size="medium">
    </v-rating>
    <text class="rating-count">{{item.count}}人</text>
  </view>
</view>
```

```javascript
Page({
  data: {
    ratingStats: [
      { level: '非常满意', count: 156 },
      { level: '满意', count: 89 },
      { level: '一般', count: 23 },
      { level: '不满意', count: 8 },
      { level: '非常不满意', count: 2 }
    ]
  }
});
```

## 样式变量

### 组件样式类
- `.v-rating` - 组件主容器
- `.v-rating.single` - 单行排版模式
- `.v-rating.double` - 双行排版模式
- `.v-rating.large` - 大尺寸样式
- `.v-rating.medium` - 中等尺寸样式
- `.v-rating-star-box` - 星星容器
- `.v-rating-star-box.default` - 默认状态（无评分）
- `.v-rating-star` - 单个星星项
- `.v-rating-star.selected` - 已选中的星星
- `.v-rating-star.current` - 当前评分星星
- `.v-rating-text` - 评分文字说明
- `.v-rating-result` - 评分结果显示

## 自定义样式

```css
/* 自定义星星颜色 */
.custom-rating .v-rating-star.selected v-icon {
  color: #ff6b35 !important;
}

.custom-rating .v-rating-star:not(.selected) v-icon {
  color: #d9d9d9 !important;
}

/* 自定义文字样式 */
.custom-rating .v-rating-text {
  font-size: 24rpx;
  color: #666;
  margin-top: 8rpx;
}

.custom-rating .v-rating-result {
  color: #ff6b35;
  font-weight: 600;
  font-size: 28rpx;
}

/* 紧凑型布局 */
.compact-rating .v-rating-star {
  margin-right: 8rpx;
}

.compact-rating .v-rating-text {
  display: none;
}

/* 大间距样式 */
.spacious-rating .v-rating-star {
  margin-right: 24rpx;
  padding: 8rpx;
}

/* 卡片式评分 */
.card-rating .v-rating-star {
  background-color: #f5f5f5;
  border-radius: 8rpx;
  padding: 12rpx;
  margin-right: 12rpx;
}

.card-rating .v-rating-star.selected {
  background-color: #fff2e8;
  border: 1rpx solid #ff6b35;
}

/* 渐变效果 */
.gradient-rating .v-rating-star.selected v-icon {
  background: linear-gradient(45deg, #ff6b35, #f7931e);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}
```

## 注意事项

1. **评分范围**：评分值会自动限制在 0 到 `rateList.length` 之间
2. **数组长度**：`rateList` 数组的长度决定了最大评分值
3. **清除功能**：`allowClear` 为 true 时，点击当前评分可清零
4. **禁用状态**：禁用时所有点击交互都会被阻止
5. **文字宽度**：在单行模式下，`textWidth` 可以控制文字区域宽度
6. **星星间距**：`starSpan` 需要使用 CSS 单位值，如 '16rpx'
7. **默认值**：`defaultValue` 支持动态更新，会自动同步到组件状态

## 设计指导

### 使用场景选择

#### 商品评价
- 使用标准的5星评分系统
- 显示平均评分和评价数量
- 只读模式展示，不可交互

```xml
<view class="product-rating-display">
  <v-rating 
    defaultValue="{{product.avgRating}}"
    disabled="{{true}}"
    showResult="{{false}}"
    size="medium">
  </v-rating>
  <text class="rating-score">{{product.avgRating}}</text>
  <text class="rating-count">({{product.reviewCount}})</text>
</view>
```

#### 用户评价表单
- 允许用户进行评分
- 显示评分说明文字
- 提供清除选项

```xml
<view class="user-rating-form">
  <text class="form-label">请为商品评分</text>
  <v-rating 
    defaultValue="{{userRating}}"
    allowClear="{{true}}"
    bind:change="onUserRating">
  </v-rating>
</view>
```

#### 服务质量评估
- 自定义评分描述
- 双行显示模式
- 详细的文字说明

```xml
<v-rating 
  defaultValue="{{serviceScore}}"
  row="double"
  rateList="{{['服务很差', '服务较差', '服务一般', '服务较好', '服务优秀']}}"
  bind:change="onServiceRating">
</v-rating>
```

### 尺寸选择指导
- **large**：适用于主要评分区域，如商品详情页的评分
- **medium**：适用于列表项中的评分显示，如评价列表

### 排版模式选择
- **single**：紧凑型显示，适合空间有限的场景
- **double**：完整显示，适合重要的评分表单

### 交互设计建议

#### 用户反馈
```javascript
onRatingChange(e) {
  const { rating } = e.detail;
  
  // 提供即时反馈
  if (rating > 0) {
    wx.showToast({
      title: `评分：${rating}星`,
      icon: 'none',
      duration: 1000
    });
  }
  
  this.setData({ userRating: rating });
}
```

#### 数据验证
```javascript
// 表单提交前验证
onSubmitReview() {
  if (this.data.userRating === 0) {
    wx.showModal({
      title: '提示',
      content: '请先进行评分',
      showCancel: false
    });
    return;
  }
  
  // 提交评价逻辑
  this.submitReview();
}
```

### 最佳实践

#### 数据处理
```javascript
Page({
  data: {
    rating: 0,
    ratingHistory: [] // 评分历史记录
  },
  
  onRatingChange(e) {
    const { rating } = e.detail;
    const timestamp = Date.now();
    
    // 记录评分历史
    this.data.ratingHistory.push({ rating, timestamp });
    
    this.setData({ 
      rating,
      ratingHistory: this.data.ratingHistory 
    });
  }
});
```

#### 性能优化
- 避免频繁的评分变更操作
- 合理使用防抖处理用户连续点击
- 及时清理不必要的数据绑定

#### 可访问性
- 为星星提供语义化的说明
- 确保在不同设备上的触摸目标大小适宜
- 提供键盘导航支持（如果需要）
