# Design Link 设计链接

## 概述

Design Link 是基于 Figma 设计系统的链接组件，提供统一的链接样式和交互体验。支持多种尺寸、变体和图标配置。

## 特性

- 🎨 基于 Figma 设计系统
- 📏 多种尺寸选择（large、medium、small）
- 🌈 多种变体样式（primary、secondary、tertiary、destructive）
- 🎯 支持前置和后置图标
- 📱 图标尺寸自动适配
- 🔗 支持下划线样式
- 💡 支持自定义内容插槽

## 引入

```json
{
  "usingComponents": {
    "v-design-link": "plugin://vitamin-plugins/design-link"
  }
}
```

## 基础用法

### 基本链接

```xml
<v-design-link text="基础链接" bind:tap="onLinkTap"></v-design-link>
```

### 不同变体

```xml
<v-design-link text="Primary Link" variant="primary" bind:tap="onLinkTap"></v-design-link>
<v-design-link text="Secondary Link" variant="secondary" bind:tap="onLinkTap"></v-design-link>
<v-design-link text="Tertiary Link" variant="tertiary" bind:tap="onLinkTap"></v-design-link>
<v-design-link text="Destructive Link" variant="destructive" bind:tap="onLinkTap"></v-design-link>
```

### 不同尺寸

```xml
<v-design-link text="Large Link" size="large" bind:tap="onLinkTap"></v-design-link>
<v-design-link text="Medium Link" size="medium" bind:tap="onLinkTap"></v-design-link>
<v-design-link text="Small Link" size="small" bind:tap="onLinkTap"></v-design-link>
```

### 带图标的链接

```xml
<!-- 前置图标 -->
<v-design-link text="前置图标" prefixIcon="home" bind:tap="onLinkTap"></v-design-link>

<!-- 后置图标 -->
<v-design-link text="后置图标" suffixIcon="chevron-right" bind:tap="onLinkTap"></v-design-link>

<!-- 前后图标 -->
<v-design-link 
  text="前后图标" 
  prefixIcon="search" 
  suffixIcon="external-link" 
  bind:tap="onLinkTap">
</v-design-link>
```

### 下划线样式

```xml
<v-design-link text="带下划线链接" underline bind:tap="onLinkTap"></v-design-link>
```

## 图标尺寸映射

不同尺寸的链接会自动使用对应尺寸的图标：

| 链接尺寸 | 图标尺寸 | 说明 |
|----------|----------|------|
| large | size14 | 大尺寸链接使用 14px 图标 |
| medium | size12 | 中等尺寸链接使用 12px 图标 |
| small | size10 | 小尺寸链接使用 10px 图标 |

```xml
<!-- 图标会自动适配对应尺寸 -->
<v-design-link size="large" prefixIcon="star" text="大图标链接"></v-design-link>
<v-design-link size="medium" prefixIcon="star" text="中图标链接"></v-design-link>
<v-design-link size="small" prefixIcon="star" text="小图标链接"></v-design-link>
```

## 使用场景

### 1. 导航链接

```xml
<view class="nav-section">
  <v-design-link 
    text="首页" 
    prefixIcon="home" 
    variant="primary" 
    bind:tap="goHome">
  </v-design-link>
  <v-design-link 
    text="个人中心" 
    prefixIcon="user" 
    variant="secondary" 
    bind:tap="goProfile">
  </v-design-link>
</view>
```

### 2. 操作链接

```xml
<view class="action-links">
  <v-design-link 
    text="查看详情" 
    suffixIcon="chevron-right" 
    size="small" 
    bind:tap="viewDetails">
  </v-design-link>
  <v-design-link 
    text="编辑" 
    prefixIcon="edit" 
    size="small" 
    variant="secondary" 
    bind:tap="edit">
  </v-design-link>
  <v-design-link 
    text="删除" 
    prefixIcon="delete" 
    size="small" 
    variant="destructive" 
    bind:tap="delete">
  </v-design-link>
</view>
```

