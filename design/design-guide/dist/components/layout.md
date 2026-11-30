# Layout 页面布局

## 概述

Layout 是一个全功能的页面布局组件，提供了完整的页面结构，包括标题栏、可滚动内容区域、下拉刷新、上拉加载、回到顶部等功能。适用于大多数页面的快速搭建。

## 特性

- 📱 完整的页面布局结构
- 🎯 内置标题栏组件
- 🔄 支持下拉刷新功能
- 📜 支持上拉加载更多
- 🔝 支持回到顶部按钮
- 🎨 可自定义页面和内容区域背景色
- 📍 支持悬浮透明标题栏
- 🎭 支持多个插槽位置
- 🛡️ 支持安全区域适配

## 引入

```json
{
  "usingComponents": {
    "v-layout": "plugin://vitamin-plugins/layout"
  }
}
```

## 基础用法

### 简单页面

```xml
<v-layout title="页面标题">
  <view slot="body">
    <text>页面内容</text>
  </view>
</v-layout>
```

### 不同标题栏类型

```xml
<!-- 标题模式（默认） -->
<v-layout titleBarType="Title" title="页面标题">
  <view slot="body">
    <text>标题模式页面</text>
  </view>
</v-layout>

<!-- Logo模式 -->
<v-layout titleBarType="Logo">
  <view slot="body">
    <text>Logo模式页面</text>
  </view>
</v-layout>

<!-- 搜索模式 -->
<v-layout titleBarType="Search">
  <view slot="header">
    <input placeholder="搜索内容" class="search-input" />
  </view>
  <view slot="body">
    <text>搜索模式页面</text>
  </view>
</v-layout>
```

### 带下拉刷新

```xml
<v-layout 
  title="列表页面" 
  enableRefresher="{{true}}"
  pullDownFetching="{{refreshing}}"
  bind:pullDownRefresh="onRefresh"
>
  <view slot="body">
    <block wx:for="{{list}}" wx:key="id">
      <view>{{item.name}}</view>
    </block>
  </view>
</v-layout>
```

### 带上拉加载

```xml
<v-layout 
  title="列表页面"
  enableListEndFetching="{{true}}"
  listEndFetching="{{loading}}"
  bind:onReachBottom="loadMore"
>
  <view slot="body">
    <block wx:for="{{list}}" wx:key="id">
      <view>{{item.name}}</view>
    </block>
  </view>
</v-layout>
```

### 悬浮透明标题栏

```xml
<v-layout 
  title="透明标题" 
  transportHeader="{{true}}"
  titleBarMode="Dark"
>
  <view slot="body">
    <image src="banner.jpg" style="width: 100%; height: 400rpx;"></image>
    <view>内容区域</view>
  </view>
</v-layout>
```

### 完整功能示例

```xml
<v-layout 
  title="完整示例"
  pageBackground="#f5f5f5"
  bodyBackground="#ffffff"
  enableRefresher="{{true}}"
  pullDownFetching="{{refreshing}}"
  enableListEndFetching="{{true}}"
  listEndFetching="{{loading}}"
  isShowBackTop="{{true}}"
  backTopVisibilityHeight="{{400}}"
  bind:pullDownRefresh="onRefresh"
  bind:onReachBottom="loadMore"
  bind:onScroll="onScroll"
>
  <view slot="header">
    <text>自定义标题内容</text>
  </view>
  
  <view slot="nav">
    <view class="nav-bar">导航栏</view>
  </view>
  
  <view slot="body">
    <view class="content">
      <text>主要内容区域</text>
    </view>
  </view>
  
  <view slot="fixbar">
    <button>悬浮按钮</button>
  </view>
  
  <view slot="footer">
    <text>页面底部</text>
  </view>
  
  <view slot="popup">
    <view>弹出层内容</view>
  </view>
  
  <view slot="coverall">
    <view>覆盖层内容</view>
  </view>
</v-layout>
```

## API

### Properties

| 属性名 | 类型 | 默认值 | 说明 |
|--------|------|-------|------|
| pageBackground | String | '#eee' | 页面背景色 |
| bodyBackground | String | '#fff' | 页面body区域背景色 |
| titleBarType | String | 'Title' | 标题栏类型，可选值：`Title`（标题模式）、`Logo`（Logo模式）、`Search`（搜索模式） |
| titleBarMode | String | 'Light' | 标题栏模式：Light、Dark |
| title | String | '' | 页面标题 |
| transportHeader | Boolean | false | 头部是否悬浮并透明 |
| custonReturn | Boolean | false | 是否自定义返回逻辑 |
| mustShowHome | Boolean | false | 是否必须显示首页按钮 |
| enhanced | Boolean | true | 是否开启增强模式 |
| enableRefresher | Boolean | false | 是否启用下拉刷新 |
| pullDownFetching | Boolean | false | 下拉刷新状态 |
| enableListEndFetching | Boolean | false | 是否启用上拉加载 |
| listEndFetching | Boolean | false | 上拉加载状态 |
| scrollTop | Number | 0 | 滚动位置 |
| isShowBackTop | Boolean | false | 是否显示回到顶部按钮 |
| backTopVisibilityHeight | Number | 400 | 回到顶部按钮显示的滚动高度阈值 |

### Events

| 事件名 | 说明 | 回调参数 |
|--------|------|----------|
| tapBack | 点击返回按钮时触发（当 custonReturn 为 true 时） | - |
| pullDownRefresh | 下拉刷新时触发 | - |
| onReachBottom | 上拉加载时触发 | - |
| onScroll | 滚动时触发 | { scrollTop, scrollLeft, scrollHeight, scrollWidth, deltaX, deltaY } |

