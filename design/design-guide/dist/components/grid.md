# Grid 网格布局

## 概述

Grid 是一个基于 CSS Grid 的网格布局组件，提供灵活的列配置和自动计算功能，能够快速构建响应式的网格布局。

## 特性

- 📐 基于 CSS Grid 的强大布局能力
- 🔢 支持数字和字符串混合的列配置
- 📏 自动转换数字为 fr 单位
- 🎯 支持固定宽度和弹性宽度混合
- 🔄 支持列排序功能
- 📱 适配小程序环境

## 引入

```json
{
  "usingComponents": {
    "v-grid": "plugin://vitamin-plugins/grid"
  }
}
```

## 基础用法

### 简单数字配置

```xml
<v-grid columns="{{[1, 1, 1]}}">
  <view>列1</view>
  <view>列2</view>
  <view>列3</view>
</v-grid>
```

### 混合配置

```xml
<v-grid columns="{{['200px', 1, '100px']}}">
  <view>固定200px</view>
  <view>弹性宽度</view>
  <view>固定100px</view>
</v-grid>
```

### 复杂对象配置

```xml
<v-grid columns="{{complexColumns}}">
  <view>项目1</view>
  <view>项目2</view>
  <view>项目3</view>
  <view>项目4</view>
</v-grid>
```

```javascript
// 页面 data
data: {
  complexColumns: [
    { span: 2, order: 1, isFixedWidth: false },      // 2fr，排序第1
    { span: '150px', order: 2, isFixedWidth: true }, // 150px，排序第2
    { span: 1, order: 3, isFixedWidth: false }       // 1fr，排序第3
  ]
}
```

### 不等比例分配

```xml
<v-grid columns="{{[2, 1, 1]}}">
  <view>占2份</view>
  <view>占1份</view>
  <view>占1份</view>
</v-grid>
```

### 固定和弹性混合

```xml
<v-grid columns="{{['auto', 1, 'minmax(100px, 200px)']}}">
  <view>自适应内容</view>
  <view>弹性宽度</view>
  <view>最小100px最大200px</view>
</v-grid>
```

## API

### Properties

| 属性名 | 类型 | 默认值 | 说明 |
|--------|------|--------|------|
| columns | Array | `[]` | 列配置数组，支持数字、字符串和对象混合 |

### 列配置说明

#### 简单配置（数字/字符串）

```javascript
// 数字会自动转换为 fr 单位
columns: [1, 2, 1] // 转换为 "1fr 2fr 1fr"

// 字符串直接使用
columns: ['200px', '1fr', 'auto'] // 使用为 "200px 1fr auto"
```

#### 对象配置

```javascript
columns: [
  {
    span: 2,              // 列宽，数字自动转fr，字符串直接使用
    order: 1,             // 排序权重
    isFixedWidth: false   // 是否固定宽度（false时数字转fr）
  }
]
```

对象配置属性：

| 属性名 | 类型 | 说明 |
|--------|------|------|
| span | Number\|String | 列宽度，数字时根据 `isFixedWidth` 决定是否转为 fr |
| order | Number | 排序权重，数字越小越靠前 |
| isFixedWidth | Boolean | 为 false 时数字 span 转换为 fr 单位 |

### Methods

| 方法名 | 说明 | 参数 |
|--------|------|------|
| upDateGridTpl() | 更新网格模板列 | 无 |

### Slots

| 名称 | 说明 |
|------|------|
| default | 网格子项内容 |

## 使用场景

### 1. 均等分布

```xml
<!-- 三等分 -->
<v-grid columns="{{[1, 1, 1]}}">
  <view class="grid-item">项目1</view>
  <view class="grid-item">项目2</view>
  <view class="grid-item">项目3</view>
</v-grid>
```

### 2. 左右布局

```xml
<!-- 左侧固定，右侧自适应 -->
<v-grid columns="{{['80px', 1]}}">
  <view class="avatar">头像</view>
  <view class="content">内容区域</view>
</v-grid>
```

### 3. 三栏布局

```xml
<!-- 左右固定，中间自适应 -->
<v-grid columns="{{['200px', 1, '150px']}}">
  <view class="sidebar">侧边栏</view>
  <view class="main">主内容</view>
  <view class="extra">附加信息</view>
</v-grid>
```

### 4. 复杂商品列表

```xml
<v-grid columns="{{['80px', 1, '100px', '80px']}}">
  <image class="product-image" src="{{imageUrl}}"></image>
  <view class="product-info">
    <view class="title">商品标题</view>
    <view class="desc">商品描述</view>
  </view>
  <view class="price">¥99.99</view>
  <view class="action">
    <button>购买</button>
  </view>
</v-grid>
```

### 5. 响应式卡片

```xml
<!-- 可以通过js动态改变columns实现响应式 -->
<v-grid columns="{{gridColumns}}">
  <view wx:for="{{items}}" wx:key="index" class="card">
    {{item.title}}
  </view>
</v-grid>
```

```javascript
// 根据屏幕宽度调整列数
onLoad() {
  const systemInfo = wx.getSystemInfoSync();
  const screenWidth = systemInfo.screenWidth;
  
  if (screenWidth < 400) {
    this.setData({ gridColumns: [1, 1] }); // 2列
  } else if (screenWidth < 600) {
    this.setData({ gridColumns: [1, 1, 1] }); // 3列
  } else {
    this.setData({ gridColumns: [1, 1, 1, 1] }); // 4列
  }
}
```

## 样式变量

组件使用以下 CSS 类名：

- `.v-grid` - 网格容器类

你可以通过自定义样式来调整网格的间距和其他属性：

```css
.v-grid {
  gap: 16rpx; /* 网格间距 */
  padding: 24rpx; /* 容器内边距 */
}

.grid-item {
  background: #f5f5f5;
  padding: 20rpx;
  border-radius: 8rpx;
}
```

## 注意事项

1. 数字配置会自动转换为 `fr` 单位，适用于弹性布局
2. 字符串配置直接使用，可以使用任何有效的 CSS 网格值
3. 对象配置提供更精细的控制，包括排序功能
4. 网格子项的数量应该与列配置匹配，避免布局异常
5. 使用 `gap` 属性控制网格间距，而不是子项的 margin
6. 在小程序中，复杂的网格布局可能影响性能，建议合理使用

## 设计指导

- 保持网格布局的规律性和一致性
- 合理使用固定宽度和弹性宽度的组合
- 考虑不同屏幕尺寸下的布局效果
- 使用语义化的类名便于维护
- 注意内容溢出的处理方式
