# Titlebar 标题栏

## 概述

Titlebar 是一个标题栏组件，用于页面顶部的标题显示和导航功能，支持返回按钮、自定义操作等。

## 特性

- 📄 页面标题显示
- ⬅️ 返回按钮支持
- 🎛️ 自定义操作按钮
- 🎨 可定制样式
- 📱 适配小程序环境

## 引入

```json
{
  "usingComponents": {
    "v-titlebar": "plugin://vitamin-plugins/titlebar"
  }
}
```

## 基础用法

### 基本标题栏

```xml
<v-titlebar title="页面标题"></v-titlebar>
```

### 带返回按钮

```xml
<v-titlebar title="页面标题" showBack="{{true}}" bind:back="goBack"></v-titlebar>
```

### 自定义操作

```xml
<v-titlebar title="页面标题">
  <view slot="right" class="title-actions">
    <v-icon name="search" bind:tap="onSearch"></v-icon>
    <v-icon name="more" bind:tap="onMore"></v-icon>
  </view>
</v-titlebar>
```

## 使用场景

### 1. 详情页标题栏

```xml
<v-titlebar 
  title="商品详情" 
  showBack="{{true}}" 
  bind:back="goBack">
  <view slot="right" class="actions">
    <v-icon name="share" bind:tap="onShare"></v-icon>
    <v-icon name="more" bind:tap="showMore"></v-icon>
  </view>
</v-titlebar>
```

### 2. 搜索页标题栏

```xml
<v-titlebar>
  <view slot="title" class="search-container">
    <v-input placeholder="搜索商品" bind:confirm="onSearch"></v-input>
  </view>
  <view slot="right">
    <text class="cancel-btn" bind:tap="goBack">取消</text>
  </view>
</v-titlebar>
```

## API

### Properties

| 属性 | 类型 | 默认值 | 必填 | 说明 |
|------|------|--------|------|------|
| mode | String | 'Light' | 否 | 背景模式，可选值：'Light'、'Dark' |
| type | String | 'Title' | 否 | 标题栏类型，可选值：'Title'、'Logo'、'Search' |
| title | String | '' | 否 | 页面标题文字（仅 type='Title' 时有效） |
| showHome | Boolean | false | 否 | 是否显示首页按钮 |
| canBack | Boolean | true | 否 | 是否可以返回（控制显示返回或首页按钮） |

### Type 类型说明

| 值 | 说明 |
|------|------|
| Title | 标题模式，显示文字标题 |
| Logo | Logo模式，显示品牌Logo |
| Search | 搜索模式，支持自定义标题区域内容 |

### Events

| 事件名 | 说明 | 参数 |
|--------|------|------|
| tapBack | 点击返回按钮时触发 | - |
| tapHome | 点击首页按钮时触发 | - |

### Slots

| 名称 | 说明 | 适用类型 |
|------|------|----------|
| title | 自定义标题区域内容 | Search |

### 使用示例

#### 完整功能演示

```xml
<!-- 标题模式 -->
<v-titlebar 
  mode="Light"
  type="Title"
  title="页面标题"
  showHome="{{true}}"
  canBack="{{true}}"
  bind:tapBack="onBack"
  bind:tapHome="onHome">
</v-titlebar>

<!-- Logo模式 -->
<v-titlebar 
  mode="Dark"
  type="Logo"
  canBack="{{false}}">
</v-titlebar>

<!-- 搜索模式 -->
<v-titlebar 
  type="Search"
  bind:tapBack="onBack">
  <view slot="title" class="search-bar">
    <v-input placeholder="搜索内容" bind:confirm="onSearch"></v-input>
  </view>
</v-titlebar>
```

```javascript
Page({
  onBack() {
    wx.navigateBack();
  },
  
  onHome() {
    wx.switchTab({
      url: '/pages/index/index'
    });
  },
  
  onSearch(e) {
    console.log('搜索内容:', e.detail.value);
  }
});
```