### Slots

| 插槽名 | 说明 |
|--------|------|
| header | 自定义标题内容，会替换默认标题 |
| nav | 导航栏区域，位于标题栏下方 |
| body | 主要内容区域 |
| fixbar | 固定悬浮栏，通常用于放置悬浮按钮 |
| footer | 页面底部区域 |
| popup | 弹出层内容 |
| coverall | 覆盖层内容，层级最高 |

### Methods

| 方法名 | 说明 | 参数 |
|--------|------|------|
| scrollTo | 滚动到指定位置 | (top: number, duration?: number) |
| getScrollTop | 获取当前滚动位置 | - |
| goBack | 返回上一页 | - |
| goHome | 返回首页 | - |
| goTop | 回到顶部 | - |

## 使用指南

### 标题栏类型

Layout 组件支持三种不同的标题栏类型：

#### Title 模式（默认）
- 显示文字标题，通过 `title` 属性设置
- 适用于大多数常规页面
- 左侧显示返回/首页图标，右侧预留胶囊按钮位置

#### Logo 模式
- 显示品牌 Logo，自动根据 `titleBarMode` 选择合适的 Logo 样式
- 适用于首页、品牌展示页等场景
- `titleBarMode="Light"` 时显示普通 Logo，`titleBarMode="Dark"` 时显示白色 Logo

#### Search 模式
- 提供自定义搜索区域，通过 `header` 插槽自定义搜索框
- 适用于搜索页面、商品列表页等
- 左侧保留返回/首页图标，中间区域可完全自定义

```xml
<!-- 搜索模式示例 -->
<v-layout titleBarType="Search" titleBarMode="Light">
  <view slot="header" class="search-bar">
    <input 
      placeholder="搜索商品" 
      class="search-input"
      bind:input="onSearchInput"
      bind:confirm="onSearchConfirm" />
    <button class="search-btn" bind:tap="onSearch">搜索</button>
  </view>
  <view slot="body">
    <!-- 搜索结果内容 -->
  </view>
</v-layout>
```

### 页面生命周期

Layout 组件会自动处理页面的显示状态，包括：
- 自动检测是否可以返回（页面栈深度 > 1）
- 页面显示时更新返回按钮状态

### 下拉刷新

1. 设置 `enableRefresher="{{true}}"` 启用下拉刷新
2. 通过 `pullDownFetching` 控制刷新状态
3. 监听 `pullDownRefresh` 事件处理刷新逻辑
4. 刷新完成后设置 `pullDownFetching="{{false}}"`

```javascript
Page({
  data: {
    refreshing: false,
    list: []
  },
  
  onRefresh() {
    this.setData({ refreshing: true });
    
    // 模拟异步加载
    setTimeout(() => {
      this.setData({ 
        refreshing: false,
        list: [] // 新数据
      });
    }, 2000);
  }
});
```

### 上拉加载

1. 设置 `enableListEndFetching="{{true}}"` 启用上拉加载
2. 通过 `listEndFetching` 控制加载状态
3. 监听 `onReachBottom` 事件处理加载逻辑
4. 加载完成后设置 `listEndFetching="{{false}}"`

```javascript
Page({
  data: {
    loading: false,
    list: [],
    page: 1
  },
  
  loadMore() {
    if (this.data.loading) return;
    
    this.setData({ loading: true });
    
    // 模拟异步加载
    setTimeout(() => {
      this.setData({ 
        loading: false,
        page: this.data.page + 1,
        list: [...this.data.list, ...newData]
      });
    }, 1500);
  }
});
```

### 回到顶部

1. 设置 `isShowBackTop="{{true}}"` 启用回到顶部功能
2. 可通过 `backTopVisibilityHeight` 设置显示阈值（默认400px）
3. 组件会自动在右下角显示回到顶部按钮

### 悬浮透明标题栏

设置 `transportHeader="{{true}}"` 可实现悬浮透明效果，适合：
- 商品详情页的轮播图
- 文章详情页的封面图
- 个人中心页的头像背景

建议配合 `titleBarMode="Dark"` 使用以确保文字可见性。

## 注意事项

1. **安全区域**：组件已自动处理底部安全区域适配
2. **层级关系**：coverall > popup > fixbar > 其他内容
3. **滚动性能**：启用 enhanced 模式可获得更好的滚动体验
4. **内存管理**：页面销毁时会自动清理定时器和事件监听

## 常见问题

### Q: 如何自定义返回逻辑？
A: 设置 `custonReturn="{{true}}"` 并监听 `tapBack` 事件。

### Q: 下拉刷新没有触发？
A: 确保设置了 `enableRefresher="{{true}}"` 并正确监听 `pullDownRefresh` 事件。

### Q: 回到顶部按钮不显示？
A: 检查是否设置了 `isShowBackTop="{{true}}"` 并确保页面有足够的滚动高度。

### Q: 如何调整标题栏样式？
A: 可以通过以下方式调整：
- `titleBarType`：选择标题栏类型（Title/Logo/Search）
- `titleBarMode`：设置颜色模式（Light/Dark）
- 使用 `header` 插槽完全自定义标题内容

### Q: Search 模式下如何自定义搜索框？
A: 在 Search 模式下，使用 `header` 插槽可以完全自定义搜索区域的内容和样式。

### Q: Logo 模式下可以自定义 Logo 吗？
A: Logo 模式使用内置的品牌 Logo 组件，如需完全自定义可以使用 Search 模式配合 `header` 插槽。
