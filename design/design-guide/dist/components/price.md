# Price 价格

## 概述

Price 是一个灵活的价格显示组件，支持多种尺寸、颜色和层级样式。主要用于商品价格展示，支持货币符号、小数位控制、负数显示等功能。

## 特性

- 📐 支持多种尺寸（extralhuge、extralLarge、large、medium、small）
- 🎨 支持多种颜色主题（primary、default、gray、white、opacity）
- 🪜 支持三种层级样式（first、secondary、tertiary）
- 💰 支持自定义货币符号（unit）
- 🔢 支持小数位控制（fixed：0 / 1 / 2）
- ➖ 支持负数显示（自动前置 - 号）
- ⚙️ 自动格式化价格（拆分整数 / 小数部分，按 fixed 去除末尾 0）

## 引入

### 单价格组件

```json
{
  "usingComponents": {
    "v-price": "plugin://vitamin-plugins/price"
  }
}
```

### 价格组合组件

```json
{
  "usingComponents": {
    "v-price-group": "plugin://vitamin-plugins/price-group"
  }
}
```

## 基础用法

### 默认价格

```xml
<v-price price="{{299.9}}"></v-price>
```

### 不同尺寸

```xml
<v-price size="extralhuge" price="{{1999.99}}"></v-price>
<v-price size="extralLarge" price="{{999.99}}"></v-price>
<v-price size="large" price="{{599.99}}"></v-price>
<v-price size="medium" price="{{299.99}}"></v-price>
<v-price size="small" price="{{99.99}}"></v-price>
```

> 提示：`extralhuge` 为展示型超大号，使用了更强的字重（DisplayBold），适合首页焦点价格；`extralLarge` 为常规大号。

### 不同层级

```xml
<v-price level="first" price="{{299.99}}"></v-price>
<v-price level="secondary" price="{{199.99}}"></v-price>
<v-price level="tertiary" price="{{99.99}}"></v-price>
```

### 不同颜色

```xml
<v-price color="primary" price="{{299.99}}"></v-price>
<v-price color="default" price="{{199.99}}"></v-price>
<v-price color="gray" price="{{99.99}}"></v-price>
<v-price color="white" price="{{59.99}}"></v-price>
<v-price color="opacity" price="{{29.99}}"></v-price>
```

### 自定义货币符号

```xml
<v-price unit="$" price="{{99.99}}"></v-price>
<v-price unit="€" price="{{79.99}}"></v-price>
<v-price unit="￥" price="{{299.99}}"></v-price>
```

### 小数位控制

```xml
<!-- 保留2位小数 -->
<v-price fixed="{{2}}" price="{{99.99}}"></v-price>

<!-- 保留1位小数 -->
<v-price fixed="{{1}}" price="{{99.90}}"></v-price>

<!-- 不保留小数 -->
<v-price fixed="{{0}}" price="{{99.00}}"></v-price>
```

### 负数显示

```xml
<v-price price="{{-99.99}}"></v-price>
```

### 格式化规则说明

`v-price` 内部会：

1. 根据 `price < 0` 生成 `negative` 变量并显示 `-` 前缀；
2. 使用 `toFixed(2)` 先得到两位小数，再根据 `fixed` 进行尾零裁剪：
  - `fixed=0`：去掉末尾 2 位 0（最多两次 replace）
  - `fixed=1`：保留 1 位，若末尾为 0 再去掉
  - `fixed=2`：保留两位
3. 将整数与小数拆分存入 `int` / `float`，分别渲染，便于样式控制；
4. `first` 层级下整数部分使用更大的字号；`tertiary` 层级添加删除线。

这意味着即使业务传入的原始数值位数不一致，组件也能统一视觉呈现；当不需要小数时通过 `fixed="0"` 可清除无意义的 `.00`。

## 价格组合用法

### 基础价格组合

