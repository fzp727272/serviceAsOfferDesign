# Tips 提示

## 概述

Tips 是一个提示组件，用于显示操作提示、说明信息或警告内容，支持多种样式和位置。

## 特性

- 💬 多种提示样式
- 📍 灵活的位置定位
- ⚠️ 不同类型的提示
- 🎨 可自定义样式
- 📱 适配小程序环境

## 引入

```json
{
  "usingComponents": {
    "v-tips": "plugin://vitamin-plugins/tips"
  }
}
```

## 基础用法

### 基本提示

```xml
<!-- 使用 wx:if 控制显示 -->
<v-tips text="这是一个提示信息" id="tips"></v-tips>
```

### 颜色主题

插件当前通过 `color` 属性暴露主题色，支持的值为 `black`（默认）和 `blue`。示例：

```xml
<v-tips color="black" text="黑色主题提示"></v-tips>
<v-tips color="blue" text="蓝色主题提示"></v-tips>
```

## 使用场景

### 1. 表单验证提示

```xml
<view class="form-item">
  <input placeholder="请输入手机号" bind:blur="validatePhone" />
  <v-tips 
    wx:if="{{phoneError}}" 
    color="black" 
    text="{{phoneError}}">
  </v-tips>
</view>
```

### 2. 操作引导

```xml
<view class="guide-step">
  <button bind:tap="nextStep">下一步</button>
  <!-- 使用组件支持的 position 值，例如 upperMiddle -->
  <v-tips text="点击按钮进入下一步操作" position="upperMiddle"></v-tips>
</view>
```

## API

### Properties

| 属性 | 类型 | 默认值 | 必填 | 说明 |
|------|------|--------|------|------|
| text | String | '' | 否 | 提示文本内容，若为空则可通过 slot 提供触发元素并在 slot 中渲染自定义触发内容 |
| color | String | 'black' | 否 | 提示框颜色主题，可选值：'black'、'blue' |
| maxLine | Number | 1 | 否 | 最大显示行数 |
| maxWidth | String | '200px' | 否 | 提示框最大宽度 |
| position | String | 'lowerLeft' | 否 | 箭头位置，可选值见下表 |
| zIndex | Number | 99 | 否 | 层级设置 |
| showArrow | Boolean | true | 否 | 是否显示箭头 |
| showClose | Boolean | false | 否 | 是否显示关闭按钮 |

### Position 可选值

| 值 | 说明 |
|------|------|
| none | 无箭头 |
| left | 左侧箭头 |
| right | 右侧箭头 |
| lowerLeft | 下方左侧箭头 |
| lowerMiddle | 下方中间箭头 |
| lowerRight | 下方右侧箭头 |
| upperLeft | 上方左侧箭头 |
| upperMiddle | 上方中间箭头 |
| upperRight | 上方右侧箭头 |

### Methods

| 方法名 | 说明 | 参数 | 返回值 |
|--------|------|------|--------|
| show | 显示提示框，可传入持续时长（毫秒），持续时长 > 0 时会在到期后自动隐藏 | duration?: Number | Promise - 在展示（或自动隐藏后） resolve |
| hide | 隐藏提示框，并触发 `close` 事件 | - | void |

### Events

| 事件名 | 说明 | 参数 |
|--------|------|------|
| close | 当通过 `hide()` 或者用户点击关闭按钮关闭提示时触发 | - |

### Slots

| 名称 | 说明 |
|------|------|
| default | 提示框的触发元素 |

### 使用示例

#### 完整功能演示

```xml
<v-tips 
  text="这是一个详细的提示信息"
  color="blue"
  maxLine="{{2}}"
  maxWidth="300rpx"
  position="upperMiddle"
  zIndex="{{100}}"
  showArrow="{{true}}"
  showClose="{{true}}"
  bind:close="onTipsClose">
  <button>悬停查看提示</button>
</v-tips>
```

```javascript
Page({
  onTipsClose() {
    console.log('提示框已关闭');
  }
});
```

#### 不同颜色主题

```xml
<view class="tips-demo">
  <!-- 黑色主题 -->
  <v-tips color="black" text="黑色主题提示">
    <button>黑色提示</button>
  </v-tips>
  
  <!-- 蓝色主题 -->
  <v-tips color="blue" text="蓝色主题提示">
    <button>蓝色提示</button>
  </v-tips>
</view>
```

