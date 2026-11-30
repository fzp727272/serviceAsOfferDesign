# Vitamin Plugins 组件 API 文档

## 概述

本文档提供了 Vitamin Plugins 微信小程序组件库的完整 API 参考。每个组件都包含详细的属性、方法、事件和使用示例。

## 组件分类

### 🎛️ 交互组件

| 组件名称 | 说明 | 文档链接 |
|---------|------|----------|
| Button | 按钮组件，支持多种样式和状态 | [查看文档](./components/button.md) |
| Checkbox | 复选框组件，支持单选和多选模式 | [查看文档](./components/checkbox.md) |
| Design Link | 设计链接组件，基于 Figma 设计系统 | [查看文档](./components/design-link.md) |
| Input | 输入框组件，支持多种输入类型和验证 | [查看文档](./components/input.md) |
| Switch | 开关组件，用于切换状态 | [查看文档](./components/switch.md) |
| Time Range Picker | 时间范围选择器，支持过去或未来范围限制 | [查看文档](./components/time-range-picker.md) |
| Quantity Stepper | 数量步进器，用于数值增减操作 | [查看文档](./components/quantity-stepper.md) |
| Rating | 评分组件，支持星级评分和自定义描述 | [查看文档](./components/rating.md) |

### 📋 展示组件

| 组件名称 | 说明 | 文档链接 |
|---------|------|----------|
| Badge | 徽章组件，用于显示数字或状态 | [查看文档](./components/badge.md) |
| Coupon | 优惠券组件，展示优惠信息 | [查看文档](./components/coupon.md) |
| Divider | 分割线组件，用于内容分割 | [查看文档](./components/divider.md) |
| Empty | 空状态组件，展示无数据状态 | [查看文档](./components/empty.md) |
| Icon | 图标组件，提供丰富的图标库 | [查看文档](./components/icon.md) |
| Loading | 加载组件，显示加载状态 | [查看文档](./components/loading.md) |
| Logo | 标志组件，展示品牌标识 | [查看文档](./components/logo.md) |
| Price | 价格组件，格式化价格显示 | [查看文档](./components/price.md) |
| Sticker | 贴纸组件，装饰性标签元素 | [查看文档](./components/sticker.md) |
| Tag | 标签组件，用于分类和标记 | [查看文档](./components/tag.md) |
| Typography | 排版组件，提供语义化文本样式 | [查看文档](./components/typography.md) |

### 🗂️ 布局组件

| 组件名称 | 说明 | 文档链接 |
|---------|------|----------|
| Grid | 栅格组件，用于页面布局 | [查看文档](./components/grid.md) |
| Layout | 布局组件，提供页面结构 | [查看文档](./components/layout.md) |
| List Item | 列表项组件，用于列表展示 | [查看文档](./components/list-item.md) |

### 🚀 导航组件

| 组件名称 | 说明 | 文档链接 |
|---------|------|----------|
| Backtop | 回到顶部组件，快速返回页面顶部 | [查看文档](./components/backtop.md) |
| Indexes | 索引组件，提供快速定位功能 | [查看文档](./components/indexes.md) |
| Tabs | 标签页组件，用于内容切换 | [查看文档](./components/tabs.md) |
| Titlebar | 标题栏组件，页面顶部导航 | [查看文档](./components/titlebar.md) |

### 💬 反馈组件

| 组件名称 | 说明 | 文档链接 |
|---------|------|----------|
| Overlay | 遮罩层组件，用于模态框和弹出层 | [查看文档](./components/overlay.md) |
| Popup | 弹出层组件，模态框和提示框 | [查看文档](./components/popup.md) |
| Tips | 提示组件，悬浮提示和说明 | [查看文档](./components/tips.md) |

### 🎨 辅助组件

| 组件名称 | 说明 | 文档链接 |
|---------|------|----------|
| Scrollbar | 滚动条组件，自定义滚动样式 | [查看文档](./components/scrollbar.md) |
| Swiper Indicator | 轮播指示器，配合轮播组件使用 | [查看文档](./components/swiper-indicator.md) |

### 🛠️ 开发工具

| 组件名称 | 说明 | 文档链接 |
|---------|------|----------|
| UI Compare | 界面对比工具，用于设计稿对比和调试 | [查看文档](./components/ui-compare.md) |

### 其他组件/页面
| 组件名称 | 说明 | 文档链接 |
|---------|------|----------|
| Collection Page | 个人信息收集清单页面，展示隐私统计数据 | [查看文档](./components/collection-page.md) |
## 快速开始

### 安装组件库

在小程序项目的 `app.json` 中配置插件：

```json
{
  "plugins": {
    "vitamin-plugins": {
      "version": "latest",
      "provider": "your-plugin-appid"
    }
  }
}
```

### 使用组件

在页面的 `json` 配置文件中引入所需组件：

```json
{
  "usingComponents": {
    "v-button": "plugin://vitamin-plugins/button",
    "v-icon": "plugin://vitamin-plugins/icon"
  }
}
```

在 `wxml` 文件中使用组件：

```xml
<v-button type="primary" bind:tap="handleTap">
  <v-icon name="star"></v-icon>
  点击按钮
</v-button>
```

## 插件接口

插件主入口除了 UI 组件，还导出了可直接通过 `requirePlugin` 调用的能力，例如 `navigatorProxy`、`envProxy` 和 `collection`。


## 设计指导原则

### 🎨 视觉设计

- **一致性**: 所有组件遵循统一的设计语言和视觉规范
- **可访问性**: 考虑不同用户群体的使用需求，提供良好的对比度和交互反馈
- **响应式**: 适配不同屏幕尺寸和设备类型

### 🔧 交互设计

- **直观性**: 组件行为符合用户预期，降低学习成本
- **反馈性**: 提供及时的视觉和触觉反馈
- **容错性**: 处理异常情况，提供友好的错误提示

### 📱 小程序适配

- **性能优化**: 考虑小程序运行环境，优化组件性能
- **兼容性**: 支持主流小程序平台和版本
- **原生体验**: 遵循平台设计规范，提供原生般的使用体验

## 开发规范

### 命名规范

- 组件名称使用 `v-` 前缀
- 属性名使用小驼峰命名法
- 事件名使用小驼峰命名法，以动词开头

### 代码规范

- 使用 TypeScript 进行类型定义
- 遵循 ESLint 代码规范
- 使用 LESS 编写样式

### 文档规范

- 每个组件提供完整的 API 文档
- 包含使用示例和最佳实践
- 提供设计指导和注意事项

## 更新日志

请参考项目的 [CHANGELOG.md](../CHANGELOG.md) 文件了解版本更新信息。

## 贡献指南

欢迎贡献代码和文档，请参考 [CONTRIBUTING.md](../CONTRIBUTING.md) 了解贡献流程。

## 支持

如果您在使用过程中遇到问题或有改进建议，请通过以下方式联系我们：

- 提交 [GitHub Issue](https://github.com/your-repo/vitamin-plugins/issues)
- 发送邮件至 support@example.com
- 加入开发者群组讨论

---

*最后更新: 2025年7月22日*
