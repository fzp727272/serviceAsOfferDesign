# Tag 标签

## 概述

Tag 是一个标签组件，用于标记和分类，支持多种样式、尺寸和状态，常用于内容标记、状态显示等场景。

## 特性

- 🏷️ 多种标签样式
- 📏 多种尺寸选择
- ✅ 支持选中状态
- 🚫 支持禁用状态
- 🎨 可自定义颜色
- 📱 适配小程序环境

## 引入

```json
{
  "usingComponents": {
    "v-tag": "plugin://vitamin-plugins/tag"
  }
}
```

## 基础用法

### 基本标签

```xml
<v-tag>默认标签</v-tag>
```

### 不同尺寸

```xml
<v-tag size="l">大标签</v-tag>
<v-tag size="m">中标签</v-tag>
<v-tag size="s">小标签</v-tag>
```

### 不同类型

```xml
<v-tag type="primary">主要</v-tag>
<v-tag type="success">成功</v-tag>
<v-tag type="warning">警告</v-tag>
<v-tag type="error">错误</v-tag>
```

### 可选择标签

```xml
<v-tag selectable selected="{{tag1Selected}}" bind:change="onTagChange">可选择标签</v-tag>
```

### 禁用状态

```xml
<v-tag disabled>禁用标签</v-tag>
```

## API

### Properties

| 属性名 | 类型 | 默认值 | 说明 |
|--------|------|--------|------|
| type | String | `'default'` | 标签类型 |
| size | String | `'m'` | 标签尺寸 |
| selected | Boolean | `false` | 是否选中 |
| disabled | Boolean | `false` | 是否禁用 |
| selectable | Boolean | `false` | 是否可选择 |

### Events

| 事件名 | 说明 | 回调参数 |
|--------|------|----------|
| change | 选中状态改变时触发 | `{selected: boolean}` |
| click | 点击标签时触发 | 无 |

## 使用场景

### 1. 商品标签

```xml
<view class="product-tags">
  <v-tag type="hot" size="s">热销</v-tag>
  <v-tag type="new" size="s">新品</v-tag>
  <v-tag type="discount" size="s">优惠</v-tag>
</view>
```

### 2. 筛选标签

```xml
<view class="filter-tags">
  <v-tag 
    wx:for="{{filterOptions}}" 
    wx:key="id"
    selectable
    selected="{{item.selected}}"
    bind:change="onFilterChange"
    data-id="{{item.id}}">
    {{item.name}}
  </v-tag>
</view>
```

### 3. 状态标签

```xml
<view class="order-status">
  <v-tag type="{{getStatusType(order.status)}}">{{getStatusText(order.status)}}</v-tag>
</view>
```
