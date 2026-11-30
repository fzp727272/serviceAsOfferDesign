# Typography 文字排版

## 概述

Typography 是一个文字排版组件，提供统一的文字样式规范，包括标题、正文、说明文字等不同层级的排版样式。

## 特性

- 📝 多种文字层级
- 🎨 统一的排版规范
- 📏 响应式字体大小
- 🌈 丰富的颜色选择
- 📱 适配小程序环境

## 引入

```json
{
  "usingComponents": {
    "v-typography": "plugin://vitamin-plugins/typography"
  }
}
```

## 基础用法

### 标题层级

```xml
<v-typography type="h1">一级标题</v-typography>
<v-typography type="h2">二级标题</v-typography>
<v-typography type="h3">三级标题</v-typography>
<v-typography type="h4">四级标题</v-typography>
```

### 正文样式

```xml
<v-typography type="body1">正文大号</v-typography>
<v-typography type="body2">正文常规</v-typography>
<v-typography type="caption">说明文字</v-typography>
```

### 不同颜色

```xml
<v-typography color="primary">主色文字</v-typography>
<v-typography color="secondary">次要文字</v-typography>
<v-typography color="error">错误文字</v-typography>
<v-typography color="success">成功文字</v-typography>
```

## 使用场景

### 1. 文章内容

```xml
<view class="article">
  <v-typography type="h1" class="article-title">{{article.title}}</v-typography>
  <v-typography type="caption" color="secondary" class="article-meta">
    {{article.author}} · {{article.publishTime}}
  </v-typography>
  <v-typography type="body1" class="article-content">{{article.content}}</v-typography>
</view>
```

### 2. 卡片内容

```xml
<view class="info-card">
  <v-typography type="h3" class="card-title">卡片标题</v-typography>
  <v-typography type="body2" class="card-desc">卡片描述信息</v-typography>
  <v-typography type="caption" color="secondary">附加说明</v-typography>
</view>
```

## API

### Properties

| 属性 | 类型 | 默认值 | 必填 | 说明 |
|------|------|--------|------|------|
| type | String | 'title' | 否 | 文字类型，可选值：'title'、'headerline'、'bodytext'、'auxiliary'、'auxiliary-text' |
| lang | String | 'cn' | 否 | 语言类型，可选值：'cn'、'en' |
| size | String | 'extral_large' | 否 | 字体大小，根据type不同有不同的可选值 |

### Type & Size 组合说明

#### title / headerline 类型
| Size 值 | 别名 | 说明 |
|---------|------|------|
| extral_large | 1 | 特大标题 |
| large | 2 | 大标题 |
| medium | 3 | 中等标题 |
| small_bold | 4 | 小标题（粗体） |
| small_medium | 5 | 小标题（中等） |
| small_regular | 6 | 小标题（常规） |

#### bodytext 类型
| Size 值 | 别名 | 说明 |
|---------|------|------|
| large_bold | 1 | 大正文（粗体） |
| large_regular | 2 | 大正文（常规） |
| medium_bold | 3 | 中等正文（粗体） |
| medium_medium | 4 | 中等正文（中等） |
| medium_regular | 5 | 中等正文（常规） |
| small_bold | 6 | 小正文（粗体） |
| small_medium | 7 | 小正文（中等） |
| small_regular | 8 | 小正文（常规） |

#### auxiliary / auxiliary-text 类型
| Size 值 | 别名 | 说明 |
|---------|------|------|
| medium_bold | 1 | 中等辅助文字（粗体） |
| medium_medium | 2 | 中等辅助文字（中等） |
| medium_regular | 3 | 中等辅助文字（常规） |
| small | 4 | 小辅助文字 |

### Slots

| 名称 | 说明 |
|------|------|
| default | 文字内容 |

### 使用示例

#### 完整功能演示

