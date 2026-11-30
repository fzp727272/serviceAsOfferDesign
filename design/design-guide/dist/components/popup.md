# Popup 弹窗

## 概述

Popup 是一个弹窗组件，包含弹窗（v-popup）和轻提示（v-toast）两个子组件，用于显示模态对话框、底部弹出层、消息提示等覆盖式内容，支持多种弹出位置和自定义样式。

## 特性

- 🎯 多种弹出方向（up、down、left、right）
- 🎭 支持遮罩层和点击关闭
- ✨ 流畅的动画效果
- � 支持标题、副标题和操作按钮
- 🔘 内置关闭按钮选项
- 📱 适配小程序环境
- 🎨 可自定义样式
- 🍞 轻提示（Toast）功能

## 引入

```json
{
  "usingComponents": {
    "v-popup": "plugin://vitamin-plugins/popup",
    "v-toast": "plugin://vitamin-plugins/popup/toast"
  }
}
```

## 基础用法

### v-popup 弹窗

```xml
<!-- 基本弹窗 -->
<v-popup id="popup" title="弹窗标题" confirmBtnText="确定" bind:confirm="onConfirm">
  <view slot="body">弹窗内容</view>
</v-popup>

<!-- 显示弹窗 -->
<button bind:tap="showPopup">显示弹窗</button>
```

```javascript
Page({
  showPopup() {
    this.selectComponent('#popup').open();
  },
  
  onConfirm() {
    console.log('确认操作');
  }
});
```

### 不同方向的弹窗

```xml
<!-- 从上方弹出 -->
<v-popup id="popup-up" direction="up" title="从上方弹出">
  <view slot="body">内容区域</view>
</v-popup>

<!-- 从下方弹出（默认） -->
<v-popup id="popup-down" direction="down" title="从下方弹出">
  <view slot="body">内容区域</view>
</v-popup>

<!-- 从左侧弹出 -->
<v-popup id="popup-left" direction="left" title="从左侧弹出">
  <view slot="body">内容区域</view>
</v-popup>

<!-- 从右侧弹出 -->
<v-popup id="popup-right" direction="right" title="从右侧弹出">
  <view slot="body">内容区域</view>
</v-popup>
```

### v-toast 轻提示

```xml
<v-toast id="toast"></v-toast>

<button bind:tap="showToast">显示提示</button>
```

```javascript
Page({
  showToast() {
    this.selectComponent('#toast').show({
      title: '操作成功',
      icon: 'check-circle'
    });
  }
});
```

## API

### v-popup Properties

| 属性名 | 类型 | 默认值 | 说明 |
|--------|------|--------|------|
| title | String | `''` | 弹窗标题 |
| subTitle | String | `''` | 弹窗副标题 |
| confirmBtnText | String | `''` | 确认按钮文本，为空时不显示 |
| cancelBtnText | String | `''` | 取消按钮文本，为空时不显示 |
| showCloseBtn | Boolean | `false` | 是否显示右上角关闭按钮 |
| direction | String | `'left'` | 弹出方向，可选值：`up`、`down`、`left`、`right` |
| positionMode | String | `'absolute'` | 定位模式，可选值：`absolute`、`fixed` |
| zIndex | Number | `999` | 层级设置 |

### v-popup Events

| 事件名 | 说明 | 回调参数 |
|--------|------|----------|
| confirm | 点击确认按钮时触发 | - |
| cancel | 点击取消按钮或点击遮罩时触发 | - |

### v-popup Methods

| 方法名 | 说明 | 参数 |
|--------|------|------|
| open() | 打开弹窗 | - |
| close() | 关闭弹窗 | - |

### v-popup Slots

| 插槽名 | 说明 |
|--------|------|
| body | 弹窗主要内容区域 |
| footer | 弹窗底部区域，可替代默认按钮 |

### v-toast Properties

| 属性名 | 类型 | 默认值 | 说明 |
|--------|------|--------|------|
| zIndex | Number | `1000` | 层级设置 |

### v-toast Methods

| 方法名 | 说明 | 参数 |
|--------|------|------|
| show(options) | 显示轻提示 | `{title: string, icon?: string}` |

### v-toast Options

| 参数名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| title | String | 是 | 提示文本 |
| icon | String | 否 | 图标名称，为空时不显示图标 |

## 使用场景

### 1. 操作菜单

```xml
<v-popup 
  id="action-sheet" 
  direction="up" 
  title="选择操作"
  bind:cancel="hideActionSheet">
  <view slot="body" class="action-sheet">
    <view class="action-item" bind:tap="onAction1">编辑</view>
    <view class="action-item" bind:tap="onAction2">删除</view>
    <view class="action-item" bind:tap="onAction3">分享</view>
  </view>
</v-popup>
```

### 2. 确认对话框