### 3. 外部链接

```xml
<view class="external-links">
  <v-design-link 
    text="访问官网" 
    suffixIcon="external-link" 
    underline 
    bind:tap="openWebsite">
  </v-design-link>
  <v-design-link 
    text="查看文档" 
    suffixIcon="external-link" 
    variant="secondary" 
    underline 
    bind:tap="openDocs">
  </v-design-link>
</view>
```

### 4. 自定义内容

```xml
<v-design-link variant="primary" prefixIcon="star" bind:tap="onCustomTap">
  <text style="font-weight: bold; color: #ff5722;">自定义样式文本</text>
</v-design-link>
```

## API

### Properties

| 属性名 | 类型 | 默认值 | 说明 |
|--------|------|--------|------|
| text | String | `''` | 链接文本内容 |
| size | String | `'medium'` | 链接尺寸，可选值：`large`、`medium`、`small` |
| variant | String | `'primary'` | 链接变体，可选值：`primary`、`secondary`、`tertiary`、`destructive` |
| underline | Boolean | `false` | 是否显示下划线 |
| prefixIcon | String | `''` | 前置图标名称 |
| suffixIcon | String | `''` | 后置图标名称 |
| customClass | String | `''` | 自定义样式类名 |

### Events

| 事件名 | 说明 | 回调参数 |
|--------|------|----------|
| tap | 点击链接时触发 | `event` |

### Slots

| 插槽名 | 说明 |
|--------|------|
| default | 自定义链接内容，当不传入 text 时生效 |

## 样式变量

组件使用以下 CSS 类名：

- `.v-design-link` - 基础样式类
- `.v-design-link--large` - 大尺寸样式
- `.v-design-link--medium` - 中等尺寸样式
- `.v-design-link--small` - 小尺寸样式
- `.v-design-link--primary` - 主要变体样式
- `.v-design-link--secondary` - 次要变体样式
- `.v-design-link--tertiary` - 第三级变体样式
- `.v-design-link--destructive` - 破坏性操作样式
- `.v-design-link--underline` - 下划线样式
- `.v-design-link__icon` - 图标样式
- `.v-design-link__icon--prefix` - 前置图标样式
- `.v-design-link__icon--suffix` - 后置图标样式
- `.v-design-link__text` - 文本内容样式

## 设计指导

### 变体选择

- **Primary**：用于主要的链接和重要操作
- **Secondary**：用于次要的链接和辅助操作
- **Tertiary**：用于不重要的链接和说明性链接
- **Destructive**：用于删除、取消等破坏性操作

### 尺寸选择

- **Large**：用于重要的导航链接和主要操作
- **Medium**：用于常规的链接和操作（默认推荐）
- **Small**：用于辅助信息和次要操作

### 图标使用

- **前置图标**：用于表示链接的类型或目标
- **后置图标**：用于表示链接的方向或操作结果
- **常用图标**：
  - 导航：`home`、`user`、`settings`
  - 操作：`edit`、`delete`、`search`
  - 方向：`chevron-right`、`arrow-right`、`external-link`

### 最佳实践

1. **保持一致性**：在同一场景下使用相同的变体和尺寸
2. **合理使用图标**：图标应该能帮助用户理解链接的功能
3. **下划线使用**：外部链接建议使用下划线以区分内部链接
4. **颜色对比**：确保链接文字与背景有足够的对比度
5. **点击区域**：确保链接有足够大的点击区域

## 注意事项

1. **事件处理**：组件只负责样式展示，具体的跳转逻辑需要在 `tap` 事件中处理
2. **图标兼容性**：确保使用的图标名称在图标库中存在
3. **文本长度**：过长的文本可能会影响布局，建议控制文本长度
4. **无障碍访问**：为链接提供有意义的文本描述

## 兼容性

- 支持微信小程序基础库 1.0.0+
- 支持企业微信小程序
- 支持其他主流小程序平台