```xml
<!-- 中文标题 -->
<v-typography type="title" lang="cn" size="extral_large">
  特大中文标题
</v-typography>

<!-- 英文标题 -->
<v-typography type="title" lang="en" size="large">
  Large English Title
</v-typography>

<!-- 正文内容 -->
<v-typography type="bodytext" lang="cn" size="medium_regular">
  这是一段中等大小的正文内容
</v-typography>

<!-- 辅助文字 -->
<v-typography type="auxiliary" lang="cn" size="small">
  辅助说明文字
</v-typography>
```

#### 不同类型演示

```xml
<view class="typography-demo">
  <!-- 标题类型 -->
  <view class="demo-section">
    <text class="demo-label">标题类型 (title):</text>
    <v-typography type="title" size="extral_large">特大标题</v-typography>
    <v-typography type="title" size="large">大标题</v-typography>
    <v-typography type="title" size="medium">中等标题</v-typography>
    <v-typography type="title" size="small_bold">小标题粗体</v-typography>
    <v-typography type="title" size="small_medium">小标题中等</v-typography>
    <v-typography type="title" size="small_regular">小标题常规</v-typography>
  </view>
  
  <!-- 正文类型 -->
  <view class="demo-section">
    <text class="demo-label">正文类型 (bodytext):</text>
    <v-typography type="bodytext" size="large_bold">大正文粗体</v-typography>
    <v-typography type="bodytext" size="large_regular">大正文常规</v-typography>
    <v-typography type="bodytext" size="medium_bold">中等正文粗体</v-typography>
    <v-typography type="bodytext" size="medium_medium">中等正文中等</v-typography>
    <v-typography type="bodytext" size="medium_regular">中等正文常规</v-typography>
    <v-typography type="bodytext" size="small_bold">小正文粗体</v-typography>
    <v-typography type="bodytext" size="small_medium">小正文中等</v-typography>
    <v-typography type="bodytext" size="small_regular">小正文常规</v-typography>
  </view>
  
  <!-- 辅助文字类型 -->
  <view class="demo-section">
    <text class="demo-label">辅助文字类型 (auxiliary):</text>
    <v-typography type="auxiliary" size="medium_bold">中等辅助粗体</v-typography>
    <v-typography type="auxiliary" size="medium_medium">中等辅助中等</v-typography>
    <v-typography type="auxiliary" size="medium_regular">中等辅助常规</v-typography>
    <v-typography type="auxiliary" size="small">小辅助文字</v-typography>
  </view>
</view>
```

#### 中英文对比

```xml
<view class="lang-demo">
  <!-- 中文 -->
  <view class="lang-section">
    <text class="section-title">中文 (cn):</text>
    <v-typography type="title" lang="cn" size="large">中文大标题</v-typography>
    <v-typography type="bodytext" lang="cn" size="medium_regular">
      这是一段中文正文内容，展示中文字体的排版效果。
    </v-typography>
    <v-typography type="auxiliary" lang="cn" size="small">
      中文辅助说明文字
    </v-typography>
  </view>
  
  <!-- 英文 -->
  <view class="lang-section">
    <text class="section-title">英文 (en):</text>
    <v-typography type="title" lang="en" size="large">English Large Title</v-typography>
    <v-typography type="bodytext" lang="en" size="medium_regular">
      This is an English body text content, showing the typography effect of English fonts.
    </v-typography>
    <v-typography type="auxiliary" lang="en" size="small">
      English auxiliary text
    </v-typography>
  </view>
</view>
```

#### 数字别名使用

```xml
<!-- 使用数字别名 -->
<v-typography type="title" size="1">标题1（特大）</v-typography>
<v-typography type="title" size="2">标题2（大）</v-typography>
<v-typography type="title" size="3">标题3（中等）</v-typography>

<v-typography type="bodytext" size="1">正文1（大粗体）</v-typography>
<v-typography type="bodytext" size="2">正文2（大常规）</v-typography>
<v-typography type="bodytext" size="5">正文5（中等常规）</v-typography>

<v-typography type="auxiliary" size="1">辅助1（中等粗体）</v-typography>
<v-typography type="auxiliary" size="4">辅助4（小）</v-typography>
```

#### 文章排版应用