```xml
<v-price-group 
  discountedPrice="{{199.99}}" 
  originalPrice="{{299.99}}" 
  discount="{{67}}">
  <text slot="suffix">起</text>
</v-price-group>
```

### 不同方向

```xml
<!-- 水平排列 -->
<v-price-group 
  direction="horizontal" 
  discountedPrice="{{199.99}}" 
  originalPrice="{{299.99}}" 
  discount="{{67}}">
</v-price-group>

<!-- 垂直排列 -->
<v-price-group 
  direction="vertical" 
  discountedPrice="{{199.99}}" 
  originalPrice="{{299.99}}" 
  discount="{{67}}">
</v-price-group>

<!-- 垂直反向排列 -->
<v-price-group 
  direction="vertical-reverse" 
  discountedPrice="{{199.99}}" 
  originalPrice="{{299.99}}" 
  discount="{{67}}">
</v-price-group>
```

### 不同主题

```xml
<!-- 深色主题 -->
<v-price-group 
  theme="dark" 
  discountedPrice="{{199.99}}" 
  originalPrice="{{299.99}}" 
  discount="{{67}}">
</v-price-group>

<!-- 浅色主题 -->
<v-price-group 
  theme="light" 
  discountedPrice="{{199.99}}" 
  originalPrice="{{299.99}}" 
  discount="{{67}}">
</v-price-group>
```

### 不同尺寸

```xml
<v-price-group 
  size="l" 
  discountedPrice="{{199.99}}" 
  originalPrice="{{299.99}}" 
  discount="{{67}}">
</v-price-group>

<v-price-group 
  size="m" 
  discountedPrice="{{199.99}}" 
  originalPrice="{{299.99}}" 
  discount="{{67}}">
</v-price-group>

<v-price-group 
  size="s" 
  discountedPrice="{{199.99}}" 
  originalPrice="{{299.99}}" 
  discount="{{67}}">
</v-price-group>

```

## API

### v-price Properties

| 属性名 | 类型 | 默认值 | 说明 |
|--------|------|--------|------|
| size | String | `'extralLarge'` | 价格尺寸，可选值：`extralhuge`、`extralLarge`、`large`、`medium`、`small` |
| level | String | `'first'` | 价格层级，可选值：`first`、`secondary`、`tertiary` |
| color | String | `'default'` | 价格颜色，可选值：`primary`、`default`、`gray`、`white`、`opacity` |
| unit | String | `'¥'` | 货币符号 |
| price | Number | `299.9` | 价格数值 |
| fixed | Number | `2` | 小数位数，可选值：`0`、`1`、`2` |

### v-price-group Properties

| 属性名 | 类型 | 默认值 | 说明 |
|--------|------|--------|------|
| direction | String | `'horizontal'` | 排列方向，可选值：`horizontal`、`vertical`、`vertical-reverse` |
| size | String | `'l'` | 整体尺寸，可选值：`l`、`m`、`s` |
| theme | String | `'dark'` | 主题色调，可选值：`dark`、`light` |
| unit | String | `'¥'` | 货币符号 |
| discountedPrice | Number | `0` | 折扣价格 |
| originalPrice | Number | `0` | 原价 |
| discount | Number | `0` | 折扣（整数，如67表示6.7折） |
| fixed | Number | `1` | 小数位数，可选值：`0`、`1`、`2` |

### v-price-group Slots

| 名称 | 说明 |
|------|------|
| suffix | 正常价后缀内容，例如传入 `起` |

## 样式变量

### v-price 样式类

- `.v-price` - 基础样式类
- `.extralLarge`、`.large`、`.medium`、`.small` - 尺寸类
- `.first`、`.secondary`、`.tertiary` - 层级类
- `.primary`、`.default`、`.gray`、`.white`、`.opacity` - 颜色类

### v-price-group 样式类

- `.v-price-group` - 基础样式类
- `.horizontal`、`.vertical`、`.vertical-reverse` - 方向类
- `.l`、`.m`、`.s` - 尺寸类