#### 不同箭头位置

```xml
<view class="position-demo">
  <!-- 上方位置 -->
  <view class="demo-row">
    <v-tips position="upperLeft" text="上方左侧">
      <view class="demo-item">上左</view>
    </v-tips>
    <v-tips position="upperMiddle" text="上方中间">
      <view class="demo-item">上中</view>
    </v-tips>
    <v-tips position="upperRight" text="上方右侧">
      <view class="demo-item">上右</view>
    </v-tips>
  </view>
  
  <!-- 侧面位置 -->
  <view class="demo-row">
    <v-tips position="left" text="左侧箭头">
      <view class="demo-item">左侧</view>
    </v-tips>
    <v-tips position="none" text="无箭头">
      <view class="demo-item">无箭头</view>
    </v-tips>
    <v-tips position="right" text="右侧箭头">
      <view class="demo-item">右侧</view>
    </v-tips>
  </view>
  
  <!-- 下方位置 -->
  <view class="demo-row">
    <v-tips position="lowerLeft" text="下方左侧">
      <view class="demo-item">下左</view>
    </v-tips>
    <v-tips position="lowerMiddle" text="下方中间">
      <view class="demo-item">下中</view>
    </v-tips>
    <v-tips position="lowerRight" text="下方右侧">
      <view class="demo-item">下右</view>
    </v-tips>
  </view>
</view>
```

#### 多行文本提示

```xml
<v-tips 
  text="这是一个很长的提示信息，会自动换行显示，最多可以显示设定的行数"
  maxLine="{{3}}"
  maxWidth="400rpx"
  position="upperMiddle">
  <button>多行提示</button>
</v-tips>
```

#### 可关闭的提示

```xml
<v-tips 
  text="点击右上角的叉号可以关闭此提示"
  showClose="{{true}}"
  bind:close="onUserCloseTips">
  <button>可关闭提示</button>
</v-tips>
```

```javascript
Page({
  onUserCloseTips() {
    wx.showToast({
      title: '提示已关闭',
      icon: 'none'
    });
  }
});
```

#### 程序控制显示隐藏

```xml
<view class="control-demo">
  <v-tips 
    id="controlledTips"
    text="通过程序控制的提示框"
    position="upperMiddle">
    <button>目标元素</button>
  </v-tips>
  
  <view class="control-buttons">
    <button bind:tap="showTips">显示提示</button>
    <button bind:tap="hideTips">隐藏提示</button>
  </view>
</view>
```

```javascript
Page({
  showTips() {
    const tips = this.selectComponent('#controlledTips');
    tips.show();
  },
  
  hideTips() {
    const tips = this.selectComponent('#controlledTips');
    tips.hide();
  }
});
```

#### 表单验证应用

```xml
<view class="form-validation">
  <view class="form-item">
    <input 
      placeholder="请输入邮箱"
      value="{{email}}"
      bind:input="onEmailInput"
      bind:blur="validateEmail" />
    <v-tips 
      wx:if="{{emailError}}"
      text="{{emailError}}"
      color="black"
      position="lowerLeft"
      showClose="{{true}}"
      bind:close="clearEmailError">
      <view></view>
    </v-tips>
  </view>
  
  <view class="form-item">
    <input 
      placeholder="请输入密码"
      password
      value="{{password}}"
      bind:input="onPasswordInput"
      bind:blur="validatePassword" />
    <v-tips 
      wx:if="{{passwordError}}"
      text="{{passwordError}}"
      color="black"
      position="lowerLeft"
      maxLine="{{2}}"
      maxWidth="300rpx">
      <view></view>
    </v-tips>
  </view>
</view>
```

```javascript
Page({
  data: {
    email: '',
    password: '',
    emailError: '',
    passwordError: ''
  },
  
  onEmailInput(e) {
    this.setData({ email: e.detail.value });
  },
  
  onPasswordInput(e) {
    this.setData({ password: e.detail.value });
  },
  
  validateEmail() {
    const { email } = this.data;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    if (!email) {
      this.setData({ emailError: '请输入邮箱地址' });
    } else if (!emailRegex.test(email)) {
      this.setData({ emailError: '请输入有效的邮箱地址' });
    } else {
      this.setData({ emailError: '' });
    }
  },
  
  validatePassword() {
    const { password } = this.data;
    
    if (!password) {
      this.setData({ passwordError: '请输入密码' });
    } else if (password.length < 6) {
      this.setData({ passwordError: '密码长度不能少于6位' });
    } else {
      this.setData({ passwordError: '' });
    }
  },
  
  clearEmailError() {
    this.setData({ emailError: '' });
  }
});
```