```xml
<article class="article-content">
  <!-- 文章标题 -->
  <v-typography type="title" size="extral_large" class="article-title">
    {{article.title}}
  </v-typography>
  
  <!-- 文章元信息 -->
  <view class="article-meta">
    <v-typography type="auxiliary" size="medium_regular" class="meta-info">
      作者：{{article.author}}
    </v-typography>
    <v-typography type="auxiliary" size="small" class="meta-time">
      {{article.publishTime}}
    </v-typography>
  </view>
  
  <!-- 文章摘要 -->
  <v-typography type="bodytext" size="medium_medium" class="article-summary">
    {{article.summary}}
  </v-typography>
  
  <!-- 文章内容 -->
  <view class="article-body">
    <v-typography type="title" size="medium" class="section-title">
      第一章 开始
    </v-typography>
    <v-typography type="bodytext" size="medium_regular" class="paragraph">
      {{article.content}}
    </v-typography>
    
    <!-- 子标题 -->
    <v-typography type="title" size="small_bold" class="subsection-title">
      1.1 基础概念
    </v-typography>
    <v-typography type="bodytext" size="medium_regular" class="paragraph">
      {{article.sectionContent}}
    </v-typography>
  </view>
  
  <!-- 注释 -->
  <v-typography type="auxiliary" size="small" class="article-note">
    * 注：本文内容仅供参考
  </v-typography>
</article>
```

#### 产品信息展示

```xml
<view class="product-info">
  <!-- 产品名称 -->
  <v-typography type="title" size="large" class="product-name">
    {{product.name}}
  </v-typography>
  
  <!-- 产品价格 -->
  <view class="price-section">
    <v-typography type="title" size="medium" class="current-price">
      ¥{{product.currentPrice}}
    </v-typography>
    <v-typography type="auxiliary" size="small" class="original-price">
      原价：¥{{product.originalPrice}}
    </v-typography>
  </view>
  
  <!-- 产品描述 -->
  <v-typography type="bodytext" size="medium_regular" class="product-desc">
    {{product.description}}
  </v-typography>
  
  <!-- 规格信息 -->
  <view class="specs-section">
    <v-typography type="title" size="small_bold" class="specs-title">
      产品规格
    </v-typography>
    <view wx:for="{{product.specs}}" wx:key="index" class="spec-item">
      <v-typography type="bodytext" size="small_medium" class="spec-label">
        {{item.label}}:
      </v-typography>
      <v-typography type="bodytext" size="small_regular" class="spec-value">
        {{item.value}}
      </v-typography>
    </view>
  </view>
  
  <!-- 免责声明 -->
  <v-typography type="auxiliary" size="small" class="disclaimer">
    以上信息仅供参考，具体以实物为准
  </v-typography>
</view>
```

#### 表单标签应用

```xml
<form class="user-form">
  <view class="form-group">
    <v-typography type="bodytext" size="medium_bold" class="form-label">
      用户名 *
    </v-typography>
    <input class="form-input" placeholder="请输入用户名" />
    <v-typography type="auxiliary" size="small" class="form-hint">
      用户名长度为3-20个字符
    </v-typography>
  </view>
  
  <view class="form-group">
    <v-typography type="bodytext" size="medium_bold" class="form-label">
      邮箱地址
    </v-typography>
    <input class="form-input" placeholder="请输入邮箱" />
    <v-typography type="auxiliary" size="small" class="form-error">
      请输入有效的邮箱地址
    </v-typography>
  </view>
  
  <view class="form-actions">
    <button class="submit-btn">
      <v-typography type="bodytext" size="medium_medium">
        提交
      </v-typography>
    </button>
  </view>
</form>
```

## 样式变量

### 组件样式类
- `.v-typography` - 组件主容器
- `.v-typography.title-cn-*` - 中文标题样式
- `.v-typography.title-en-*` - 英文标题样式
- `.v-typography.headerline-cn-*` - 中文标题行样式
- `.v-typography.headerline-en-*` - 英文标题行样式
- `.v-typography.bodytext-cn-*` - 中文正文样式
- `.v-typography.bodytext-en-*` - 英文正文样式
- `.v-typography.auxiliary-cn-*` - 中文辅助文字样式
- `.v-typography.auxiliary-en-*` - 英文辅助文字样式
- `.v-typography.auxiliary-text-cn-*` - 中文辅助文本样式
- `.v-typography.auxiliary-text-en-*` - 英文辅助文本样式

