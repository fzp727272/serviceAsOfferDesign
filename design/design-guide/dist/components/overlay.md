# Overlay 遮罩层

## 概述

Overlay 是一个遮罩层组件，用于创建模态框、弹出层等需要遮罩背景的场景。支持多种定位模式和交互方式。

## 特性

- 🎭 支持固定定位和绝对定位
- 🚫 防止滚动穿透
- 👆 点击遮罩关闭功能
- 🎨 自定义样式和层级
- 📱 适配小程序环境
- 🔄 支持显示/隐藏动画

## 引入

```json
{
  "usingComponents": {
    "v-overlay": "plugin://vitamin-plugins/overlay"
  }
}
```

## 基础用法

### 基本遮罩层

```xml
<v-overlay visible="{{showOverlay}}" bind:click="hideOverlay">
  <view class="content">
    遮罩层内容
  </view>
</v-overlay>
```

### 不同定位模式

```xml
<!-- 固定定位（默认） -->
<v-overlay visible="{{showFixed}}" positionMode="fixed">
  <view class="modal">固定定位模态框</view>
</v-overlay>

<!-- 绝对定位 -->
<v-overlay visible="{{showAbsolute}}" positionMode="absolute">
  <view class="popup">绝对定位弹出层</view>
</v-overlay>
```

### 自定义层级

```xml
<v-overlay 
  visible="{{showOverlay}}" 
  zIndex="{{2000}}"
  customStyle="background: rgba(0,0,0,0.8);">
  <view class="content">高层级遮罩</view>
</v-overlay>
```

## 使用场景

### 1. 模态框

```xml
<view class="modal-demo">
  <v-button bind:tap="showModal" text="显示模态框"></v-button>
  
  <v-overlay visible="{{showModal}}" bind:click="hideModal">
    <view class="modal-content">
      <view class="modal-header">提示</view>
      <view class="modal-body">这是一个模态框内容</view>
      <view class="modal-footer">
        <v-button bind:tap="hideModal" text="关闭"></v-button>
      </view>
    </view>
  </v-overlay>
</view>
```

### 2. 图片预览

```xml
<view class="image-preview">
  <image bind:tap="previewImage" src="{{imageUrl}}"></image>
  
  <v-overlay visible="{{showPreview}}" bind:click="closePreview">
    <image class="preview-image" src="{{imageUrl}}" mode="aspectFit"></image>
  </v-overlay>
</view>
```

### 3. 底部弹出层

```xml
<v-overlay 
  visible="{{showBottomSheet}}" 
  customClass="bottom-sheet-overlay"
  bind:click="hideBottomSheet">
  <view class="bottom-sheet">
    <view class="sheet-header">选择操作</view>
    <view class="sheet-options">
      <view class="option" bind:tap="selectOption">选项1</view>
      <view class="option" bind:tap="selectOption">选项2</view>
    </view>
  </view>
</v-overlay>
```

## API

### Properties

| 属性名 | 类型 | 默认值 | 说明 |
|--------|------|--------|------|
| visible | Boolean | `false` | 是否显示遮罩层 |
| zIndex | Number | `1000` | 遮罩层的 z-index 值 |
| positionMode | String | `'fixed'` | 定位方式，可选值：`fixed`、`absolute` |
| catchMove | Boolean | `true` | 是否阻止滚动穿透 |
| closeOnClickMask | Boolean | `true` | 点击遮罩是否关闭 |
| customClass | String | `''` | 自定义样式类名 |
| customStyle | String | `''` | 自定义内联样式 |

### Methods

| 方法名 | 说明 | 参数 |
|--------|------|------|
| show() | 显示遮罩层 | - |
| hide() | 隐藏遮罩层 | - |
| toggle() | 切换遮罩层显示状态 | - |

### Events

| 事件名 | 说明 | 回调参数 |
|--------|------|----------|
| show | 遮罩层显示时触发 | - |
| hide | 遮罩层隐藏时触发 | - |
| click | 点击遮罩层时触发 | - |
| toggle | 切换显示状态时触发 | `{visible: boolean}` |

### Slots

| 插槽名 | 说明 |
|--------|------|
| default | 遮罩层内容 |

## 样式变量

组件使用以下 CSS 类名：

- `.v-overlay-bg` - 遮罩层背景
- `.v-overlay-bg.open` - 显示状态样式
- `.v-overlay-bg.fixed` - 固定定位样式
- `.v-overlay-bg.absolute` - 绝对定位样式
- `.v-overlay-content` - 内容容器

## 自定义样式

```wxss
/* 自定义遮罩背景 */
.custom-overlay {
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(10px);
}

/* 底部弹出样式 */
.bottom-sheet-overlay .v-overlay-content {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  transform: translateY(100%);
  transition: transform 0.3s ease;
}

.bottom-sheet-overlay.open .v-overlay-content {
  transform: translateY(0);
}

/* 模态框居中 */
.modal-overlay .v-overlay-content {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100%;
}
```

## 注意事项

1. **定位模式**：
   - `fixed`: 相对于视口定位，适用于全屏遮罩
   - `absolute`: 相对于最近的定位祖先元素定位

2. **滚动穿透**：默认开启 `catchMove` 防止滚动穿透

3. **事件冒泡**：内容区域点击不会触发遮罩点击事件

4. **动画效果**：可通过 CSS 自定义显示/隐藏动画

5. **性能优化**：建议在不需要时及时隐藏遮罩层

## 设计指导

### 使用场景

- **模态框**：重要信息展示和用户确认
- **图片预览**：全屏查看图片内容
- **底部弹出层**：操作选项和菜单展示
- **加载遮罩**：防止用户在加载时误操作

### 最佳实践

- 合理设置 z-index 避免层级冲突
- 为遮罩内容添加适当的动画效果
- 确保遮罩内容在小屏幕上也能正常显示
- 提供明确的关闭方式（关闭按钮或点击遮罩）

## 兼容性

- 支持微信小程序基础库 1.0.0+
- 支持企业微信小程序
- 支持百度、支付宝等其他小程序平台