#### 操作引导提示

```xml
<view class="guide-container">
  <view class="step-item">
    <v-tips 
      text="第一步：点击此按钮开始操作"
      position="upperMiddle"
      color="blue">
      <button bind:tap="startGuide">开始</button>
    </v-tips>
  </view>
  
  <view class="step-item">
    <v-tips 
      text="第二步：选择您需要的选项"
      position="right"
      color="blue">
      <picker bind:change="onPickerChange">
        <view class="picker-text">选择选项</view>
      </picker>
    </v-tips>
  </view>
  
  <view class="step-item">
    <v-tips 
      text="第三步：确认您的选择并提交"
      position="upperMiddle"
      color="blue">
      <button bind:tap="submitGuide">确认提交</button>
    </v-tips>
  </view>
</view>
```

## 样式变量

### 组件样式类
- `.v-tips` - 组件主容器
- `.v-tips.black` - 黑色主题样式
- `.v-tips.blue` - 蓝色主题样式
- `.v-tips-box` - 提示框容器
- `.v-tips-box.fix` - 像素比修复样式
- `.v-tips-box.noarr` - 无箭头样式
- `.v-tips-text` - 提示文本样式
- `.v-tips-icon` - 关闭图标样式

### 位置样式类
- `.v-tips.none` - 无箭头位置
- `.v-tips.left` - 左侧箭头
- `.v-tips.right` - 右侧箭头
- `.v-tips.lowerLeft` - 下方左侧箭头
- `.v-tips.lowerMiddle` - 下方中间箭头
- `.v-tips.lowerRight` - 下方右侧箭头
- `.v-tips.upperLeft` - 上方左侧箭头
- `.v-tips.upperMiddle` - 上方中间箭头
- `.v-tips.upperRight` - 上方右侧箭头

## 自定义样式

```css
/* 自定义颜色主题 */
.custom-tips.v-tips .v-tips-box {
  background-color: #52c41a;
  color: white;
}

.custom-tips.v-tips .v-tips-box::before,
.custom-tips.v-tips .v-tips-box::after {
  border-color: #52c41a transparent;
}

/* 自定义字体样式 */
.large-tips.v-tips .v-tips-text {
  font-size: 32rpx;
  font-weight: 600;
  line-height: 1.4;
}

/* 圆角样式 */
.rounded-tips.v-tips .v-tips-box {
  border-radius: 16rpx;
}

/* 阴影效果 */
.shadow-tips.v-tips .v-tips-box {
  box-shadow: 0 8rpx 24rpx rgba(0, 0, 0, 0.15);
}

/* 渐变背景 */
.gradient-tips.v-tips .v-tips-box {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
}

/* 边框样式 */
.bordered-tips.v-tips .v-tips-box {
  background-color: white;
  border: 2rpx solid #1890ff;
  color: #1890ff;
}

/* 动画效果 */
.animated-tips.v-tips .v-tips-box {
  animation: tipsFadeIn 0.3s ease-out;
}

@keyframes tipsFadeIn {
  from {
    opacity: 0;
    transform: scale(0.8);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}

/* 最大宽度适配 */
.responsive-tips.v-tips .v-tips-box {
  max-width: min(300rpx, 80vw);
}

/* 多行文本样式 */
.multiline-tips.v-tips .v-tips-text {
  white-space: normal;
  word-break: break-all;
  text-align: left;
}

/* 图标样式自定义 */
.custom-close-tips.v-tips .v-tips-icon {
  background-color: rgba(255, 255, 255, 0.2);
  border-radius: 50%;
  padding: 4rpx;
}
```

## 注意事项

1. **位置设置**：箭头位置需要根据触发元素的位置合理选择，避免提示框超出屏幕
2. **文本长度**：过长的文本建议设置合适的 `maxLine` 和 `maxWidth`
3. **层级管理**：合理设置 `zIndex` 确保提示框在正确的层级显示
4. **触发元素**：slot 中的元素应该是用户可以交互的元素
5. **显示控制**：使用 `show()` 和 `hide()` 方法时，确保组件已经渲染完成
6. **关闭事件**：监听 `close` 事件来处理用户主动关闭的逻辑
7. **响应式**：在不同屏幕尺寸下测试提示框的显示效果