### 语义化尺寸系统

#### 标题层级 (title/headerline)
- **extral_large (1)**: 特大标题，用于页面主标题
- **large (2)**: 大标题，用于章节标题
- **medium (3)**: 中等标题，用于小节标题
- **small_bold (4)**: 小标题粗体，用于段落标题
- **small_medium (5)**: 小标题中等，用于子段落标题
- **small_regular (6)**: 小标题常规，用于最小层级标题

#### 正文层级 (bodytext)
- **large_bold (1)**: 大正文粗体，用于重要内容强调
- **large_regular (2)**: 大正文常规，用于主要内容
- **medium_bold (3)**: 中等正文粗体，用于内容强调
- **medium_medium (4)**: 中等正文中等，用于一般内容
- **medium_regular (5)**: 中等正文常规，用于标准正文
- **small_bold (6)**: 小正文粗体，用于小字强调
- **small_medium (7)**: 小正文中等，用于次要内容
- **small_regular (8)**: 小正文常规，用于最小正文

#### 辅助文字层级 (auxiliary)
- **medium_bold (1)**: 中等辅助粗体，用于重要提示
- **medium_medium (2)**: 中等辅助中等，用于一般提示
- **medium_regular (3)**: 中等辅助常规，用于标准说明
- **small (4)**: 小辅助文字，用于次要说明

## 自定义样式

```css
/* 自定义颜色 */
.custom-color .v-typography {
  color: #1890ff;
}

.success-text .v-typography {
  color: #52c41a;
}

.error-text .v-typography {
  color: #ff4d4f;
}

.warning-text .v-typography {
  color: #faad14;
}

/* 自定义行高 */
.custom-line-height .v-typography {
  line-height: 1.8;
}

/* 文字对齐 */
.text-center .v-typography {
  text-align: center;
}

.text-right .v-typography {
  text-align: right;
}

.text-justify .v-typography {
  text-align: justify;
}

/* 文字装饰 */
.text-underline .v-typography {
  text-decoration: underline;
}

.text-strikethrough .v-typography {
  text-decoration: line-through;
}

/* 文字阴影 */
.text-shadow .v-typography {
  text-shadow: 2rpx 2rpx 4rpx rgba(0, 0, 0, 0.1);
}

/* 渐变文字 */
.gradient-text .v-typography {
  background: linear-gradient(45deg, #667eea, #764ba2);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

/* 响应式字体 */
@media (max-width: 375px) {
  .responsive-text .v-typography.title-cn-extral_large {
    font-size: 48rpx !important;
  }
}

/* 字间距调整 */
.letter-spacing .v-typography {
  letter-spacing: 2rpx;
}

/* 单行省略 */
.ellipsis .v-typography {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

/* 多行省略 */
.ellipsis-2 .v-typography {
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  overflow: hidden;
}

.ellipsis-3 .v-typography {
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 3;
  overflow: hidden;
}
```

## 注意事项

1. **语言选择**：根据内容语言选择合适的 `lang` 属性，影响字体渲染
2. **类型层级**：遵循设计系统的层级规范，保持视觉一致性
3. **尺寸选择**：根据内容重要性和页面层级选择合适的 `size`
4. **别名使用**：数字别名和语义化名称可以混用，建议使用语义化名称
5. **嵌套使用**：避免在 typography 组件内嵌套其他 typography 组件
6. **性能考虑**：大量文本内容时考虑使用原生 text 组件
7. **可访问性**：为重要文本添加合适的语义标签

## 设计指导

### 文字层级原则

