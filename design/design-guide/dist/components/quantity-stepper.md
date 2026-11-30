# Quantity Stepper 数量步进器

## 概述

Quantity Stepper 是一个数量控制组件，用于增减数值，常用于商品数量选择、参数调整等场景。

## 特性

- ➕➖ 增减按钮控制
- 🔢 数值输入支持
- 📏 最大最小值限制
- 🎨 可自定义样式
- 🚫 禁用状态支持
- 📱 适配小程序环境

## 引入

```json
{
  "usingComponents": {
    "v-quantity-stepper": "plugin://vitamin-plugins/quantity-stepper"
  }
}
```

## 基础用法

### 基本用法

```xml
<v-quantity-stepper 
  value="{{quantity}}" 
  bind:change="onQuantityChange">
</v-quantity-stepper>
```

### 设置范围

```xml
<v-quantity-stepper 
  value="{{quantity}}" 
  min="{{1}}" 
  max="{{99}}"
  bind:change="onQuantityChange">
</v-quantity-stepper>
```

### 禁用状态

```xml
<v-quantity-stepper 
  value="{{quantity}}" 
  disabled="{{true}}">
</v-quantity-stepper>
```

## 使用场景

### 1. 商品详情页

```xml
<view class="product-actions">
  <view class="quantity-section">
    <text class="quantity-label">数量</text>
    <v-quantity-stepper 
      value="{{selectedQuantity}}" 
      min="{{1}}" 
      max="{{product.stock}}"
      bind:change="onQuantityChange">
    </v-quantity-stepper>
    <text class="stock-info">库存{{product.stock}}件</text>
  </view>
</view>
```

### 2. 购物车

```xml
<view class="cart-list">
  <view wx:for="{{cartItems}}" wx:key="id" class="cart-item">
    <image src="{{item.image}}" class="item-image"></image>
    <view class="item-info">
      <text class="item-title">{{item.title}}</text>
      <view class="item-actions">
        <v-quantity-stepper 
          value="{{item.quantity}}" 
          min="{{1}}"
          bind:change="onCartQuantityChange"
          data-id="{{item.id}}">
        </v-quantity-stepper>
      </view>
    </view>
  </view>
</view>
```

## API

### Properties

| 属性 | 类型 | 默认值 | 必填 | 说明 |
|------|------|--------|------|------|
| name | String | '' | 否 | 组件名称，在change事件中返回 |
| max | Number | null | 否 | 最大值，支持数值或可转成数值的字符串，如 `max="99"` |
| min | Number | 1 | 否 | 最小值，支持数值或可转成数值的字符串，如 `min="1"` |
| defaultValue | Number | 1 | 否 | 默认值，支持动态更新 |
| size | String | 'large' | 否 | 尺寸大小，可选值：'large'、'middle'、'small' |
| disabled | Boolean | false | 否 | 是否禁用 |
| canInput | Boolean | true | 否 | 是否允许输入框手动输入 |

### Events

| 事件名 | 说明 | 参数 |
|--------|------|------|
| change | 数值改变时触发 | event.detail = { value: Number, name: String } |
| limit | 点击 `+` / `-` 触达 `max` / `min` 限制时触发 | event.detail = { value: Number, name: String, limit: Number \| null, type: 'max' \| 'min', action: 'add' \| 'subtract' } |

### 使用示例

#### 完整功能演示

```xml
<v-quantity-stepper 
  name="productQuantity"
  defaultValue="{{quantity}}" 
  min="{{1}}" 
  max="{{product.stock}}"
  size="large"
  disabled="{{!product.available}}"
  canInput="{{true}}"
  bind:change="onQuantityChange"
  bind:limit="onQuantityLimit">
</v-quantity-stepper>
```

```javascript
Page({
  data: {
    quantity: 1,
    product: {
      stock: 50,
      available: true
    }
  },
  
  onQuantityChange(e) {
    const { value, name } = e.detail;
    console.log(`${name} changed to:`, value);
    this.setData({
      quantity: value
    });
  },

  onQuantityLimit(e) {
    const { type, action, limit, value } = e.detail;
    console.log('quantity limit reached:', { type, action, limit, value });
  }
});
```

#### 不同尺寸