## 设计指导

### 使用场景选择

#### 表单验证
- 使用黑色主题显示错误信息
- 位置选择 `lowerLeft` 或 `lowerMiddle`
- 提供关闭按钮让用户主动隐藏

```xml
<v-tips 
  text="{{errorMessage}}"
  color="black"
  position="lowerLeft"
  showClose="{{true}}"
  bind:close="clearError">
  <input placeholder="输入内容" />
</v-tips>
```

#### 功能引导
- 使用蓝色主题突出引导信息
- 根据引导步骤选择合适的箭头位置
- 不显示关闭按钮，通过程序控制

```xml
<v-tips 
  text="点击这里开始新手引导"
  color="blue"
  position="upperMiddle"
  showArrow="{{true}}">
  <button>开始</button>
</v-tips>
```

#### 信息说明
- 根据重要程度选择颜色主题
- 适当设置最大宽度避免过长
- 可以显示关闭按钮

```xml
<v-tips 
  text="此功能需要用户授权后才能使用"
  maxWidth="300rpx"
  maxLine="{{2}}"
  showClose="{{true}}">
  <v-icon name="info"></v-icon>
</v-tips>
```

### 交互设计建议

#### 显示时机
- **悬停触发**：适用于桌面端的补充说明
- **点击触发**：适用于移动端的详细信息
- **自动显示**：适用于重要提示或引导信息

#### 隐藏时机
- **主动关闭**：用户点击关闭按钮
- **失焦隐藏**：点击其他区域时自动隐藏
- **定时隐藏**：重要提示显示一定时间后自动隐藏

#### 动画效果
```javascript
// 定时显示隐藏示例
Page({
  showTipsWithDelay() {
    const tips = this.selectComponent('#autoTips');
    tips.show();
    
    // 3秒后自动隐藏
    setTimeout(() => {
      tips.hide();
    }, 3000);
  }
});
```

### 最佳实践

#### 内容组织
```javascript
// 统一的提示信息管理
const TipsMessages = {
  VALIDATION: {
    EMAIL_REQUIRED: '请输入邮箱地址',
    EMAIL_INVALID: '请输入有效的邮箱地址',
    PASSWORD_REQUIRED: '请输入密码',
    PASSWORD_TOO_SHORT: '密码长度不能少于6位'
  },
  GUIDE: {
    STEP_1: '第一步：点击此按钮开始',
    STEP_2: '第二步：选择您需要的选项',
    STEP_3: '第三步：确认并提交'
  }
};

Page({
  showValidationTips(type) {
    this.setData({
      tipsText: TipsMessages.VALIDATION[type]
    });
  }
});
```

#### 响应式适配
```javascript
Page({
  onLoad() {
    // 根据屏幕尺寸调整提示框最大宽度
    const systemInfo = wx.getSystemInfoSync();
    const maxWidth = systemInfo.windowWidth * 0.8;
    
    this.setData({
      tipsMaxWidth: `${maxWidth}rpx`
    });
  }
});
```

#### 性能优化
```javascript
// 防抖处理频繁的提示显示
Page({
  data: {
    tipsTimer: null
  },
  
  showTipsDebounced(message) {
    if (this.data.tipsTimer) {
      clearTimeout(this.data.tipsTimer);
    }
    
    this.data.tipsTimer = setTimeout(() => {
      this.setData({
        tipsMessage: message,
        showTips: true
      });
    }, 300);
  }
});
```

#### 可访问性
- 为重要提示添加无障碍标签
- 确保提示内容可以被屏幕阅读器读取
- 提供键盘导航支持

```xml
<v-tips 
  text="重要操作提示"
  aria-label="操作提示信息">
  <button>重要操作</button>
</v-tips>
```

### 多语言支持
```javascript
// 国际化提示信息
const i18nTips = {
  'zh-CN': {
    required: '此字段为必填项',
    invalid: '输入格式不正确'
  },
  'en-US': {
    required: 'This field is required',
    invalid: 'Invalid input format'
  }
};

Page({
  getTipsText(key) {
    const lang = wx.getStorageSync('language') || 'zh-CN';
    return i18nTips[lang][key] || key;
  }
});
```