#### 信息层级
- **主标题**: 使用 title + extral_large，传达页面主要信息
- **章节标题**: 使用 title + large，组织内容结构
- **段落标题**: 使用 title + medium/small_bold，细分内容
- **正文内容**: 使用 bodytext + medium_regular，承载主要信息
- **辅助说明**: 使用 auxiliary + small，提供补充信息

#### 视觉对比
```xml
<!-- 良好的层级对比 -->
<view class="good-hierarchy">
  <v-typography type="title" size="large">主要标题</v-typography>
  <v-typography type="bodytext" size="medium_regular">正文内容</v-typography>
  <v-typography type="auxiliary" size="small">辅助说明</v-typography>
</view>

<!-- 避免层级混乱 -->
<view class="bad-hierarchy">
  <v-typography type="title" size="small_regular">标题</v-typography>
  <v-typography type="bodytext" size="large_bold">正文</v-typography>
  <v-typography type="auxiliary" size="medium_bold">说明</v-typography>
</view>
```

### 使用场景指导

#### 文章页面
- **文章标题**: title + extral_large
- **章节标题**: title + large
- **子标题**: title + medium
- **正文段落**: bodytext + medium_regular
- **引用文字**: bodytext + medium_medium + 斜体样式
- **图片说明**: auxiliary + small
- **版权信息**: auxiliary + small

#### 商品页面
- **商品名称**: title + large
- **价格信息**: title + medium (主价格) + auxiliary + small (原价)
- **商品描述**: bodytext + medium_regular
- **规格信息**: bodytext + small_medium (标签) + small_regular (值)
- **用户评价**: bodytext + small_regular
- **免责声明**: auxiliary + small

#### 表单页面
- **表单标题**: title + large
- **字段标签**: bodytext + medium_bold
- **输入提示**: auxiliary + medium_regular
- **错误信息**: auxiliary + small + 错误色
- **帮助文字**: auxiliary + small

### 多语言适配

#### 中英文差异
```xml
<!-- 中文内容 -->
<v-typography type="title" lang="cn" size="large">
  中文标题使用中文字体
</v-typography>

<!-- 英文内容 -->
<v-typography type="title" lang="en" size="large">
  English Title Uses English Font
</v-typography>

<!-- 混合内容 -->
<v-typography type="bodytext" lang="cn" size="medium_regular">
  这是包含 English words 的混合内容
</v-typography>
```

#### 语言切换
```javascript
Page({
  data: {
    currentLang: 'cn',
    content: {
      cn: {
        title: '中文标题',
        content: '中文内容'
      },
      en: {
        title: 'English Title',
        content: 'English Content'
      }
    }
  },
  
  switchLanguage(lang) {
    this.setData({ currentLang: lang });
  }
});
```

### 最佳实践

#### 组件化封装
```javascript
// 封装标准文字组件
Component({
  properties: {
    level: String, // 'h1', 'h2', 'body', 'caption'
    color: String,
    align: String
  },
  
  data: {
    typeMap: {
      'h1': { type: 'title', size: 'extral_large' },
      'h2': { type: 'title', size: 'large' },
      'h3': { type: 'title', size: 'medium' },
      'body': { type: 'bodytext', size: 'medium_regular' },
      'caption': { type: 'auxiliary', size: 'small' }
    }
  }
});
```

#### 主题适配
```javascript
Page({
  data: {
    isDarkMode: false
  },
  
  onLoad() {
    // 监听主题变化
    wx.onThemeChange((res) => {
      this.setData({ isDarkMode: res.theme === 'dark' });
    });
  }
});
```

#### 可访问性增强
```xml
<!-- 为标题添加语义 -->
<v-typography 
  type="title" 
  size="large"
  role="heading"
  aria-level="1">
  页面主标题
</v-typography>

<!-- 为重要文本添加标识 -->
<v-typography 
  type="bodytext" 
  size="medium_bold"
  aria-label="重要提示">
  重要信息内容
</v-typography>
```

#### 性能优化
- 避免过度嵌套 typography 组件
- 大量静态文本考虑使用原生 text 标签
- 合理使用缓存减少重复渲染
- 按需加载不同语言的字体资源
