# Basic Button · 本地生成规范与实施记录

## 完整组件集扩展：规则已整理，实现待补充

本节是 2026-11-09 对此前仅实现一个变体的补充；下面的试点记录保留为历史。已读取 [Basic Button 组件集](https://www.figma.com/design/M4JMTZPCBq0cFSf8ZfAg1W/Vitamin-C---AI-version?node-id=6130-14157&m=dev) 的 160 个实际变体，并抽查主要按钮、次级按钮、警告按钮、文字按钮和禁用态的设计上下文。用户已确认整理完整的本地 [代码生成规则](../design/components/button.md)；**完整组件代码尚未实现或验证**。

### 文件和使用方式

- 将本次新建的按钮样式、预览页和本地规范集中到 `design/components/button/`；更新项目规则、原型说明和测试的引用，避免路径失效。现有 `prototype/components/` 的导航、门店选择等业务组件不属于本次迁移。
- 保留原生 HTML 与现有 `vitamin-button` class 命名方式，不引入框架。将各项设计属性映射到具名 class；文案使用按钮文本，禁用使用原生 `disabled`。组件样式和文档在本地可用，日常生成无需连接设计文件。
- 提供覆盖各变体、尺寸、直角 / 圆角、可用 / 禁用和图标的本地预览；既有业务页面不批量替换。

### 外观类型

| Variant | 拟用 class 后缀 | 背景 | 文字 | 边框 |
| --- | --- | --- | --- | --- |
| Primary | `primary` | `#3643BA` | `#FFFFFF` | 无 |
| Secondary | `secondary` | 透明 | `#3643BA` | 1px `#949494` |
| Tertiary | `tertiary` | 透明 | `#101010` | 1px `#949494` |
| Fourth | `fourth` | `#FFFFFF` | `#101010` | 无 |
| Warn | `warn` | `#D70321` | `#FFFFFF` | 无 |
| Fifth | `fifth` | `#FFFFFF` | `#3643BA` | 无 |
| Sixth | `sixth` | 透明 | `#FFFFFF` | 1px `#FFFFFF` |
| Text Blue | `text-blue` | 透明 | `#3643BA` | 无 |
| Text Black | `text-black` | 透明 | `#101010` | 无 |
| Text White | `text-white` | 透明 | `#FFFFFF` | 无 |
| Text Gray | `text-gray` | 透明 | `#949494` | 无 |

以上颜色和边框在组件集中的对应变体上已核对。透明 / 白色按钮的实际效果依赖背景，白字变体须在合适的深色背景上使用；须单独评估文字对比度。

### 尺寸与形状

| Size | 高度 | 非文字按钮左右 padding | 字号 / 行高 | 图标 |
| --- | --- | --- | --- | --- |
| L | 48px | 24px | 14px / 20px | 20px |
| M | 40px | 20px | 14px / 20px | 20px |
| S | 32px | 16px | 12px / 18px | 16px |
| XS | 28px | 12px | 12px / 18px | 16px |
| XXS | 24px | 8px | 12px / 18px | 16px |

- 所有变体最小宽度 48px，字体为 `Source Han Sans CN` Medium、字重 500、字距 0；文字按钮左右 padding 为 0。
- 实体与描边按钮内容间距为 4px；文字按钮内容间距为 0。前后图标按需提供，不绑定示例图标。
- `Squared` 圆角为 0；`Rounded` 圆角为 999px。项目现行规则默认直角，圆角只作为组件库能力展示，业务页面要使用时须另行确认例外。
- S / XS / XXS 的视觉高度小于项目建议的 44px 点击区域，实际移动端使用时需通过独立触控区域扩展，不将触控区域误当作视觉尺寸。

### 状态与存在的组合

- 七种非文字类型分别有 5 个尺寸、2 种形状、可用 / 禁用，共 140 个组合。禁用态保留原颜色并降低**整个按钮**的不透明度：L / M / S 为 0.38，XS / XXS 为 0.40；不再沿用当前试点的灰底回退。
- 四种文字类型各有 5 个尺寸，仅有 `Squared / Disabled=No`，共 20 个组合。组件集未提供文字按钮禁用态或圆角态，不应声称有设计对应；需要禁用时须另行定义可访问的项目回退并标明非设计变体。
- 焦点样式使用项目规则；组件集未提供独立 hover / pressed / loading 变体，暂不编造设计样式。按钮仍需保留原生键盘、表单及禁用语义。

### 验证计划

1. 更新路径及测试，确保 `file://` 和本地 HTTP 下均可加载样式；检查所有文档链接和旧路径引用。
2. 验证全部 160 个设计组合的 class / 尺寸 / 颜色 / 边框 / 不透明度，并检查文字按钮不存在的设计组合不被错误宣称；测试图标尺寸、焦点和原生禁用交互。
3. 以预览页面在 375px 与 320px 检查布局和窄屏；白字按钮使用深色背景，按需与设计截图进行代表性视觉对比，说明字体回退和未覆盖项。
4. 运行所有已有原型测试，确认未改变现有业务页面。

- 参考设计：[Vitamin C · Basic Button](https://www.figma.com/design/M4JMTZPCBq0cFSf8ZfAg1W/Vitamin-C---AI-version?node-id=6130-14862&m=dev)
- 范围：先记录指定的 `Primary / L / Squared / Disabled=No` 变体，作为当前 HTML/CSS/JavaScript 原型的按钮试点。
- 状态：用户确认试点字体采用 Figma 的 14px / 20px、字重 500；已建立独立的本地样式和示例，未替换现有页面按钮。Figma 仅作本次参考，后续生成以本地规范和实际代码为准，不使用 Code Connect。

## 设计事实

指定节点属于 `Basic Button` 组件集，当前变体为主要按钮、大号、直角、可用状态。节点的示例文案为「立即购买」，仅是示例，不作为固定文案。

| 项目 | 指定节点的值 |
| --- | --- |
| 参考尺寸 | 104 × 48px；内容自适应，最小宽度 48px |
| 水平内边距 | 左右各 24px |
| 布局 | 内容水平居中，图标与文字间距 4px |
| 背景 | `Content/Brand`，`#3643BA` |
| 文字 | `Content/On-brand/On-brand  Neutral`，`#FFFFFF` |
| 字体 | `Source Han Sans CN` Medium，14px / 20px，字重 500，字距 0 |
| 形状 | `Squared`，圆角 0 |
| 图标 | 前、后图标各可选；该尺寸下图标为 20 × 20px，示例中均隐藏 |

设计工具返回了与 48px 高度不一致的纵向 padding 值，不作为规范。其他尺寸、变体及禁用态的实际样式尚未逐一读取，不能根据名称推断。

## 属性与命名建议

设计组件集已定义以下属性；静态原型的已实现范围和具体 class 见 [本地按钮规范](../design/design-guide/basic-button.md)，其余仅为映射建议。

| 设计属性 | 设计取值 | 本地建议 | 状态 |
| --- | --- | --- | --- |
| `Variant` | `Primary`、`Secondary`、`Tertiary`、`Fourth`、`Warn`、`Fifth`、`Sixth`、`Text Blue`、`Text Black`、`Text White`、`Text Gray` | `variant`；如 `Primary` → `primary`、`Text Blue` → `text-blue` | 仅 `primary` 的指定状态已核对样式 |
| `Size` | `L`、`M`、`S`、`XS`、`XXS` | `size`；取值转小写，如 `L` → `l` | 仅 `l` 已核对样式 |
| `Shape` | `Squared`、`Rounded` | `shape`：`squared`、`rounded` | 当前项目默认直角；圆角需另行确认 |
| `Disabled` | `No`、`Yes` | 原生 `disabled` 布尔属性 | 禁用态外观待核对 |
| `Label` | 文本 | 原生按钮文字内容 | 文案由使用场景提供 |
| `Start Icon` / `End Icon` | 布尔值 | 是否提供前置 / 后置图标 | 图标资产和传入方式待实现时定义 |
| `↪ Start picker` / `↪ End picker` | 图标实例替换 | 使用本地可维护 SVG 资源 | 不依赖临时设计资源链接 |

建议基础 class 为 `vitamin-button`，使用具名修饰类如 `vitamin-button--primary`、`vitamin-button--l`、`vitamin-button--squared`；名称为本地提案，并非声称设计文件提供了这些 class。优先使用原生 `<button type="button">`，真正提交表单时才用 `type="submit"`。可点击导航使用链接语义，不把 `variant` 误作 HTML 的 `type`。

现有 [小程序组件文档](../design/design-guide/dist/components/button.md) 使用 `v-button`、`variant`、`size` 等属性及 `.primary`、`.l` 等 class；它描述的是小程序插件，不代表当前静态原型已安装或拥有同一实现。本地试点使用有命名空间的 class，避免与已有页面样式冲突。

## 与当前原型的差异及冲突

| 维度 | 当前项目 | 设计参考 / 待决策 |
| --- | --- | --- |
| 布局 | 订单页 `.page-button` 最小高度 48px、水平 padding 16px，部分场景宽度填满容器 | 参考节点高 48px、左右 padding 24px；宽度是否固定或拉伸由使用场景决定 |
| 样式 | 订单页主要按钮 15px、字重 650 | 用户已确认试点使用 14px / 20px、字重 500；已有页面保留原样，详见 [项目规则](../design/rule.md) |
| 圆角 | 项目默认全局直角 | 指定节点也是直角；组件集的 `Rounded` 不自动成为本项目默认 |
| 交互 | 各页面已有禁用、焦点和业务处理 | 复用原生语义并保留现有业务、键盘焦点和无障碍能力；未读取其他视觉状态前不假定它们与设计一致 |
| 内容与层级 | 页面按业务决定按钮文案和主次操作 | 不将示例文案「立即购买」或主按钮样式强行应用到所有操作 |

## 拟实施与验证

1. 已建立本地共享按钮样式、示例与使用说明；不批量替换既有页面。
2. 生成代码时优先检索本地按钮规范与真实组件；支持范围以实际实现为准，未实现的变体明确报缺口。
3. 校验指定状态的高度、内边距、颜色、字体、图标位置及 375px / 320px 视口显示；检查键盘焦点、禁用语义和既有业务行为。
4. 其他变体、尺寸、悬停 / 按压 / 禁用外观以及圆角值须分别获取可靠依据并确认后扩展，不能把本草案视为完整视觉规范。

## 已执行验证

- 全部原型 Node 测试通过，包括新增按钮 class 契约测试。
- 示例页在 375px 和 320px 宽度下无页面横向溢出；默认按钮计算尺寸为 104 × 48px，左右内边距 24px，颜色、14px / 20px、字重 500 与零圆角均符合指定节点数值。原生禁用属性生效。
- 图标组合、焦点实测和设计截图逐像素对比尚未完成；计算样式一致不等于验证了实际字体字形或完整视觉一致性。