```xml
<!-- 大尺寸 -->
<v-quantity-stepper 
  defaultValue="{{quantity1}}" 
  size="large"
  bind:change="onChange1">
</v-quantity-stepper>

<!-- 中等尺寸 -->
<v-quantity-stepper 
  defaultValue="{{quantity2}}" 
  size="middle"
  bind:change="onChange2">
</v-quantity-stepper>

<!-- 小尺寸 -->
<v-quantity-stepper 
  defaultValue="{{quantity3}}" 
  size="small"
  bind:change="onChange3">
</v-quantity-stepper>
```

#### 禁用输入框

```xml
<!-- 只能通过按钮操作 -->
<v-quantity-stepper 
  defaultValue="{{quantity}}" 
  canInput="{{false}}"
  bind:change="onQuantityChange">
</v-quantity-stepper>
```

#### 动态范围设置

```xml
<v-quantity-stepper 
  defaultValue="{{selectedQuantity}}" 
  min="{{minQuantity}}" 
  max="{{maxQuantity}}"
  bind:change="onQuantityChange">
</v-quantity-stepper>
```

```javascript
Page({
  data: {
    selectedQuantity: 1,
    minQuantity: 1,
    maxQuantity: 10
  },
  
  // 根据用户等级动态调整最大购买数量
  onUserLevelChange(level) {
    const maxMap = {
      'normal': 5,
      'vip': 10,
      'premium': 20
    };
    this.setData({
      maxQuantity: maxMap[level] || 5
    });
  }
});
```

## 样式变量

### 组件样式类
- `.v-quantity-stepper` - 组件主容器
- `.v-quantity-stepper.large` - 大尺寸样式
- `.v-quantity-stepper.middle` - 中等尺寸样式
- `.v-quantity-stepper.small` - 小尺寸样式
- `.v-quantity-stepper.disabled` - 禁用状态样式
- `.v-quantity-stepper-button` - 加减按钮
- `.v-quantity-stepper-button.disabled` - 按钮禁用状态
- `.v-quantity-stepper-input` - 输入框

## 自定义样式

```css
/* 自定义颜色主题 */
.custom-stepper .v-quantity-stepper {
  border: 1rpx solid #1890ff;
  border-radius: 8rpx;
}

.custom-stepper .v-quantity-stepper-button {
  background-color: #f0f9ff;
  color: #1890ff;
}

.custom-stepper .v-quantity-stepper-button:active {
  background-color: #e6f7ff;
}

.custom-stepper .v-quantity-stepper-input {
  color: #1890ff;
  font-weight: 600;
}

/* 圆形按钮样式 */
.round-stepper .v-quantity-stepper-button {
  border-radius: 50%;
  width: 60rpx;
  height: 60rpx;
}

/* 大间距样式 */
.spacious-stepper .v-quantity-stepper {
  padding: 8rpx 16rpx;
}

.spacious-stepper .v-quantity-stepper-input {
  min-width: 120rpx;
  padding: 0 24rpx;
}
```

## 注意事项

1. **数值范围**：确保 `min` 值不大于 `max` 值，且 `defaultValue` 在范围内
2. **事件处理**：`change` 事件只在数值实际发生变化时触发
3. **输入验证**：组件会自动验证输入的数值，超出范围会自动调整
4. **禁用状态**：禁用时所有交互操作都会被阻止
5. **尺寸适配**：不同尺寸主要影响图标大小和整体布局
6. **输入控制**：`canInput` 为 false 时，数值显示为纯文本，不可编辑
7. **动态更新**：通过修改 `defaultValue` 可以动态更新组件的值

## 设计指导

### 使用场景选择
- **商品购买**：设置合理的库存上限，最小值通常为1
- **参数调整**：根据参数性质设置合适的步长和范围
- **配置设定**：对于重要配置，建议禁用手动输入确保数据准确性

### 尺寸选择
- **large**：适用于主要操作区域，如商品详情页
- **middle**：适用于列表项中的数量控制
- **small**：适用于紧凑型界面或次要功能

### 交互设计
- 提供清晰的视觉反馈表示数值变化
- 在达到边界值时给予适当的视觉提示
- 考虑添加haptic feedback增强用户体验

### 最佳实践

#### 数据绑定
```javascript
// 推荐：使用观察者模式处理数值变化
Page({
  data: {
    quantity: 1
  },
  
  onQuantityChange(e) {
    const { value } = e.detail;
    this.setData({ quantity: value });
    
    // 触发相关计算
    this.calculateTotal();
  },
  
  calculateTotal() {
    // 计算总价等逻辑
  }
});
```

#### 性能优化
- 避免在高频变化时进行复杂计算
- 合理使用防抖处理连续操作
- 及时清理不必要的事件监听器
