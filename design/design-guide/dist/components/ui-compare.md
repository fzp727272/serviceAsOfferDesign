# UI Compare 界面对比

## 概述

UI Compare 是一个界面对比组件，用于展示不同版本或状态的界面差异，常用于A/B测试、版本对比等场景。

## 特性

- 📊 并排对比显示
- 🔄 切换对比模式
- 📱 适配小程序环境
- 🎨 可自定义样式

## 引入

```json
{
  "usingComponents": {
    "v-ui-compare": "plugin://vitamin-plugins/ui-compare"
  }
}
```

## 基础用法

### 基本对比

```xml
<v-ui-compare>
  <view slot="left" class="version-a">
    <text>版本 A</text>
    <!-- 版本A的内容 -->
  </view>
  <view slot="right" class="version-b">
    <text>版本 B</text>
    <!-- 版本B的内容 -->
  </view>
</v-ui-compare>
```

### 对比模式

```xml
<v-ui-compare mode="{{compareMode}}" bind:modeChange="onModeChange">
  <view slot="left">左侧内容</view>
  <view slot="right">右侧内容</view>
</v-ui-compare>
```

## 使用场景

### 1. 设计稿对比

```xml
<view class="design-compare">
  <v-ui-compare>
    <view slot="left" class="design-version">
      <image src="{{designA}}" class="design-image"></image>
      <text class="version-label">设计稿 A</text>
    </view>
    <view slot="right" class="design-version">
      <image src="{{designB}}" class="design-image"></image>
      <text class="version-label">设计稿 B</text>
    </view>
  </v-ui-compare>
</view>
```

### 2. 功能对比

```xml
<view class="feature-compare">
  <v-ui-compare>
    <view slot="left" class="feature-list">
      <text class="title">基础版</text>
      <view wx:for="{{basicFeatures}}" wx:key="index" class="feature-item">
        {{item}}
      </view>
    </view>
    <view slot="right" class="feature-list">
      <text class="title">高级版</text>
      <view wx:for="{{premiumFeatures}}" wx:key="index" class="feature-item">
        {{item}}
      </view>
    </view>
  </v-ui-compare>
</view>
```
