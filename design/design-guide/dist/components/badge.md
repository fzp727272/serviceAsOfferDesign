# Badge 徽章

## 概述

Badge 是一个简单的徽章组件，用于显示数字、状态或简短的文本信息，常用于消息提醒、状态标识等场景。

## 特性

- 🏷️ 简洁的徽章显示
- 📝 支持文本内容展示
- 🎨 内置 `primary` / `negative` 主题色
- 📱 可与 Vitamin 其他组件灵活组合

## 引入

```json
{
  "usingComponents": {
    "v-badge": "plugin://vitamin-plugins/badge"
  }
}
```

## 基础用法

### 基本徽章

```xml
<v-badge text="New"></v-badge>
```

### 数字徽章

```xml
<v-badge text="99+"></v-badge>
<v-badge text="3"></v-badge>
```

### 状态徽章

```xml
<v-badge text="Hot"></v-badge>
<v-badge text="Sale"></v-badge>
```

### 主题颜色

```xml
<v-badge text="完成" color="primary"></v-badge>
<v-badge text="警告" color="negative"></v-badge>
```

### 配合其他组件使用

最常用的 v-icon 插件已经整合了 v-badge ，可以通过配置方便使用

```xml
<!-- 配合图标使用 -->
<view class="icon-with-badge">
  <v-icon name="message"></v-icon>
  <v-badge text="5" class="position-badge"></v-badge>
</view>

<!-- 配合按钮使用 -->
<view class="button-with-badge">
  <v-button text="购物车"></v-button>
  <v-badge text="2" class="position-badge"></v-badge>
</view>
```

## API

### Properties

| 属性名 | 类型 | 默认值 | 说明 |
|--------|------|--------|------|
| text | String | `''` | 徽章显示的文本内容 |
| color | String | `'primary'` | 徽章主题色，可选值：`primary`（品牌色） / `negative`（负向提醒） |

### Events

无特定事件。

### Slots

无插槽内容。

## 样式定制

组件使用 `.v-badge` 作为基础样式类，并根据 `color` 属性追加 `.primary` 或 `.negative` 类，可以通过自定义 CSS 来调整外观：

```css
/* 基础样式自定义 */
.v-badge {
  background-color: #ff4444;
  color: white;
  font-size: 12px;
  padding: 2px 6px;
  border-radius: 10px;
  min-width: 18px;
  text-align: center;
  line-height: 1.2;
}

.v-badge.primary {
  background-color: #0062ff;
}

.v-badge.negative {
  background-color: #ff4d4f;
}

/* 数字徽章样式 */
.number-badge {
  background-color: #ff6b6b;
  border-radius: 50%;
  width: 20px;
  height: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
}

/* 状态徽章样式 */
.status-badge {
  background-color: #4ecdc4;
  border-radius: 4px;
  font-size: 10px;
  padding: 1px 4px;
}

/* 位置定位样式 */
.position-badge {
  position: absolute;
  top: -8px;
  right: -8px;
  z-index: 1;
}
```

## 使用场景

### 1. 消息提醒

```xml
<view class="message-item">
  <v-icon name="message" size="size24"></v-icon>
  <v-badge text="3" class="message-badge"></v-badge>
  <text>消息</text>
</view>
```

### 2. 购物车数量

```xml
<view class="cart-icon">
  <v-icon name="cart" size="size24"></v-icon>
  <v-badge wx:if="{{cartCount > 0}}" text="{{cartCount}}" class="cart-badge"></v-badge>
</view>
```

### 3. 状态标识

```xml
<view class="product-card">
  <image src="{{product.image}}" class="product-image"></image>
  <v-badge wx:if="{{product.isHot}}" text="热门" class="hot-badge"></v-badge>
  <v-badge wx:if="{{product.isNew}}" text="新品" class="new-badge"></v-badge>
</view>
```

### 4. 动态数字显示

```xml
<view class="notification-center">
  <v-icon name="bell" size="size24"></v-icon>
  <v-badge 
    wx:if="{{notificationCount > 0}}" 
    text="{{notificationCount > 99 ? '99+' : notificationCount}}" 
    class="notification-badge">
  </v-badge>
</view>
```

```javascript
// 页面逻辑
data: {
  notificationCount: 0
},

onLoad() {
  // 获取通知数量
  this.getNotificationCount();
},

getNotificationCount() {
  // 模拟获取通知数量
  this.setData({
    notificationCount: 15
  });
}
```

### 5. 小红点提醒

```xml
<!-- 小红点（无文字） -->
<view class="menu-item">
  <text>设置</text>
  <v-badge text=" " class="red-dot"></v-badge>
</view>
```

```css
.red-dot {
  width: 8px;
  height: 8px;
  background-color: #ff4444;
  border-radius: 50%;
  padding: 0;
  min-width: auto;
}
```

## 最佳实践

### 1. 数字处理

```javascript
// 处理大数字显示
function formatBadgeNumber(num) {
  if (num <= 0) return '';
  if (num > 99) return '99+';
  return num.toString();
}

// 使用
<v-badge text="{{formatBadgeNumber(messageCount)}}"></v-badge>
```

### 2. 响应式显示

```javascript
// 根据条件显示徽章
computed: {
  shouldShowBadge() {
    return this.data.count > 0;
  },
  badgeText() {
    const count = this.data.count;
    if (count <= 0) return '';
    if (count > 999) return '999+';
    return count.toString();
  }
}
```

### 3. 动画效果

```css
.v-badge {
  transition: all 0.3s ease;
  transform-origin: center;
}

.v-badge.animate-in {
  animation: badgeIn 0.3s ease;
}

@keyframes badgeIn {
  0% {
    transform: scale(0);
    opacity: 0;
  }
  100% {
    transform: scale(1);
    opacity: 1;
  }
}
```

## 注意事项

1. 徽章文本不宜过长，建议控制在2-3个字符内
2. 使用绝对定位时注意父容器的定位设置
3. 数字徽章建议使用统一的数字格式化规则
4. 考虑无障碍访问，为徽章提供语义化的描述
5. 在列表滚动等性能敏感场景下注意徽章的渲染优化

## 设计指导

- 徽章颜色应与品牌色系保持一致
- 重要程度不同的徽章可以使用不同的颜色
- 徽章尺寸应该与所附着的元素尺寸协调
- 避免在小屏幕上使用过小的徽章
- 保持徽章样式在整个应用中的一致性