## 结构说明

### v-price 组件结构

```
v-price
├── v-price-unit (货币符号和负号)
├── v-price-int (整数部分)
└── v-price-float (小数部分)
```

### v-price-group 组件结构

```
v-price-group
├── v-price (折扣价格)
└── v-price-original (原价区域)
    ├── v-price (原价)
    └── v-sticker (折扣标签)
```

## 使用场景

### 1. 商品列表

```xml
<view class="product-list">
  <view wx:for="{{products}}" wx:key="id" class="product-item">
    <image src="{{item.image}}" class="product-image"></image>
    <view class="product-info">
      <text class="product-title">{{item.title}}</text>
      <view class="product-price">
        <v-price-group 
          discountedPrice="{{item.currentPrice}}" 
          originalPrice="{{item.originalPrice}}" 
          discount="{{item.discount}}"
          size="m">
        </v-price-group>
      </view>
    </view>
  </view>
</view>
```

### 2. 购物车

```xml
<view class="cart-item">
  <view class="item-info">...</view>
  <view class="item-price">
    <v-price price="{{item.price}}" size="medium"></v-price>
    <text class="quantity">×{{item.quantity}}</text>
  </view>
</view>

<view class="cart-total">
  <text>总计：</text>
  <v-price price="{{totalPrice}}" size="large" color="primary" class="total-price"></v-price>
</view>
```

### 3. 订单详情

```xml
<view class="order-detail">
  <view class="order-items">
    <view wx:for="{{order.items}}" wx:key="id" class="order-item">
      <text class="item-name">{{item.name}}</text>
      <view class="item-price-info">
        <v-price price="{{item.price}}" size="medium"></v-price>
        <text class="multiply">×</text>
        <text class="quantity">{{item.quantity}}</text>
      </view>
    </view>
  </view>
  
  <view class="order-summary">
    <view class="summary-item">
      <text>商品金额：</text>
      <v-price price="{{order.subtotal}}" size="medium"></v-price>
    </view>
    <view class="summary-item">
      <text>运费：</text>
      <v-price price="{{order.shipping}}" size="medium"></v-price>
    </view>
    <view class="summary-item total">
      <text>实付金额：</text>
      <v-price price="{{order.total}}" size="large" color="primary" class="highlight"></v-price>
    </view>
  </view>
</view>
```

## 注意事项

1. 价格会自动格式化，支持负数显示
2. 小数位控制通过 `fixed` 属性实现，支持动态去零
3. 价格组合中的尺寸映射关系：
   - 大尺寸(l)：折扣价 extralLarge，原价 large
   - 中尺寸(m)：折扣价 medium，原价 medium
   - 小尺寸(s)：折扣价 small，原价 small
4. 主题色调映射关系：
   - 深色主题：折扣价 default，原价 gray
   - 浅色主题：折扣价 white，原价 opacity
5. 折扣计算自动进行，传入的 `discount` 值除以10得到实际折扣

## 设计指导

- 在商品列表中使用价格组合可以更好地展示优惠信息
- 根据页面背景选择合适的主题色调
- 重要价格信息使用较大尺寸和first层级
- 辅助价格信息使用较小尺寸和secondary/tertiary层级
- 合理使用小数位控制，避免不必要的小数位显示

## 常见问题

**Q: 如何自定义价格的字体样式？**
A: 通过 CSS 覆盖相应的样式类来自定义字体样式。

**Q: 价格组合中的折扣标签可以自定义吗？**
A: 折扣标签使用 v-sticker 组件实现，可以通过修改 discount 属性来控制显示内容。

**Q: 支持更多的货币符号吗？**
A: 支持，通过 `unit` 属性可以设置任意货币符号。

**Q: 如何处理超大数字的价格？**
A: 组件会自动格式化数字，但建议在业务层面处理超大数字的展示格式。
