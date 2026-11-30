# Indexes 索引

## 概述

Indexes 是一个索引导航组件，提供字母索引或数字索引功能，常用于联系人列表、城市选择等场景。

## 特性

- 🔤 字母索引导航
- 🔢 数字索引支持  
- 📍 快速定位功能
- 🎯 触摸反馈
- 📱 适配小程序环境

## 引入

```json
{
  "usingComponents": {
    "v-indexes": "plugin://vitamin-plugins/indexes"
  }
}
```

## 基础用法

### 字母索引

```xml
<view class="page-container">
  <scroll-view scroll-y class="list-container" scroll-into-view="{{scrollIntoView}}">
    <view wx:for="{{indexData}}" wx:key="index" class="index-section">
      <view id="index-{{item.key}}" class="section-header">{{item.key}}</view>
      <view wx:for="{{item.items}}" wx:key="id" class="list-item">
        {{item.name}}
      </view>
    </view>
  </scroll-view>
  
  <v-indexes 
    indexes="{{indexList}}" 
    bind:select="onIndexSelect">
  </v-indexes>
</view>
```

```javascript
Page({
  data: {
    indexList: ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M', 'N', 'O', 'P', 'Q', 'R', 'S', 'T', 'U', 'V', 'W', 'X', 'Y', 'Z'],
    indexData: [],
    scrollIntoView: ''
  },

  onIndexSelect(event) {
    const { index } = event.detail;
    this.setData({
      scrollIntoView: `index-${index}`
    });
  }
});
```

## API

### Properties

| 属性名 | 类型 | 默认值 | 说明 |
|--------|------|--------|------|
| indexes | Array | `['A', 'B', 'C', ..., 'Z']` | 索引字符数组，可自定义索引内容 |
| hasTop | Boolean | `false` | 是否显示顶部返回按钮，用于快速回到列表顶部 |

### Events

| 事件名 | 说明 | 回调参数 |
|--------|------|----------|
| change | 索引改变时触发 | `{current: string, index: number}` |

### 完整示例

```xml
<!-- 带顶部按钮的索引 -->
<v-indexes 
  indexes="{{customIndexes}}" 
  hasTop="{{true}}"
  bind:change="onIndexChange">
</v-indexes>

<!-- 数字索引 -->
<v-indexes 
  indexes="{{numberIndexes}}" 
  bind:change="onNumberIndexChange">
</v-indexes>

<!-- 自定义索引 -->
<v-indexes 
  indexes="{{customIndexes}}" 
  bind:change="onCustomIndexChange">
</v-indexes>
```

```javascript
Page({
  data: {
    // 默认字母索引
    letterIndexes: ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M', 'N', 'O', 'P', 'Q', 'R', 'S', 'T', 'U', 'V', 'W', 'X', 'Y', 'Z'],
    
    // 数字索引
    numberIndexes: ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'],
    
    // 自定义索引
    customIndexes: ['热门', 'A', 'B', 'C', 'D', 'E', 'F', 'G'],
    
    scrollIntoView: ''
  },

  onIndexChange(event) {
    const { current, index } = event.detail;
    console.log('选中索引:', current, '位置:', index);
    
    // 根据索引滚动到对应位置
    this.setData({
      scrollIntoView: `section-${current}`
    });
  },

  onNumberIndexChange(event) {
    const { current } = event.detail;
    this.setData({
      scrollIntoView: `number-${current}`
    });
  },

  onCustomIndexChange(event) {
    const { current } = event.detail;
    if (current === '热门') {
      this.setData({
        scrollIntoView: 'hot-section'
      });
    } else {
      this.setData({
        scrollIntoView: `custom-${current}`
      });
    }
  }
});

## 使用场景

### 1. 联系人列表

```xml
<view class="contact-page">
  <scroll-view scroll-y class="contact-list" scroll-into-view="{{scrollIntoView}}">
    <view wx:for="{{contactGroups}}" wx:key="letter" class="contact-group">
      <view id="contact-{{item.letter}}" class="group-header">{{item.letter}}</view>
      <v-list-item 
        wx:for="{{item.contacts}}" 
        wx:key="id"
        image="{{item.avatar}}" 
        title="{{item.name}}" 
        desc="{{item.phone}}">
      </v-list-item>
    </view>
  </scroll-view>
  
  <v-indexes 
    indexes="{{contactIndexes}}" 
    bind:select="onContactIndexSelect">
  </v-indexes>
</view>
```

### 2. 城市选择

```xml
<view class="city-selector">
  <scroll-view scroll-y class="city-list" scroll-into-view="{{scrollIntoView}}">
    <view wx:for="{{cityGroups}}" wx:key="letter" class="city-group">
      <view id="city-{{item.letter}}" class="group-header">{{item.letter}}</view>
      <view class="city-items">
        <text 
          wx:for="{{item.cities}}" 
          wx:key="id" 
          class="city-item"
          bind:tap="selectCity"
          data-city="{{item}}">
          {{item.name}}
        </text>
      </view>
    </view>
  </scroll-view>
  
  <v-indexes 
    indexes="{{cityIndexes}}" 
    bind:select="onCityIndexSelect">
  </v-indexes>
</view>
```

## 样式变量

组件使用以下 CSS 类名进行样式控制：

- `.v-indexes` - 索引导航基础样式类
- `.v-indexes-top` - 顶部按钮样式类
- `.v-indexes-top.current` - 顶部按钮激活状态样式类
- `.v-indexes-text` - 索引文本样式类
- `.v-indexes-text.current` - 索引文本激活状态样式类
- `.v-indexes-bubble` - 索引气泡提示样式类
- `.v-indexes-top-icon` - 顶部图标样式类

## 注意事项

1. **定位方式**：组件通常需要绝对定位在页面右侧，确保不遮挡主要内容
2. **滚动联动**：需要配合 `scroll-view` 组件使用，通过 `scroll-into-view` 实现滚动定位
3. **索引数据**：`indexes` 数组的内容应与页面实际的分组数据对应
4. **触摸反馈**：组件支持触摸滑动选择，提供良好的交互体验
5. **顶部按钮**：`hasTop` 为 `true` 时会在索引顶部显示返回顶部按钮
6. **事件处理**：`change` 事件会在用户触摸或滑动索引时触发
7. **响应式适配**：组件会自动计算触摸位置，适配不同屏幕尺寸

## 设计指导

### 使用场景
- **联系人列表**：按姓名首字母分组的联系人快速导航
- **城市选择**：按首字母分组的城市列表导航
- **商品分类**：按分类首字母或数字的商品导航
- **内容索引**：长列表内容的快速定位导航

### 设计原则
- **直观性**：索引内容应该与列表分组保持一致
- **可达性**：索引应放置在用户容易触及的位置
- **反馈性**：提供清晰的视觉和触觉反馈
- **简洁性**：避免索引内容过于复杂或冗长

### 布局建议
- 通常固定在页面右侧，垂直居中显示
- 确保索引不遮挡重要内容
- 在有限的屏幕空间内合理分配索引项间距
- 考虑不同设备的触摸区域大小

### 交互体验
- 支持点击和滑动两种交互方式
- 提供即时的视觉反馈（气泡提示）
- 滚动动画应该流畅自然
- 避免误触，确保触摸区域合适

### 数据组织
- 确保索引与实际数据分组一一对应
- 对于空的分组，可以在索引中保留但在列表中不显示
- 考虑添加"热门"、"最近"等特殊分组
- 对于多语言场景，注意索引的本地化处理