```xml
<v-popup 
  id="confirm-dialog" 
  direction="up" 
  title="确认删除" 
  confirmBtnText="确定" 
  cancelBtnText="取消"
  bind:confirm="confirmDelete"
  bind:cancel="hideConfirm">
  <view slot="body" class="dialog-content">
    确定要删除这个项目吗？此操作不可撤销。
  </view>
</v-popup>
```

### 3. 筛选面板

```xml
<v-popup 
  id="filter-panel" 
  direction="right" 
  title="筛选条件" 
  showCloseBtn="{{true}}"
  confirmBtnText="应用筛选"
  bind:confirm="applyFilter">
  <view slot="body" class="filter-content">
    <!-- 筛选选项 -->
    <view class="filter-section">
      <text class="filter-title">价格区间</text>
      <!-- 价格筛选组件 -->
    </view>
    <view class="filter-section">
      <text class="filter-title">品牌</text>
      <!-- 品牌筛选组件 -->
    </view>
  </view>
  <view slot="footer" class="filter-footer">
    <button bind:tap="resetFilter">重置</button>
  </view>
</v-popup>
```

### 4. 表单输入

```xml
<v-popup 
  id="form-popup" 
  direction="up" 
  title="添加备注" 
  confirmBtnText="保存" 
  cancelBtnText="取消"
  bind:confirm="saveNote"
  bind:cancel="hideForm">
  <view slot="body" class="form-content">
    <textarea 
      placeholder="请输入备注信息" 
      bind:input="onNoteInput"
      value="{{noteText}}">
    </textarea>
  </view>
</v-popup>
```

### 5. Toast 提示

```xml
<v-toast id="success-toast"></v-toast>
<v-toast id="error-toast"></v-toast>

<button bind:tap="showSuccess">成功提示</button>
<button bind:tap="showError">错误提示</button>
```

```javascript
Page({
  data: {
    noteText: ''
  },

  showSuccess() {
    this.selectComponent('#success-toast').show({
      title: '操作成功',
      icon: 'check-circle'
    });
  },

  showError() {
    this.selectComponent('#error-toast').show({
      title: '操作失败，请重试',
      icon: 'x-circle'
    });
  },

  onNoteInput(e) {
    this.setData({
      noteText: e.detail.value
    });
  },

  saveNote() {
    if (!this.data.noteText.trim()) {
      this.showError();
      return;
    }
    // 保存逻辑
    this.showSuccess();
  }
});
```

## 完整示例

```xml
<view class="demo-container">
  <!-- 控制按钮 -->
  <view class="demo-buttons">
    <button bind:tap="showBottomPopup">底部弹窗</button>
    <button bind:tap="showTopPopup">顶部弹窗</button>
    <button bind:tap="showLeftPopup">左侧弹窗</button>
    <button bind:tap="showRightPopup">右侧弹窗</button>
    <button bind:tap="showConfirmDialog">确认对话框</button>
    <button bind:tap="showSuccessToast">成功提示</button>
  </view>

  <!-- 弹窗组件 -->
  <v-popup 
    id="bottom-popup" 
    direction="up" 
    title="底部弹窗" 
    showCloseBtn="{{true}}">
    <view slot="body" class="popup-content">
      <text>这是从底部弹出的内容</text>
    </view>
  </v-popup>

  <v-popup 
    id="top-popup" 
    direction="down" 
    title="顶部弹窗">
    <view slot="body" class="popup-content">
      <text>这是从顶部弹出的内容</text>
    </view>
  </v-popup>

  <v-popup 
    id="left-popup" 
    direction="right" 
    title="左侧弹窗"
    confirmBtnText="确定">
    <view slot="body" class="popup-content">
      <text>这是从左侧弹出的内容</text>
    </view>
  </v-popup>

  <v-popup 
    id="right-popup" 
    direction="left" 
    title="右侧弹窗"
    confirmBtnText="确定"
    cancelBtnText="取消">
    <view slot="body" class="popup-content">
      <text>这是从右侧弹出的内容</text>
    </view>
  </v-popup>

  <v-popup 
    id="confirm-popup" 
    direction="up" 
    title="确认操作" 
    confirmBtnText="确定" 
    cancelBtnText="取消"
    bind:confirm="onConfirm"
    bind:cancel="onCancel">
    <view slot="body" class="dialog-content">
      <text>确定要执行这个操作吗？</text>
    </view>
  </v-popup>

  <!-- Toast组件 -->
  <v-toast id="demo-toast"></v-toast>
</view>
```

```javascript
Page({
  showBottomPopup() {
    this.selectComponent('#bottom-popup').open();
  },

  showTopPopup() {
    this.selectComponent('#top-popup').open();
  },

  showLeftPopup() {
    this.selectComponent('#left-popup').open();
  },

  showRightPopup() {
    this.selectComponent('#right-popup').open();
  },

  showConfirmDialog() {
    this.selectComponent('#confirm-popup').open();
  },

  showSuccessToast() {
    this.selectComponent('#demo-toast').show({
      title: '操作成功',
      icon: 'check-circle'
    });
  },

  onConfirm() {
    console.log('用户确认');
    this.selectComponent('#demo-toast').show({
      title: '操作已确认',
      icon: 'check'
    });
  },

  onCancel() {
    console.log('用户取消');
  }
});
```