#### 不同模式对比

```xml
<view class="mode-demo">
  <!-- 浅色模式 -->
  <v-titlebar 
    mode="Light" 
    type="Title" 
    title="浅色模式">
  </v-titlebar>
  
  <!-- 深色模式 -->
  <v-titlebar 
    mode="Dark" 
    type="Title" 
    title="深色模式">
  </v-titlebar>
</view>
```

#### 不同类型演示

```xml
<!-- 标题类型 - 显示文字标题 -->
<v-titlebar 
  type="Title" 
  title="商品详情"
  canBack="{{true}}"
  showHome="{{true}}">
</v-titlebar>

<!-- Logo类型 - 显示品牌Logo -->
<v-titlebar 
  type="Logo"
  canBack="{{false}}">
</v-titlebar>

<!-- 搜索类型 - 自定义标题区域 -->
<v-titlebar 
  type="Search"
  bind:tapBack="goBack">
  <view slot="title" class="custom-search">
    <v-input 
      placeholder="请输入关键词" 
      bind:confirm="handleSearch">
    </v-input>
  </view>
</v-titlebar>
```

#### 导航控制演示

```xml
<!-- 可返回 + 显示首页 -->
<v-titlebar 
  title="详情页面"
  canBack="{{true}}"
  showHome="{{true}}"
  bind:tapBack="goBack"
  bind:tapHome="goHome">
</v-titlebar>

<!-- 只能回首页（首页或入口页） -->
<v-titlebar 
  title="首页"
  canBack="{{false}}"
  bind:tapHome="goHome">
</v-titlebar>

<!-- 只能返回（普通子页面） -->
<v-titlebar 
  title="子页面"
  canBack="{{true}}"
  showHome="{{false}}"
  bind:tapBack="goBack">
</v-titlebar>
```

#### 自定义搜索页

```xml
<v-titlebar 
  type="Search"
  mode="Light"
  bind:tapBack="cancelSearch">
  <view slot="title" class="search-container">
    <view class="search-input-wrapper">
      <v-icon name="search" class="search-icon"></v-icon>
      <input 
        class="search-input"
        placeholder="搜索商品、店铺"
        value="{{searchKeyword}}"
        bind:input="onSearchInput"
        bind:confirm="onSearchConfirm"
        focus="{{true}}" />
      <v-icon 
        wx:if="{{searchKeyword}}"
        name="close-circle"
        class="clear-icon"
        bind:tap="clearSearch">
      </v-icon>
    </view>
  </view>
</v-titlebar>
```

```javascript
Page({
  data: {
    searchKeyword: ''
  },
  
  onSearchInput(e) {
    this.setData({
      searchKeyword: e.detail.value
    });
  },
  
  onSearchConfirm(e) {
    const keyword = e.detail.value.trim();
    if (keyword) {
      this.performSearch(keyword);
    }
  },
  
  clearSearch() {
    this.setData({
      searchKeyword: ''
    });
  },
  
  cancelSearch() {
    wx.navigateBack();
  },
  
  performSearch(keyword) {
    console.log('执行搜索:', keyword);
    // 搜索逻辑
  }
});
```

#### 个人中心页面

```xml
<v-titlebar 
  type="Title"
  title="个人中心"
  canBack="{{false}}"
  bind:tapHome="goHome">
</v-titlebar>

<view class="profile-content">
  <!-- 个人信息内容 -->
</view>
```

#### 动态标题更新

```xml
<v-titlebar 
  type="Title"
  title="{{pageTitle}}"
  bind:tapBack="goBack">
</v-titlebar>
```

```javascript
Page({
  data: {
    pageTitle: '加载中...'
  },
  
  onLoad(options) {
    this.loadPageData(options.id);
  },
  
  loadPageData(id) {
    // 模拟数据加载
    setTimeout(() => {
      this.setData({
        pageTitle: `商品详情 - ID: ${id}`
      });
    }, 1000);
  }
});
```

