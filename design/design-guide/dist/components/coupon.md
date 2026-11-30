# Coupon 优惠券

## 概述

Coupon 是一个优惠券组件，用于展示优惠券信息，包括面额、使用条件、有效期等，支持不同状态和样式。

## 特性

- 🎫 优惠券卡片样式
- 💰 支持面额和条件显示
- 📅 支持有效期显示
- 🎨 多种状态样式
- 📱 适配小程序环境

## 引入

```json
{
  "usingComponents": {
    "v-coupon": "plugin://vitamin-plugins/coupon"
  }
}
```

## 基础用法

### 基本优惠券

```xml
<v-coupon 
  amount="{{50}}"
  condition="满199可用"
  expireDate="2024-12-31"
  status="available">
</v-coupon>
```

### 不同状态

```xml
<!-- 可用状态 -->
<v-coupon status="available" amount="{{20}}" condition="满100可用"></v-coupon>

<!-- 已使用 -->
<v-coupon status="used" amount="{{20}}" condition="满100可用"></v-coupon>

<!-- 已过期 -->
<v-coupon status="expired" amount="{{20}}" condition="满100可用"></v-coupon>
```

## 使用场景

### 1. 优惠券列表

```xml
<view class="coupon-list">
  <v-coupon 
    wx:for="{{coupons}}" 
    wx:key="id"
    amount="{{item.amount}}"
    condition="{{item.condition}}"
    expireDate="{{item.expireDate}}"
    status="{{item.status}}"
    bind:click="onCouponClick">
  </v-coupon>
</view>
```

### 2. 结算页面

```xml
<view class="checkout-coupon">
  <text class="section-title">选择优惠券</text>
  <v-coupon 
    wx:if="{{selectedCoupon}}"
    amount="{{selectedCoupon.amount}}"
    condition="{{selectedCoupon.condition}}"
    selected="{{true}}">
  </v-coupon>
  <view wx:else="" class="no-coupon" bind:tap="selectCoupon">
    <text>选择优惠券</text>
    <v-icon name="arrow-right"></v-icon>
  </view>
</view>
```

## API

### Properties

| 属性名 | 类型 | 默认值 | 说明 |
|--------|------|--------|------|
| disabled | Boolean | `false` | 是否禁用优惠券 |
| tag | String | `''` | 优惠券标签文本 |
| corner | String | `''` | 角标类型，可选值：`claimed`（已领取）、`expired`（已过期）、`tobeEffective`（待生效）、`used`（已使用）、`tobeCollected`（待领取）、`lapsed`（已失效） |
| customCornerImg | String | `''` | 自定义角标图片URL，优先级高于corner |
| couponValue | Number/String | `0` | 优惠券面额或文本 |
| couponValueUnit | String | `'¥'` | 优惠券面额单位 |
| usage | String | `''` | 使用条件说明文本 |
| title | String | `''` | 优惠券标题 |
| subTitle | String | `''` | 优惠券副标题 |
| subTitleIcon | String | `''` | 副标题图标名称 |
| description | String | `''` | 优惠券描述信息 |
| actionText | String | `''` | 操作按钮文本 |
| actionType | String | `'primary'` | 操作按钮类型，可选值：`primary`、`secondary` |
| actionIcon | String | `''` | 操作按钮图标名称 |
| actionDisabled | Boolean | `false` | 是否禁用操作按钮 |
| priceInfo | String | `''` | 价格信息文本 |
| detailInfo | String | `''` | 详细信息文本 |
| customerData | Object | `{}` | 自定义数据，在事件回调中返回 |

### Events

| 事件名 | 说明 | 回调参数 |
|--------|------|----------|
| couponTap | 点击优惠券时触发 | `customerData` |
| actionTap | 点击操作按钮时触发 | `customerData` |

## 完整示例

### 不同状态的优惠券

