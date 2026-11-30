# Button 按钮

## 概述

Button 是一个功能丰富的按钮组件，支持多种样式变体、尺寸和状态，广泛应用于各种交互场景。

## 特性

- 📦 支持多种按钮样式（primary、secondary等）
- 📏 提供多种尺寸选择（l、m、s、xs、xxs）
- 🎨 支持图标前缀和后缀
- 🔘 支持圆角样式
- 🚫 支持禁用状态
- 📱 支持自定义样式和字体大小
- 🎯 支持两种宽度模式（内容自适应/固定宽度）

## 引入

```json
{
  "usingComponents": {
    "v-button": "plugin://vitamin-plugins/button"
  }
}
```

## 基础用法

### 默认按钮

```xml
<v-button text="默认按钮"></v-button>
```

### 不同样式

```xml
<!-- 实体按钮 -->
<v-button variant="primary" text="主要按钮"></v-button>
<v-button variant="secondary" text="次要按钮"></v-button>
<v-button variant="tertiary" text="第三按钮"></v-button>
<v-button variant="fourth" text="第四按钮"></v-button>
<v-button variant="warn" text="警告按钮"></v-button>
<v-button variant="fifth" text="第五按钮"></v-button>
<v-button variant="sixth" text="第六按钮"></v-button>

<!-- 文本按钮 -->
<v-button variant="text-primary" text="主要文本按钮"></v-button>
<v-button variant="text-neutral" text="中性文本按钮"></v-button>
<v-button variant="text-inverse" text="反色文本按钮"></v-button>
<v-button variant="text-tertiary" text="第三文本按钮"></v-button>
```

### 不同尺寸

```xml
<v-button size="l" text="大按钮"></v-button>
<v-button size="m" text="中按钮"></v-button>
<v-button size="s" text="小按钮"></v-button>
<v-button size="xs" text="超小按钮"></v-button>
<v-button size="xxs" text="最小按钮"></v-button>
```

### 带图标的按钮

```xml
<v-button text="带前缀图标" iconPrefix="home"></v-button>
<v-button text="带后缀图标" iconSuffix="arrow-right"></v-button>
<v-button text="前后图标" iconPrefix="star" iconSuffix="arrow-right"></v-button>
```

### 圆角按钮

```xml
<v-button text="圆角按钮" round="{{true}}"></v-button>
```

### 禁用状态

```xml
<v-button text="禁用按钮" disabled="{{true}}"></v-button>
```

### 自定义样式

```xml
<v-button 
  text="自定义按钮" 
  customStyle="background: linear-gradient(45deg, #ff6b6b, #4ecdc4);"
  fontSize="16px">
</v-button>
```

### 插槽内容

```xml
<v-button>
  <view>自定义内容</view>
</v-button>

<!-- 权限申请按钮 -->
<v-button text="获取手机号" isHideSlot="{{true}}">
  <button open-type="getPhoneNumber" bind:getphonenumber="onGetPhoneNumber" class="hidden-button">
    获取手机号
  </button>
</v-button>

<v-button text="获取用户信息" isHideSlot="{{true}}">
  <button open-type="getUserInfo" bind:getuserinfo="onGetUserInfo" class="hidden-button">
    获取用户信息
  </button>
</v-button>
```

## API

### Properties

| 属性名 | 类型 | 默认值 | 说明 |
|--------|------|--------|------|
| variant | String | `'primary'` | 按钮样式变体，可选值：`primary`、`secondary`、`tertiary`、`fourth`、`warn`、`fifth`、`sixth`、`text-primary`、`text-neutral`、`text-inverse`、`text-tertiary` |
| size | String | `'l'` | 按钮尺寸，可选值：`l`、`m`、`s`、`xs`、`xxs` |
| text | String | `''` | 按钮文本内容 |
| isHideSlot | Boolean | `false` | 是否隐藏插槽内容，常用于权限申请按钮（如获取手机号、用户信息等），将原生按钮嵌入插槽中但隐藏其样式 |
| disabled | Boolean | `false` | 是否禁用按钮 |
| round | Boolean | `false` | 是否显示为圆角按钮 |
| iconPrefix | String | `''` | 前缀图标名称 |
| iconSuffix | String | `''` | 后缀图标名称 |
| widthFixMode | String | `'contentFix'` | 宽度模式，可选值：`contentFix`（内容自适应）、`widthFix`（固定宽度） |
| customStyle | String | `''` | 自定义样式 |
| fontSize | String | `''` | 字体大小 |

### Slots

| 名称 | 说明 |
|------|------|
| default | 自定义按钮内容，当 `isHideSlot` 为 `false` 时显示 |

## 样式变量

组件使用 CSS 类名进行样式控制：

- `.vitamin-button` - 基础样式类
- `.primary`、`.secondary`、`.tertiary`、`.fourth`、`.warn`、`.fifth`、`.sixth` - 实体按钮样式变体类
- `.text-primary`、`.text-neutral`、`.text-inverse`、`.text-tertiary` - 文本按钮样式变体类
- `.l`、`.m`、`.s`、`.xs`、`.xxs` - 尺寸类
- `.round` - 圆角样式类
- `.disabled` - 禁用状态类
- `.contentFix`、`.widthFix` - 宽度模式类

## 注意事项

1. 图标尺寸会根据按钮尺寸自动调整
2. 当同时设置 `text` 和插槽内容时，两者都会显示（除非设置 `isHideSlot` 为 `true`）
3. 自定义样式通过 `customStyle` 属性设置，会应用到按钮根元素上
4. 字体大小通过 `fontSize` 属性单独控制文本部分的字体大小

## 设计指导

### 实体按钮
- **primary**：主要按钮，用于页面中最重要的操作
- **secondary**：次要按钮，用于辅助操作
- **tertiary**：第三层级按钮，用于次要的辅助操作
- **fourth**：第四层级按钮
- **warn**：警告按钮，用于危险或警告操作
- **fifth**、**sixth**：其他层级按钮，用于更低优先级的操作

### 文本按钮
- **text-primary**：主要文本按钮，用于不需要强调的重要操作
- **text-neutral**：中性文本按钮，用于一般操作
- **text-inverse**：反色文本按钮，通常用于深色背景
- **text-tertiary**：第三层级文本按钮，用于次要操作

### 使用建议
- 按钮尺寸应该与页面层级和重要性匹配
- 合理使用图标可以提升用户理解和操作效率
- 在同一个页面中，建议按钮层级不要过多，保持简洁明了
