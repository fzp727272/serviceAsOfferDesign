# TimeRangePicker 时间范围选择器

## 概述

TimeRangePicker 是一个从底部弹出的时间范围选择组件，专门用于在日历面板上选取一段特定的时间区间（开始日期和结束日期）。它能够适配不同的使用场景，支持未来时间或过去日期的可选性限制。

## 特性

- 📅 完整的日历视图，方便点选
- ⏳ 支持限制只能选「限制之前」或「限制之后」的日期
- 👆 直观的起止时间范围指示
- 📱 自动适配底部安全区域

## 引入

```json
{
  "usingComponents": {
    "v-time-range-picker": "plugin://vitamin-plugins/v-time-range-picker"
  }
}
```

## 基础用法

### 基本弹出和获取值

你需要通过 `this.selectComponent` 获取组件实例来手动调用弹窗 `open` 方法。

```xml
<v-button bind:tap="openPicker">选择时间范围</v-button>

<v-time-range-picker 
  id="picker" 
  title="选择操作日期"
  startDate="{{startDate}}"
  endDate="{{endDate}}"
  bind:confirm="onConfirm">
</v-time-range-picker>
```

```javascript
Page({
  data: {
    startDate: '',
    endDate: '',
  },
  
  openPicker() {
    const picker = this.selectComponent('#picker');
    if (picker) {
      picker.open();
    }
  },
  
  onConfirm(e) {
    const { startDate, endDate } = e.detail;
    this.setData({
      startDate,
      endDate
    });
  }
});
```

## 使用场景

### 1. 限制只能选择未来的日期

常用于预定酒店、设定未来的提醒时间等。

```xml
<v-time-range-picker 
  id="picker" 
  title="入住离店日期"
  limitMode="future"
  bind:confirm="onConfirm">
</v-time-range-picker>
```

### 2. 限制只能选择过去的日期

常用于数据报表、订单历史查询等。

```xml
<v-time-range-picker 
  id="picker" 
  title="选择查询区间"
  limitMode="past"
  bind:confirm="onConfirm">
</v-time-range-picker>
```

## API

### Properties

| 属性 | 类型 | 默认值 | 必填 | 说明 |
|------|------|--------|------|------|
| title | String | '选择操作日期' | 否 | 弹出面板的标题 |
| startDate | String | '' | 否 | 初始化选中的开始日期，格式例如 '2023-10-01' |
| endDate | String | '' | 否 | 初始化选中的结束日期，格式例如 '2023-10-01' |
| limitMode | String | 'none' | 否 | 限制可选范围模式，可选值：`'none'` (不限制)、`'past'` (仅过去的时间及今天可用)、`'future'` (仅未来的时间及今天可用) |
| allowStartEndSameDay | Boolean | false | 否 | 是否允许结束日期与开始日期为同一天；开启后，第二次点击时可以选择与开始日期相同的日期作为结束日期 |
| maxRangeDays | Number | 0 | 否 | 最大时间跨度，单位为天，包含开始日期和结束日期；`0` 表示不限制。例如传入 `7` 时，结束日期最多只能选到开始日期起第 7 天 |

### Events

| 事件名 | 说明 | 参数 |
|--------|------|------|
| confirm | 点击确认按钮触发 | `detail: { startDate: 'YYYY-MM-DD', endDate: 'YYYY-MM-DD' }` (若选择了清空，则两者均为空字符串) |
| cancel | 点击遮罩层取消时触发 | - |
| close | 面板关闭时触发，包括点确认或取消导致面板收起 | - |

### Methods

| 方法名 | 参数 | 返回值 | 说明 |
|--------|------|--------|------|
| open | - | - | 打开时间范围选择弹窗 |
| close | - | - | 关闭时间范围选择弹窗 |


## 注意事项

1. **必须通过引用打开**：由于本组件以 Popup 为基础包裹，本身并不带触发器槽位，外部需要通过 `id` 选择器调用 `.open()` 和 `.close()` 方法来控制弹窗显示隐藏。
2. **日期格式**：所有与日期相关的属性和事件返回结果均默认保持 `YYYY-MM-DD` 格式的字符串（如：2023-01-05），不足两位的月份和日期会自动补 0。
3. **按钮清空逻辑**：当用户点击面板左下角的「清空选择」时，组件只会清空当前面板内的选择状态，不会立即触发 `confirm`，也不会自动关闭弹层；需要继续点击「确定」才会将空值提交给外部。
4. **确认逻辑**：组件始终需要完成两次日期选择后才能点击「确定」。第一次点击确定开始日期，第二次点击确定结束日期。
5. **同日范围逻辑**：当 `allowStartEndSameDay` 为 `true` 时，第二次点击允许选择与开始日期相同的日期作为结束日期；当其为 `false` 时，重复点击开始日期不会作为结束日期生效。
6. **最大跨度逻辑**：当 `maxRangeDays` 大于 `0` 时，用户完成第一次选择后，组件会限制第二次选择的最晚结束日期，超出跨度上限的日期会置为不可选。