## 样式变量

### 组件样式类
- `.titlebar` - 标题栏主容器
- `.titlebar-Light` - 浅色模式样式
- `.titlebar-Dark` - 深色模式样式
- `.titlebar-container` - 标题栏内容容器
- `.titlebar-container-Title` - 标题类型容器
- `.titlebar-container-Search` - 搜索类型容器
- `.titlebar-action` - 左侧操作区域
- `.titlebar-action-divider` - 操作按钮分隔线
- `.titlebar-logo` - Logo区域
- `.titlebar-title` - 标题区域
- `.titlebar-title-oneline` - 单行标题样式
- `.titlebar-slot` - 自定义内容区域

### 自适应布局
组件会自动适配小程序顶部安全区域和胶囊按钮位置：
- `margin-top`: 胶囊按钮的top值
- `height`: 胶囊按钮的height值
- `padding-left`: 根据胶囊按钮位置自动计算

## 自定义样式

```css
/* 自定义标题栏背景 */
.custom-titlebar .titlebar {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.custom-titlebar .titlebar-title-oneline {
  color: white;
  font-weight: 600;
}

/* 半透明标题栏 */
.transparent-titlebar .titlebar {
  background-color: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(10px);
}

/* 搜索页面样式 */
.search-container {
  flex: 1;
  padding: 0 24rpx;
}

.search-input-wrapper {
  display: flex;
  align-items: center;
  background-color: #f5f5f5;
  border-radius: 32rpx;
  padding: 16rpx 24rpx;
  height: 64rpx;
}

.search-icon {
  margin-right: 16rpx;
  color: #999;
}

.search-input {
  flex: 1;
  font-size: 28rpx;
  border: none;
  background: none;
  outline: none;
}

.clear-icon {
  margin-left: 16rpx;
  color: #999;
}

/* 自定义操作区域 */
.header-actions {
  position: absolute;
  right: 32rpx;
  top: 50%;
  transform: translateY(-50%);
  display: flex;
  align-items: center;
  gap: 24rpx;
  z-index: 10;
}

.header-actions .action-button {
  padding: 8rpx;
  color: #333;
}

/* 深色模式自定义 */
.dark-custom .titlebar-Dark {
  background-color: #1a1a1a;
  border-bottom: 1rpx solid #333;
}

.dark-custom .titlebar-title-oneline {
  color: #fff;
}

/* 品牌色标题栏 */
.brand-titlebar .titlebar {
  background-color: #1890ff;
}

.brand-titlebar .titlebar-title-oneline {
  color: white;
  font-weight: 500;
}

/* 渐变标题栏 */
.gradient-titlebar .titlebar {
  background: linear-gradient(90deg, #ff6b6b 0%, #ffd93d 100%);
}
```

## 注意事项

1. **自适应布局**：组件会自动适配小程序顶部安全区域，无需手动设置
2. **胶囊按钮**：组件会自动避开小程序胶囊按钮区域
3. **类型选择**：根据页面功能选择合适的type类型
4. **导航逻辑**：合理设置canBack和showHome属性
5. **事件处理**：必须监听tapBack和tapHome事件并实现相应的导航逻辑
6. **自定义内容**：Search类型时，标题区域完全自定义，需要自行处理样式
7. **模式切换**：Light/Dark模式会影响Logo显示和整体视觉效果

## 设计指导

### 使用场景选择

#### 首页/主页面
- 使用Logo类型突出品牌
- 设置canBack为false
- 不显示返回按钮，只显示首页按钮

```xml
<v-titlebar 
  type="Logo"
  mode="Light"
  canBack="{{false}}">
</v-titlebar>
```

#### 详情/内容页面
- 使用Title类型显示页面标题
- 设置canBack为true
- 可以同时显示返回和首页按钮