```xml
<!-- 待领取状态 -->
<v-coupon
  tag="品类券"
  corner="tobeCollected"
  couponValue="{{50}}"
  usage="满199元可用"
  title="全场通用优惠券"
  subTitle="微信支付抵扣"
  subTitleIcon="wepay-fill"
  description="2024.12.10 - 2024.12.30"
  actionText="立即领取"
  actionType="primary"
  customerData="{{couponData}}"
  bind:actionTap="onReceiveCoupon">
</v-coupon>

<!-- 已领取状态 -->
<v-coupon
  tag="全场券"
  corner="claimed"
  couponValue="{{30}}"
  usage="满100元可用"
  title="新用户专享券"
  description="2024.12.10 - 2024.12.30"
  actionText="去使用"
  actionType="secondary"
  customerData="{{couponData}}"
  bind:actionTap="onUseCoupon">
</v-coupon>

<!-- 已使用状态 -->
<v-coupon
  corner="used"
  couponValue="{{20}}"
  usage="满80元可用"
  title="限时优惠券"
  description="已于2024.12.15使用"
  disabled="{{true}}">
</v-coupon>

<!-- 已过期状态 -->
<v-coupon
  corner="expired"
  couponValue="{{100}}"
  usage="满300元可用"
  title="双11专属券"
  description="2024.11.01 - 2024.11.11"
  disabled="{{true}}">
</v-coupon>

<!-- 免邮券 -->
<v-coupon
  tag="免邮券"
  corner="tobeCollected"
  couponValue="免邮"
  couponValueUnit=""
  usage="无门槛"
  title="全国包邮券"
  actionText="50燃值"
  actionIcon="fire-fill"
  customerData="{{couponData}}"
  bind:actionTap="onExchangeCoupon">
</v-coupon>
```

```javascript
Page({
  data: {
    couponData: {
      id: 'coupon_001',
      type: 'discount',
      value: 50
    }
  },

  onReceiveCoupon(event) {
    const couponData = event.detail;
    console.log('领取优惠券:', couponData);
    // 处理领取逻辑
  },

  onUseCoupon(event) {
    const couponData = event.detail;
    console.log('使用优惠券:', couponData);
    // 跳转到使用页面
  },

  onExchangeCoupon(event) {
    const couponData = event.detail;
    console.log('兑换优惠券:', couponData);
    // 处理兑换逻辑
  }
});
```

## 样式变量

组件使用以下 CSS 类名进行样式控制：

- `.v-coupon` - 优惠券基础样式类
- `.v-coupon.disabled` - 禁用状态样式类
- `.v-coupon-bg` - 背景样式类
- `.v-coupon-tag` - 标签样式类
- `.v-coupon-corner` - 角标样式类
- `.v-coupon-price` - 价格样式类
- `.v-coupon-action-primary` - 主要操作按钮样式类
- `.v-coupon-action-secondary` - 次要操作按钮样式类

## 注意事项

1. `couponValue` 属性支持数字和字符串类型，可以显示"免邮"等文本
2. `customCornerImg` 优先级高于 `corner` 属性，可用于自定义角标图片
3. 当设置 `disabled` 为 `true` 时，整个优惠券会呈现禁用状态
4. `actionDisabled` 仅影响操作按钮的禁用状态，不影响整体优惠券
5. `customerData` 会在事件回调中原样返回，用于传递自定义数据
6. 角标图片会自动从CDN加载，确保网络畅通
7. 操作按钮使用 `catchtap` 事件，会阻止事件冒泡到优惠券本身

## 设计指导

### 状态设计
- **待领取**：使用醒目的操作按钮，鼓励用户领取
- **已领取**：提供"去使用"按钮，引导用户到使用场景
- **已使用/已过期**：设置为禁用状态，避免用户误操作

### 信息层次
- **主要信息**：优惠券面额和使用条件放在显眼位置
- **次要信息**：标题、副标题提供额外说明
- **辅助信息**：有效期等详细信息放在描述区域

### 交互设计
- 点击优惠券主体区域触发查看详情
- 点击操作按钮触发对应动作（领取、使用等）
- 使用合适的角标提示优惠券状态

### 使用建议
- 合理设置 `tag` 标签，帮助用户快速识别优惠券类型
- 为不同操作设置清晰的按钮文本和图标
- 在列表中使用时，保持优惠券信息的一致性和可读性
