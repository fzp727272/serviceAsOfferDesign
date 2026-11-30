# Switch 开关

## 概述

Switch 是一个开关组件，用于控制两种状态之间的切换。支持多种尺寸，内置节流防抖机制，确保良好的用户体验。

## 特性

- 🔄 支持双状态切换
- 📏 提供三种尺寸选择（large、normal、small）
- 🚫 支持禁用状态
- ⚡ 内置节流机制，防止频繁点击
- 🎯 支持外部控制状态
- 📱 适配小程序环境

## 引入

```json
{
  "usingComponents": {
    "v-switch": "plugin://vitamin-plugins/switch"
  }
}
```

## 基础用法

### 基本开关

```xml
<v-switch bind:change="onSwitchChange"></v-switch>
```

### 默认开启状态

```xml
<v-switch value="{{true}}" bind:change="onSwitchChange"></v-switch>
```

### 不同尺寸

```xml
<v-switch size="large" bind:change="onSwitchChange"></v-switch>
<v-switch size="normal" bind:change="onSwitchChange"></v-switch>
<v-switch size="small" bind:change="onSwitchChange"></v-switch>
```

### 禁用状态

```xml
<v-switch disabled="{{true}}"></v-switch>
<v-switch value="{{true}}" disabled="{{true}}"></v-switch>
```

### 受控组件

```xml
<v-switch value="{{switchValue}}" bind:change="handleSwitchChange"></v-switch>
```

```javascript
Page({
  data: {
    switchValue: false
  },

  handleSwitchChange(event) {
    const { value } = event.detail;
    this.setData({
      switchValue: value
    });
    
    // 处理业务逻辑
    if (value) {
      console.log('开关已开启');
    } else {
      console.log('开关已关闭');
    }
  }
});
```

## API

### Properties

| 属性名 | 类型 | 默认值 | 说明 |
|--------|------|--------|------|
| value | Boolean | `false` | 开关状态，true为开启，false为关闭 |
| size | String | `'normal'` | 开关尺寸，可选值：`large`、`normal`、`small` |
| disabled | Boolean | `false` | 是否禁用开关 |

### Events

| 事件名 | 说明 | 回调参数 |
|--------|------|----------|
| change | 开关状态改变时触发 | `{value: boolean}` |

### Methods

组件支持通过 `wx://component-export` 行为暴露方法，可通过组件实例调用：

```javascript
// 获取组件实例
const switchComponent = this.selectComponent('#my-switch');

// 可用方法由组件内部定义
```

## 使用场景

### 1. 设置页面

```xml
<view class="setting-list">
  <view class="setting-item">
    <text class="setting-label">推送通知</text>
    <v-switch value="{{settings.notification}}" bind:change="onNotificationChange"></v-switch>
  </view>
  
  <view class="setting-item">
    <text class="setting-label">夜间模式</text>
    <v-switch value="{{settings.darkMode}}" bind:change="onDarkModeChange"></v-switch>
  </view>
  
  <view class="setting-item">
    <text class="setting-label">自动播放</text>
    <v-switch value="{{settings.autoPlay}}" bind:change="onAutoPlayChange"></v-switch>
  </view>
</view>
```

```javascript
Page({
  data: {
    settings: {
      notification: true,
      darkMode: false,
      autoPlay: true
    }
  },

  onNotificationChange(event) {
    this.setData({
      'settings.notification': event.detail.value
    });
    this.saveSettings();
  },

  onDarkModeChange(event) {
    const darkMode = event.detail.value;
    this.setData({
      'settings.darkMode': darkMode
    });
    
    // 应用主题
    if (darkMode) {
      this.applyDarkTheme();
    } else {
      this.applyLightTheme();
    }
  },

  saveSettings() {
    wx.setStorageSync('userSettings', this.data.settings);
  }
});
```

### 2. 商品属性选择