## 样式变量

### v-popup 样式类
- `.slideup-module-bg` - 弹窗遮罩背景
- `.slideup-module-bg.open` - 弹窗打开状态
- `.slide-module` - 弹窗主体容器
- `.slideup-module` - 上滑弹窗样式
- `.slidedown-module` - 下滑弹窗样式
- `.slideleft-module` - 左滑弹窗样式
- `.slideright-module` - 右滑弹窗样式
- `.slideup-module-header` - 弹窗头部
- `.slideup-module-title` - 弹窗标题
- `.slideup-module-body` - 弹窗内容区域
- `.slideup-module-foot` - 弹窗底部
- `.slideup-module-close` - 关闭按钮

### v-toast 样式类
- `.v-toast-box` - Toast容器
- `.v-toast-box.hide` - Toast隐藏状态
- `.v-toast` - Toast主体
- `.v-toast-icon` - Toast图标
- `.v-toast-title` - Toast文本

## 自定义样式

```css
/* 自定义弹窗样式 */
.custom-popup .slideup-module-bg {
  background-color: rgba(0, 0, 0, 0.6);
}

.custom-popup .slide-module {
  border-radius: 20rpx 20rpx 0 0;
  max-height: 80vh;
}

.custom-popup .slideup-module-header {
  border-bottom: 1rpx solid #eee;
  padding: 32rpx;
}

.custom-popup .slideup-module-title {
  font-size: 36rpx;
  font-weight: 600;
  text-align: center;
}

/* 自定义Toast样式 */
.custom-toast .v-toast {
  background-color: rgba(0, 0, 0, 0.8);
  color: white;
  border-radius: 12rpx;
  padding: 24rpx 32rpx;
}

.custom-toast .v-toast-icon {
  color: #52c41a;
}

/* 全屏弹窗样式 */
.fullscreen-popup .slide-module {
  width: 100%;
  height: 100%;
  border-radius: 0;
}

/* 小弹窗样式 */
.small-popup .slide-module {
  min-width: 500rpx;
  max-width: 600rpx;
}
```

## 注意事项

### v-popup 注意事项
1. **组件调用**：使用 `selectComponent('#id').open()` 和 `close()` 方法控制显示
2. **事件处理**：`confirm` 和 `cancel` 事件会自动关闭弹窗
3. **插槽使用**：内容需要放在 `body` 插槽中，底部操作可使用 `footer` 插槽
4. **按钮显示**：`confirmBtnText` 或 `cancelBtnText` 为空时对应按钮不显示
5. **层级管理**：通过 `zIndex` 属性控制弹窗层级
6. **定位模式**：`positionMode` 可选择 `absolute` 或 `fixed` 定位
7. **方向设置**：`direction` 属性决定弹窗的进入方向和动画效果

### v-toast 注意事项
1. **显示时长**：Toast显示时长固定为1.5秒
2. **Promise返回**：`show()` 方法返回Promise，可监听显示完成
3. **图标可选**：`icon` 参数可选，不传时不显示图标
4. **单例模式**：同一时间只能显示一个Toast
5. **自动消失**：Toast会自动消失，无需手动关闭

## 设计指导

### v-popup 使用指导

#### 弹出方向选择
- **up（向上）**：适用于底部操作菜单、表单输入等
- **down（向下）**：适用于顶部通知、下拉选择等
- **left（向左）**：适用于右侧抽屉菜单、筛选面板等
- **right（向右）**：适用于左侧导航菜单、设置面板等

#### 内容组织
- **标题区**：简洁明了的标题，可配合副标题提供更多信息
- **内容区**：主要内容，支持滚动，合理控制高度
- **操作区**：确认/取消按钮，或使用自定义footer

#### 交互设计
- 提供明确的关闭方式（按钮、遮罩点击）
- 重要操作使用确认对话框避免误操作
- 合理设置层级避免遮挡重要内容

### v-toast 使用指导

#### 使用场景
- **成功反馈**：操作成功后的确认提示
- **错误提示**：操作失败或异常的错误信息
- **状态更新**：系统状态变化的通知
- **简单提醒**：不需要用户操作的信息提示

#### 内容设计
- 文本简洁明了，一般不超过两行
- 选择合适的图标增强表意
- 避免在Toast中放置可交互元素

### 最佳实践

#### 组合使用
- 复杂操作使用Popup确认，简单反馈使用Toast
- 表单提交：Popup输入 → Toast反馈
- 删除操作：Popup确认 → Toast结果

#### 性能优化
- 避免同时打开多个Popup
- 合理使用zIndex避免层级冲突
- 及时关闭不需要的弹窗释放内存

#### 用户体验
- 提供清晰的视觉层次和操作引导
- 保持交互的一致性和可预期性
- 避免频繁弹窗影响用户操作流程
