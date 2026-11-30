# Icon 图标

## 概述

Icon 是一个图标组件，提供了丰富的图标库和灵活的尺寸控制，支持徽章显示，是构建界面的基础组件。

## 特性

- 🎨 丰富的图标库
- 📏 多种尺寸规格（size16、size20、size24等）
- 🏷️ 支持徽章显示
- 🎯 支持自定义原始尺寸
- 📱 适配小程序环境

## 引入

```json
{
  "usingComponents": {
    "v-icon": "plugin://vitamin-plugins/icon"
  }
}
```

## 基础用法

### 基本图标

```xml
<v-icon name="home"></v-icon>
```

### 不同尺寸

```xml
<v-icon name="home" size="size16"></v-icon>
<v-icon name="home" size="size20"></v-icon>
<v-icon name="home" size="size24"></v-icon>
<v-icon name="home" size="size32"></v-icon>
```

### 带徽章的图标

```xml
<v-icon name="message" badge="3"></v-icon>
<v-icon name="notification" badge="99+"></v-icon>
```

### 自定义原始尺寸

```xml
<v-icon name="custom" size="size24" originSize="48"></v-icon>
```

## API

### Properties

| 属性名 | 类型 | 默认值 | 说明 |
|--------|------|--------|------|
| name | String | `'home'` | 图标名称 |
| size | String | `'size24'` | 图标尺寸，如：`size16`、`size20`、`size24`、`size32` 等 |
| originSize | String | `''` | 原始尺寸，用于特殊场景的尺寸覆盖 |
| badge | String | `''` | 徽章文本，为空时不显示徽章 |

### Events

无特定事件，可通过外层容器绑定点击等事件。

## 常用图标列表

### 导航类
- `home` - 首页
- `back` - 返回
- `arrow-left` - 左箭头
- `arrow-right` - 右箭头
- `arrow-up` - 上箭头
- `arrow-down` - 下箭头

### 功能类
- `search` - 搜索
- `filter` - 筛选
- `sort` - 排序
- `refresh` - 刷新
- `more` - 更多
- `close` - 关闭

### 交互类
- `star` - 星标
- `star-filled` - 实心星标
- `heart` - 心形
- `heart-filled` - 实心心形
- `thumb-up` - 点赞
- `share` - 分享

### 状态类
- `success` - 成功
- `error` - 错误
- `warning` - 警告
- `info` - 信息

### 表单类
- `checkbox-checked` - 选中的复选框
- `checkbox-unchecked` - 未选中的复选框
- `radio-checked` - 选中的单选框
- `radio-unchecked` - 未选中的单选框
- `checkbox-Indeterminate` - 半选状态

### 其他
- `message` - 消息
- `notification` - 通知
- `settings` - 设置
- `user` - 用户
- `camera` - 相机
- `image` - 图片

## 尺寸规格

| 尺寸名称 | 实际尺寸 | 使用场景 |
|----------|----------|----------|
| size16 | 16px | 小图标、辅助信息 |
| size20 | 20px | 常用图标、按钮图标 |
| size24 | 24px | 主要图标、导航图标 |
| size32 | 32px | 大图标、重要功能 |
| size48 | 48px | 特大图标、页面主题 |

## 徽章样式

徽章组件会自动附加到图标右上角，支持：
- 数字徽章（如：1、2、99+）
- 文本徽章（如：new、hot）
- 小红点（传入空格字符）

## 样式变量

组件使用 CSS 类名进行样式控制：

- `.vitamin-icon` - 基础图标样式类
- `.vitamin-icon-[name]-[size]` - 具体图标样式类
- `.vitamin-icon-badge` - 徽章样式类

## 注意事项

1. 图标名称必须在图标库中存在，否则可能显示异常
2. 徽章文本过长时会自动处理显示
3. `originSize` 属性主要用于特殊尺寸需求，一般情况下使用 `size` 即可
4. 图标尺寸会影响整体布局，建议在设计时保持一致性

## 设计指导

- 选择语义明确的图标名称
- 保持同一界面内图标尺寸的一致性
- 合理使用徽章，避免信息过载
- 图标与文本组合时注意对齐和间距
