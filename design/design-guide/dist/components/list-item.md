# List Item 列表项

## 概述

List Item 是一个列表项组件，提供统一的列表项样式和布局，支持图标、标题、描述、操作按钮等元素。

## 特性

- 📋 标准化列表项布局
- 🎨 多种样式变体
- 🖼️ 支持图标和图片
- ▶️ 支持箭头指示器
- 📱 适配小程序环境

## 引入

```json
{
  "usingComponents": {
    "v-list-item": "plugin://vitamin-plugins/list-item"
  }
}
```

## 基础用法

### 基本列表项

```xml
<v-list-item title="列表项标题"></v-list-item>
```

### 带描述的列表项

```xml
<v-list-item 
  title="列表项标题" 
  desc="这是描述信息">
</v-list-item>
```

### 带图标的列表项

```xml
<v-list-item 
  perfixIcon="home" 
  title="首页" 
  suffixIcon="chevron-right">
</v-list-item>
```

### 带图片的列表项

```xml
<v-list-item 
  title="{{item.name}}" 
  subText="{{item.signature}}">
</v-list-item>
```

## API

### Properties

| 属性名 | 类型 | 默认值 | 说明 |
|--------|------|--------|------|
| title | String | `'List 1'` | 列表项主标题 |
| subText | String | `''` | 列表项副文本/描述信息 |
| perfixIcon | String | `''` | 前缀图标名称，为空时不显示 |
| suffixIcon | String | `'chevron-right'` | 后缀图标名称，为空时不显示，默认显示右箭头 |

### Events

| 事件名 | 说明 | 回调参数 |
|--------|------|----------|
| tap | 点击列表项时触发 | 事件对象 |

### Slots

无插槽内容。

## 完整示例

### 基础列表

```xml
<!-- 基本列表项 -->
<v-list-item title="基本列表项"></v-list-item>

<!-- 带描述的列表项 -->
<v-list-item 
  title="设置" 
  subText="配置应用偏好">
</v-list-item>

<!-- 带前缀图标的列表项 -->
<v-list-item 
  perfixIcon="user" 
  title="个人资料" 
  subText="管理个人信息">
</v-list-item>

<!-- 不显示后缀图标 -->
<v-list-item 
  title="纯文本项" 
  suffixIcon="">
</v-list-item>

<!-- 自定义后缀图标 -->
<v-list-item 
  title="收藏" 
  suffixIcon="heart-fill">
</v-list-item>
```

### 点击事件处理

```xml
<v-list-item 
  perfixIcon="settings" 
  title="系统设置" 
  subText="系统偏好设置"
  bind:tap="onSettingsClick">
</v-list-item>

<v-list-item 
  perfixIcon="help-circle" 
  title="帮助中心" 
  bind:tap="onHelpClick">
</v-list-item>
```

```javascript
Page({
  onSettingsClick() {
    wx.navigateTo({
      url: '/pages/settings/index'
    });
  },

  onHelpClick() {
    wx.navigateTo({
      url: '/pages/help/index'
    });
  }
});
```

## 样式变量

组件使用以下 CSS 类名进行样式控制：

- `.v-list-item` - 列表项基础样式类
- `.v-list-item-icon` - 前缀图标样式类
- `.v-list-item-title` - 标题文本样式类
- `.v-list-item-subtext` - 副文本样式类
- `.v-list-item-arrow` - 后缀图标样式类

## 自定义样式

```css
/* 自定义列表项间距 */
.custom-list-item {
  padding: 24rpx 32rpx;
}

/* 自定义标题样式 */
.custom-list-item .v-list-item-title {
  font-size: 32rpx;
  font-weight: 600;
}

/* 自定义副文本样式 */
.custom-list-item .v-list-item-subtext {
  color: #999;
  font-size: 24rpx;
}

/* 自定义图标颜色 */
.custom-list-item .v-list-item-icon {
  color: #1890ff;
}
```

## 注意事项

1. **图标显示**：`perfixIcon` 和 `suffixIcon` 为空字符串时不显示对应图标
2. **默认箭头**：`suffixIcon` 默认值为 `'chevron-right'`，如不需要箭头请设置为空字符串
3. **点击事件**：使用 `bind:tap` 绑定点击事件，而不是 `bind:click`
4. **数据传递**：可以通过 `data-*` 属性传递自定义数据，在事件回调中通过 `event.currentTarget.dataset` 获取
5. **图标名称**：图标名称需要与图标组件库中的图标名称保持一致
6. **文本长度**：标题和副文本过长时会自动换行或截断，建议控制文本长度

## 设计指导

### 使用场景
- **设置页面**：系统设置、用户偏好等配置项
- **导航菜单**：功能入口、页面导航等
- **列表展示**：联系人、商品、订单等信息列表
- **操作选项**：用户可选择的操作项

### 布局原则
- **信息层次**：主要信息（title）放在突出位置，辅助信息（subText）使用较小字号
- **图标使用**：前缀图标用于分类或功能标识，后缀图标用于操作提示
- **间距统一**：保持列表项之间的间距一致性
- **对齐方式**：文本内容左对齐，图标垂直居中

### 交互设计
- **点击反馈**：提供明确的点击状态反馈
- **箭头指示**：有下级页面或操作时显示箭头
- **状态区分**：不同状态（正常、禁用、选中）应有明确的视觉区分

### 内容建议
- **标题简洁**：标题应简洁明了，一般不超过一行
- **描述适度**：副文本提供必要的补充信息，避免冗余
- **图标语义**：选择具有明确语义的图标，提升用户理解
- **一致性**：同类型的列表项保持样式和交互的一致性

## 使用场景

### 1. 设置页面

```xml
<view class="setting-page">
  <view class="setting-section">
    <v-list-item 
      perfixIcon="user" 
      title="个人信息" 
      bind:tap="goToProfile">
    </v-list-item>
    <v-list-item 
      perfixIcon="bell" 
      title="消息通知" 
      bind:tap="goToNotification">
    </v-list-item>
    <v-list-item 
      perfixIcon="shield" 
      title="隐私设置" 
      bind:tap="goToPrivacy">
    </v-list-item>
  </view>
</view>
```

### 2. 联系人列表

```xml
<view class="contact-list">
  <v-list-item 
    wx:for="{{contacts}}" 
    wx:key="id"
    title="{{item.name}}" 
    subText="{{item.phone}}"
    bind:tap="selectContact"
    data-contact="{{item}}">
  </v-list-item>
</view>
```

### 3. 菜单列表

```xml
<view class="menu-list">
  <v-list-item 
    wx:for="{{menuItems}}" 
    wx:key="id"
    perfixIcon="{{item.icon}}" 
    title="{{item.title}}" 
    subText="{{item.desc}}"
    suffixIcon="{{item.hasChildren ? 'chevron-right' : ''}}"
    bind:tap="onMenuClick"
    data-menu="{{item}}">
  </v-list-item>
</view>
```

### 4. 功能入口列表

```xml
<view class="function-list">
  <v-list-item 
    perfixIcon="shopping-cart" 
    title="我的订单" 
    subText="查看订单状态"
    bind:tap="goToOrders">
  </v-list-item>
  <v-list-item 
    perfixIcon="heart" 
    title="我的收藏" 
    subText="收藏的商品"
    bind:tap="goToFavorites">
  </v-list-item>
  <v-list-item 
    perfixIcon="map-pin" 
    title="收货地址" 
    subText="管理收货地址"
    bind:tap="goToAddress">
  </v-list-item>
</view>
```