```xml
<view class="product-options">
  <view class="option-item">
    <text class="option-label">包邮服务</text>
    <v-switch 
      value="{{productOptions.freeShipping}}" 
      bind:change="onFreeShippingChange"
      disabled="{{!canChangeFreeShipping}}">
    </v-switch>
  </view>
  
  <view class="option-item">
    <text class="option-label">七天无理由退货</text>
    <v-switch value="{{productOptions.returnPolicy}}" bind:change="onReturnPolicyChange"></v-switch>
  </view>
</view>
```

### 3. 功能开关控制

```xml
<view class="feature-controls">
  <view class="control-group">
    <text class="control-title">高级功能</text>
    
    <view class="control-item">
      <view class="control-info">
        <text class="control-name">智能推荐</text>
        <text class="control-desc">根据您的使用习惯推荐内容</text>
      </view>
      <v-switch 
        size="small" 
        value="{{features.smartRecommend}}" 
        bind:change="onSmartRecommendChange">
      </v-switch>
    </view>
    
    <view class="control-item">
      <view class="control-info">
        <text class="control-name">位置服务</text>
        <text class="control-desc">提供基于位置的个性化服务</text>
      </view>
      <v-switch 
        size="small" 
        value="{{features.location}}" 
        bind:change="onLocationChange">
      </v-switch>
    </view>
  </view>
</view>
```

### 4. 表单字段

```xml
<form bind:submit="onSubmit">
  <view class="form-section">
    <view class="form-item">
      <label class="form-label">接收邮件通知</label>
      <v-switch name="emailNotification" value="{{formData.emailNotification}}" bind:change="onFieldChange"></v-switch>
    </view>
    
    <view class="form-item">
      <label class="form-label">公开个人资料</label>
      <v-switch name="publicProfile" value="{{formData.publicProfile}}" bind:change="onFieldChange"></v-switch>
    </view>
  </view>
  
  <button form-type="submit">保存设置</button>
</form>
```

```javascript
Page({
  data: {
    formData: {
      emailNotification: false,
      publicProfile: true
    }
  },

  onFieldChange(event) {
    const dataset = event.currentTarget.dataset;
    const name = event.currentTarget.dataset.name || event.target.dataset.name;
    const value = event.detail.value;
    
    this.setData({
      [`formData.${name}`]: value
    });
  },

  onSubmit(event) {
    const formData = event.detail.value;
    console.log('提交的表单数据:', formData);
  }
});
```

## 样式定制

```css
/* 开关容器样式 */
.switch-container {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 20rpx 0;
}

/* 设置项样式 */
.setting-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 32rpx 24rpx;
  border-bottom: 1rpx solid #f0f0f0;
}

.setting-label {
  font-size: 32rpx;
  color: #333;
}

/* 控制项样式 */
.control-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 24rpx 0;
}

.control-info {
  flex: 1;
  margin-right: 24rpx;
}

.control-name {
  display: block;
  font-size: 28rpx;
  color: #333;
  margin-bottom: 8rpx;
}

.control-desc {
  display: block;
  font-size: 24rpx;
  color: #999;
}
```

## 尺寸规格

| 尺寸 | 适用场景 | 建议用途 |
|------|----------|----------|
| large | 重要开关、主要功能 | 设置页面的主要开关 |
| normal | 常规开关、默认选择 | 普通的功能开关 |
| small | 次要开关、空间受限 | 列表中的开关、紧凑布局 |

## 节流机制

组件内置了200ms的节流机制，防止用户频繁点击导致的状态异常：

```javascript
// 内部实现参考
onSwitch: throttle(function() {
  // 开关逻辑
}, 200)
```

## 注意事项

1. 组件使用内置节流机制，连续点击会被自动限制频率
2. 禁用状态下点击无效，不会触发 `change` 事件
3. `size` 属性只接受预定义的值（large、normal、small）
4. 组件状态应该由外部控制，避免内部状态与外部状态不一致
5. 在表单中使用时，确保正确设置 `name` 属性

## 设计指导

- 开关的状态应该清晰明确，避免歧义
- 重要的开关使用larger尺寸以提高可操作性
- 禁用状态应该有明确的视觉反馈
- 开关的标签文本应该简洁明了
- 考虑用户的操作习惯，合理放置开关位置