```xml
<v-titlebar 
  type="Title"
  title="{{pageTitle}}"
  canBack="{{true}}"
  showHome="{{true}}">
</v-titlebar>
```

#### 搜索页面
- 使用Search类型
- 自定义搜索输入框
- 通常只显示返回按钮

```xml
<v-titlebar 
  type="Search"
  canBack="{{true}}"
  bind:tapBack="cancelSearch">
  <view slot="title">
    <!-- 自定义搜索框 -->
  </view>
</v-titlebar>
```

### 导航逻辑设计

#### 页面层级管理
```javascript
// 页面导航工具类
const NavigationHelper = {
  // 判断是否可以返回
  canGoBack() {
    const pages = getCurrentPages();
    return pages.length > 1;
  },
  
  // 智能返回
  smartBack() {
    if (this.canGoBack()) {
      wx.navigateBack();
    } else {
      wx.switchTab({
        url: '/pages/index/index'
      });
    }
  },
  
  // 回到首页
  goHome() {
    wx.switchTab({
      url: '/pages/index/index'
    });
  }
};

Page({
  onLoad() {
    // 根据页面栈情况设置canBack
    this.setData({
      canBack: NavigationHelper.canGoBack()
    });
  },
  
  onBack() {
    NavigationHelper.smartBack();
  },
  
  onHome() {
    NavigationHelper.goHome();
  }
});
```

#### 页面状态管理
```javascript
Page({
  data: {
    titlebarConfig: {
      mode: 'Light',
      type: 'Title',
      title: '',
      canBack: true,
      showHome: false
    }
  },
  
  onLoad(options) {
    // 根据页面类型配置标题栏
    this.configureTitlebar(options);
  },
  
  configureTitlebar(options) {
    const { type } = options;
    let config = { ...this.data.titlebarConfig };
    
    switch (type) {
      case 'detail':
        config.title = '详情页';
        config.showHome = true;
        break;
      case 'search':
        config.type = 'Search';
        break;
      case 'home':
        config.type = 'Logo';
        config.canBack = false;
        break;
    }
    
    this.setData({ titlebarConfig: config });
  }
});
```

### 最佳实践

#### 响应式适配
```javascript
Page({
  onLoad() {
    // 监听主题变化
    wx.onThemeChange((result) => {
      this.setData({
        titlebarMode: result.theme === 'dark' ? 'Dark' : 'Light'
      });
    });
  }
});
```

#### 动态标题
```javascript
Page({
  data: {
    pageTitle: '加载中...'
  },
  
  async onLoad(options) {
    try {
      const data = await this.loadPageData(options.id);
      this.setData({
        pageTitle: data.title || '详情页'
      });
    } catch (error) {
      this.setData({
        pageTitle: '加载失败'
      });
    }
  }
});
```

#### 搜索功能优化
```javascript
Page({
  data: {
    searchKeyword: '',
    searchHistory: [],
    hotKeywords: []
  },
  
  onSearchInput: _.debounce(function(e) {
    const keyword = e.detail.value;
    if (keyword.length > 0) {
      this.getSuggestions(keyword);
    }
  }, 300),
  
  onSearchConfirm(e) {
    const keyword = e.detail.value.trim();
    if (keyword) {
      this.addToHistory(keyword);
      this.performSearch(keyword);
    }
  },
  
  addToHistory(keyword) {
    let history = this.data.searchHistory;
    history = history.filter(item => item !== keyword);
    history.unshift(keyword);
    history = history.slice(0, 10); // 只保留10条
    
    this.setData({ searchHistory: history });
    wx.setStorageSync('searchHistory', history);
  }
});
```

#### 性能优化
- 避免频繁的标题更新
- 合理使用缓存存储用户偏好设置
- 懒加载非关键的标题栏内容

#### 可访问性
- 为按钮添加合适的aria-label
- 确保颜色对比度符合标准
- 支持键盘导航（如果适用）
