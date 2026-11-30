# Design Guidelines — Vitamin C

> 基于当前 Figma 库的变量、文字样式和组件配置整理。
> 用于辅助页面设计、组件选型、设计还原与 AI 辅助生成。
> 本文是当前库的整理快照，不代表所有组件均已开发或上线。

## 1. 使用原则

### 1.1 依据优先级

1. 当前库中的组件定义、组件说明与实际变体。
2. 当前库中的语义颜色变量、文字样式、间距和圆角变量。
3. 已确认的业务需求。
4. 本文标注的使用建议。

发生冲突时，以库中最新定义为准，不通过自行添加近似样式解决。

### 1.2 基础要求

- 优先复用已有组件，不重复绘制外观相同的基础控件。
- 颜色优先使用语义变量，而不是只引用相同的十六进制色值。
- 文字优先使用已有文字样式。
- 间距优先使用 padding 变量。
- 组件状态使用已有变体，不凭空推断状态外观。
- 设计资产存在，不代表其开发实现已经完成。
- 未确认的交互、响应式规则和尺寸，不视为库的既定规范。

## 2. 库的范围

当前库包含以下内容：

- 基础：颜色、字体、栅格、图标、按钮、链接、分割线、Logo、插画。
- 导航：导航栏、Tabs、TabBar、索引、返回顶部。
- 输入：搜索、开关、单选、多选、评分、筛选、步进器、输入框、多行输入、上传。
- 数据展示：列表单元、徽标、遮罩、标签、折叠面板、空状态、图片、轮播指示器。
- 反馈：对话框、轻提示、加载、动作面板、弹出层、下拉菜单。
- 引导：Tips、NoticeBar。
- 业务：价格、商品标签、商品卡片、业务导航、优惠券。
- 系统：状态栏、底部栏、微信小程序常驻控件、滚动条、键盘。
- 其他：Web 与 Mobile 组件库框架，以及部分 B 端组件。

注意：以上是资产覆盖范围，不是全部组件的上线清单。

## 3. 颜色系统

### 3.1 变量集合与模式

颜色变量集合：`color`

不要将这些模式直接解释为浅色或深色主题；
当前命名和配置不足以证明存在完整的深色主题。

### 3.2 内容颜色

| Token | Vitamin C 值 | 语义说明 |
|---|---|---|
| `Content/Neutral` | #101010 | 主要内容 |
| `Content/Quiet` | #616161 | 次要内容 |
| `Content/Tertiary` | #949494 | 更弱的内容层级 |
| `Content/Inverse` | #FFFFFF | 反色内容 |
| `Content/Brand` | #3643BA | 品牌色内容 |
| `Content/On-brand/On-brand` | #7AFFA6 | 品牌背景上的强调内容 |
| `Content/On-brand/On-brand  Neutral` | #FFFFFF | 品牌背景上的中性内容 |
| `Content/On-brand/On-brand Quiet` | #E1E3F5 | 品牌背景上的弱化内容 |
| `Content/On-media/On-media` | #7AFFA6 | 媒体背景上的强调内容 |
| `Content/On-media/On-media Neutral` | #FFFFFF | 媒体背景上的中性内容 |
| `Content/On-Gray Background` | #EDEDED | 按既有组件场景使用 |

注意：
`Content/On-brand/On-brand  Neutral` 中的两个连续空格来自原始变量名，
引用时应保留，不要自行合并。

### 3.3 容器颜色

| Token | Vitamin C 值 |
|---|---|
| `Container/Container Brand` | #3643BA |
| `Container/Container Neutral` | #FFFFFF |
| `Container/Container Quiet` | #F5F4F5 |
| `Container/Container  Catchy` | #101010 |
| `Container/Container Gray` | #EDEDED |
| `Container/Commercial/Catchy` | #FFCD4E |
| `Container/Commercial/Neutral` | #E1E3F5 |
| `Container/Commercial/Neutral Light` | #F0F1FF |
| `Container/Container Overlay` | rgba(16, 16, 16, 0.6) |

注意：
`Container/Container  Catchy` 中包含两个连续空格。

### 3.4 背景颜色

| Token | Vitamin C 值 |
|---|---|
| `Background/Main` | #FFFFFF |
| `Background/Alternative` | #F8F8F8 |

### 3.5 边框颜色

| Token | Vitamin C 值 |
|---|---|
| `Border/Brand` | #3643BA |
| `Border/Neutral` | #949494 |
| `Border/Catchy` | #101010 |
| `Border/Quiet` | #E1E0DF |
| `Border/Inverse` | #FFFFFF |
| `Border/Light` | #EDEDED |

### 3.6 状态颜色

| Token | 值 | 语义 |
|---|---|---|
| `Status/Negative` | #D70321 | 错误、负向状态 |
| `Status/Warning` | #DB6900 | 警告 |
| `Status/Positive` | #149B65 | 成功、正向状态 |
| `Status/Info` | #3643BA | 信息提示 |

### 3.7 已确认的模式差异

下列颜色在模式之间存在差异：

| Token | Vitamin C | Vitamin Play / Mode / Mode 2 |
|---|---|---|
| `Background/Alternative` | #F8F8F8 | #F5F4F5 |
| `Content/On-Gray Background` | #EDEDED | #FFFFFF |
| `Border/Light` | #EDEDED | #F5F4F5 |

其余本次读取的颜色变量在四个模式中的值相同。

### 3.8 使用建议

- 根据内容、容器、背景、边框、状态的语义选择 Token。
- 同色不同语义的 Token 不应随意互换。
- 品牌强调色与商业强调色承担不同角色，不建议混用。
- `On-brand` 和 `On-media` 应结合对应背景使用。
- 不要仅凭 Token 名称判断文字是否满足对比度要求，需结合实际背景检查。
- 不要把弱化内容色直接等同于禁用色；禁用外观优先沿用组件变体。

## 4. 字体与排版

### 4.1 字体家族

| 内容 | 字体 |
|---|---|
| 中文 | Source Han Sans CN |
| 英文标题 | Decathlon Display |
| 英文正文、辅助文字 | Decathlon Text |
| 英文数字强调样式 | 按具体样式使用 Decathlon Display 或 Decathlon Text |

当前读取的文字样式字距均为 0。

注意：
英文样式名称中的 `Bold`，实际字体样式通常为 `SemiBold`，
不要按名称擅自改成其他字重。

### 4.2 中文文字样式

前缀：`CN/`

| 样式路径 | 字号 / 行高 | 实际字重 |
|---|---|---|
| `Title/ExtralLarge` | 32 / 48 | Bold |
| `Title/Large` | 28 / 42 | Bold |
| `Title/Medium` | 24 / 36 | Bold |
| `Title/Small · Bold` | 20 / 30 | Bold |
| `Title/Small · Medium` | 20 / 30 | Medium |
| `Title/Small · Regular` | 20 / 30 | Regular |
| `Body/Large · Bold` | 18 / 26 | Bold |
| `Body/Large · Regular` | 18 / 26 | Regular |
| `Body/Medium · Bold` | 16 / 24 | Bold |
| `Body/Medium · Medium` | 16 / 24 | Medium |
| `Body/Medium · Regular` | 16 / 24 | Regular |
| `Body/Small · Bold` | 14 / 20 | Bold |
| `Body/Small · Medium` | 14 / 20 | Medium |
| `Body/Small · Regular` | 14 / 20 | Regular |
| `Auxiliary/Medium · Bold` | 12 / 18 | Bold |
| `Auxiliary/Medium · Medium` | 12 / 18 | Medium |
| `Auxiliary/Medium · Regular` | 12 / 18 | Regular |
| `Auxiliary/Small` | 10 / 14 | Regular |
| `Auxiliary/Small2` | 10 / 10 | Regular |
| `Link/Large · Medium` | 14 / 20 | Medium |
| `Link/Large · Regular` | 14 / 20 | Regular |
| `Link/Medium · Medium` | 12 / 18 | Medium |
| `Link/Medium · Regular` | 12 / 18 | Regular |
| `Link/Small · Medium` | 10 / 14 | Medium |
| `Link/Small · Regular` | 10 / 14 | Regular |

完整名称示例：`CN/Body/Medium · Regular`。

### 4.3 英文文字样式

前缀：`EN/`

| 样式路径 | 字号 / 行高 | 字体与实际字重 |
|---|---|---|
| `Title/ExtralLarge` | 32 / 48 | Decathlon Display SemiBold |
| `Title/Large` | 28 / 42 | Decathlon Display SemiBold |
| `Title/Medium` | 24 / 36 | Decathlon Display SemiBold |
| `Title/Small · Bold` | 20 / 30 | Decathlon Display SemiBold |
| `Title/Small · Medium` | 20 / 30 | Decathlon Display Medium |
| `Title/Small · Regular` | 20 / 30 | Decathlon Display Regular |
| `Body/Large · Bold` | 18 / 26 | Decathlon Text SemiBold |
| `Body/Large · Regular` | 18 / 26 | Decathlon Text Regular |
| `Body/Medium · Bold / Medium / Regular` | 16 / 24 | Decathlon Text 对应字重 |
| `Body/Small · Bold / Medium / Regular` | 14 / 20 | Decathlon Text 对应字重 |
| `Auxiliary/Medium · Bold / Medium / Regular` | 12 / 18 | Decathlon Text 对应字重 |
| `Auxiliary/Small · Bold / Regular` | 10 / 14 | Decathlon Text 对应字重 |

表中使用斜杠并列的行代表多个独立样式，不是一个完整样式名称。
其中 `Bold` 对应实际 `SemiBold`，其他对应 `Medium` 或 `Regular`。

### 4.4 数字样式

前缀：`EN/Num/`

| 样式后缀 | 字号 / 行高 | 字体与实际字重 |
|---|---|---|
| `ExtralLarge` | 24 / 24 | Decathlon Display SemiBold |
| `Large` | 16 / 16 | Decathlon Display SemiBold |
| `Medium · Bold` | 14 / 14 | Decathlon Display SemiBold |
| `Medium · Regular` | 14 / 14 | Decathlon Text Regular |
| `Small · Bold` | 12 / 12 | Decathlon Display SemiBold |
| `Small · Regular` | 12 / 12 | Decathlon Text Regular |
| `ExtralSmall · Bold` | 10 / 10 | Decathlon Display SemiBold |
| `ExtralSmall · Regular` | 10 / 10 | Decathlon Text Regular |

保留库中原始拼写 `ExtralLarge`、`ExtralSmall`。

### 4.5 排版建议

- 同一页面通过既有字号和字重建立层级，避免新增近似字号。
- 正文与辅助信息不要只通过颜色区分，也可使用字号和字重。
- 10px 样式虽然存在，但不建议承担关键说明或主要操作。
- 数字专用样式不应直接替代长段正文样式。
- 缺少品牌字体时，应明确记录替代字体，不默认为等效还原。

## 5. 间距系统

变量集合：`padding`

以下为沿现有引用链读取到的基础值，单位为 px：

| Token | 值 |
|---|---:|
| `padding-4XS` | 0 |
| `padding-3XS` | 2 |
| `padding-2XS` | 4 |
| `padding-XS` | 8 |
| `padding-S` | 12 |
| `padding-M` | 16 |
| `padding-L` | 20 |
| `padding-XL` | 24 |
| `padding-2XL` | 32 |
| `padding-3XL` | 40 |
| `padding-4XL` | 48 |
| `padding-5XL` | 64 |
| `padding-6XL` | 80 |
| `padding-7XL` | 96 |
| `padding-8XL` | 128 |
| `padding-9XL` | 160 |

这些变量引用上游间距变量。
实际使用时保留变量绑定，不将本文数值视为所有上游模式的永久固定值。

使用建议：

- 优先从现有间距刻度中选择值。
- 同类列表、表单、卡片维持一致的间距节奏。
- 页面边距、组件内边距和区块间距应分别管理。
- 当前未确认统一页面边距、栅格列数或响应式断点，不自行写成硬性规范。

## 6. 圆角与阴影

### 6.1 圆角

变量集合：`border-radius`

| Token | 值 |
|---|---:|
| `regular` | 0 |
| `round` | 999 |

注意：

- 当前 `regular` 是直角，不是常见的 4px 或 8px 圆角。
- `round` 用于需要充分圆化的形态，最终外观受组件尺寸影响。
- 以上是已定义的圆角变量，不代表所有组件只能出现这两种实际圆角。
- 组件已有几何定义时，优先保留其原有配置。

### 6.2 阴影

效果样式：`Shadow`

| 属性 | 值 |
|---|---|
| 类型 | Drop Shadow |
| X 偏移 | 0 |
| Y 偏移 | 12 |
| 模糊 | 12 |
| 扩展 | 0 |
| 颜色 | rgba(16, 16, 16, 0.04) |
| 混合模式 | Normal |

不建议为普通区块任意添加更重阴影；
需要层级区分时优先复用已有组件或效果样式。

## 7. 主要组件目录

本节为本次检索确认的主要组件及配置，不是全量属性手册。
属性枚举使用库中原始名称，不自动映射为其他框架的 API。

### 7.1 操作

| 组件 | 已确认的配置 |
|---|---|
| Basic Button | Variant、Size、Shape、Disabled、前后图标、Label |
| Pure Button | 双按钮、小按钮、复选框、底栏相关配置 |
| Link | 已发现组件；完整属性需按具体实例核对 |

建议：

- 操作优先选择按钮，文本级跳转优先选择 Link。
- 不直接假定所有按钮都具备 Loading、Hover、Pressed 等状态。
- 不脱离原组件重新定义尺寸和禁用外观。

### 7.2 输入与选择

| 组件 | 已确认的配置或状态 |
|---|---|
| Search | Default、Active、Input、After Search；扫码、城市、返回相关入口 |
| Input | Error Report、Uneditable；必填与错误文案配置 |
| Checkbox | Default、Checked、Partially Checked；14 或 12 字号；禁用配置 |
| Radio | Default、Selected；禁用与文案配置 |
| Switch | State：Default、Close |
| Stepper | Large、Small；Minimum、Median、Maximum；Disabled |

注意：

- 当前存在两个同名 Switch 资产，尚未确认推荐版本。
- 不直接将 `Default`、`Close` 改写为未经确认的开关状态映射。
- Input 的 `Uneditable` 不应未经确认就等同于 Disabled。
- 半选状态适用于 Checkbox，不应套用到 Radio。

### 7.3 导航

| 组件 | 已确认的配置或约束 |
|---|---|
| Tabs | Underline、One-piece Tag、Tag；2–6 项 |
| TabBar | Num：3、4、5；用于一级导航 |
| Before | 顶部导航相关资产，承载返回、标题、状态 |
| BottomBar | Prospect：White、Black；Transparent 配置 |

库中已发现的使用指引：

- Tabs 文案宜简短，选项应保持并列语义。
- TabBar 用于一级导航。
- Collapse 不作为主导航使用。

注意：
顶部导航资产名为 `Before`，本文不擅自将其重命名为其他组件。

### 7.4 列表、筛选与标签

| 组件 | 已确认的配置或状态 |
|---|---|
| Cell&List | 基础、双行、地址、开关等类型；分割线与图标配置 |
| Collapse | Tag、Custom；Expand；Arrow Position |
| DropdownMenu | Radio Row、Single Category、Multiple Categories；Active、After Choosing |
| Filter Chips | 背景类型；Default、Active、Checked；箭头与数量 |
| Tag | Filling、Outline；Square、Round；三种尺寸；金额、选中、禁用配置 |
| Divider | 水平、垂直；Light Gray、Darker Gray、White |

建议：

- 标签、筛选条件、导航项应按实际用途选择，不因外观近似而互换。
- 列表优先复用 Cell&List，保持图标、文字和分割线一致。
- 折叠面板用于组织分组信息，不替代页面主导航。

### 7.5 反馈与浮层

| 组件 | 已确认的配置或状态 |
|---|---|
| Dialog | Title：no、yes；其他完整配置未验证 |
| Toast | Text Only、Icon+Text、Icon；Success、Failure 主题 |
| Loading | Modal、Pull-up Or Pull-down |
| Tips | 方向；Black、Blue；文案与关闭配置 |
| Overlay | 浮层背景遮罩 |

建议：

- 简短、非阻塞反馈优先考虑 Toast。
- 需要明确决策或阻断流程时再考虑 Dialog。
- Loading 应表达等待，不代替错误反馈。
- 浮层遮罩优先使用 Overlay，保持遮罩颜色一致。

本次未确认以下行为参数：

- Toast 持续时间。
- Dialog 点击遮罩是否关闭。
- 浮层动效与过渡时长。
- 键盘、焦点与读屏行为。

### 7.6 商业与媒体

| 组件 | 已确认的配置或状态 |
|---|---|
| Price | 三种尺寸；单行、白色、Single；原价、折扣、贴纸、小数、负号 |
| Coupons | Available、To Be Used、To Be Effective、Used、Expired、Invalid |
| Image | 九种比例，包含 1:1、16:9、3:4 |
| Logo | 宽度 100、120、140、160、200px；Brand Color、White；图形与透明配置 |

建议：

- 价格优先使用 Price，保留币值、小数、原价和折扣的层级关系。
- 优惠券状态应与业务事实对应，不只通过颜色制造“可用”外观。
- 图片比例从已有变体中选择，不随意拉伸。
- Logo 保持原有比例与颜色版本，不自行变形或添加效果。

## 8. 组件可用性与成熟度

库的页面名称包含以下标记：

- ✅
- 👌
- 🚧
- ❌
- 待开发
- 待更新
- 待确认样式
- NoW / 不上 web

这些是原有页面标记，本次未确认其统一定义和最新有效性。

已观察到的待确认信息包括：

- Input 页面标注“待开发”。
- Textarea 页面标注“待开发”。
- Cell 页面标注部分多行内容待开发。
- Rating 页面标注待测试。
- ProductSticker 页面标注待确认样式。
- SideBar、Drawer 页面标注待更新。
- DropdownMenu、Result 页面带有 ❌ 标记。
- 部分组件页面带有 NoW 或不上 web 标记。

使用要求：

1. 不将“存在设计组件”解释为“所有平台均已实现”。
2. 涉及 Web、Mobile、小程序时分别确认适用范围。
3. 页面标记与实际实现冲突时，向维护者确认。
4. 同名或历史组件并存时，不擅自认定最新版本。

## 9. 页面设计建议

以下为整理后的协作建议，不是从库中读取的固定布局参数。

### 9.1 结构

- 使用清晰的标题、正文、辅助信息层级。
- 导航、内容、底部操作保持职责分离。
- 重复内容采用一致的组件与间距。
- 根据内容长度合理设置自适应，不依靠固定高度隐藏溢出。

### 9.2 状态

按业务需要检查：

- 默认状态。
- 选中或激活状态。
- 禁用或不可编辑状态。
- 加载状态。
- 空状态。
- 错误状态。
- 操作成功反馈。
- 长文案与极端数据。

不是每个组件都已具备以上全部变体；
缺失状态需确认，不自行宣称为库的标准状态。

### 9.3 可访问性

- 状态不要只靠颜色表达。
- 关键内容与背景需要检查对比度。
- 长文本、放大文字与中英文混排应保持可读。
- 禁用与只读应保留语义区别。
- 关键操作应有明确文字说明。

本次未验证全库满足特定无障碍等级，不宣称已通过 WCAG。

## 10. AI 辅助设计约束

使用本库辅助生成或还原界面时：

1. 先匹配已有组件，再考虑自定义结构。
2. 保留已有组件、变量和文字样式的真实引用。
3. 不将视觉相似的手绘元素当作已复用库组件。
4. 默认参考 Vitamin C 模式；已有页面采用其他模式时保持其上下文。
5. 颜色按语义选择，不只按色值匹配。
6. 间距优先使用本文列出的 padding 刻度。
7. 不把 regular 圆角解释为 4px 或 8px，其实际值为 0。
8. 不自行添加未确认的按钮尺寸、响应式断点或统一卡片圆角。
9. 不伪造不存在的组件变体、交互或开发状态。
10. 保留业务文案、金额、状态及其他证据性内容。
11. 需要新增模式或状态时，明确标注为扩展设计。
12. 未确认事项单独列出，不混入已验证规则。

## 11. 交付检查清单

- [ ] 已优先使用已有组件。
- [ ] 组件变体与业务状态一致。
- [ ] 颜色使用正确语义变量。
- [ ] 文字使用已有样式与正确字体。
- [ ] 英文 Bold 样式未被误改为其他实际字重。
- [ ] 间距优先使用 padding 变量。
- [ ] 圆角与阴影未引入未经确认的替代值。
- [ ] 文案、价格、优惠券等业务信息准确。
- [ ] 长文案、空状态、加载和错误状态已按需考虑。
- [ ] 没有文本溢出、遮挡或明显对齐冲突。
- [ ] 已确认目标平台的组件适用性。
- [ ] 已区分设计资产存在与开发实现完成。
- [ ] 扩展设计与待确认内容已有明确说明。

## 12. 尚未确认的规范

以下内容不应依据本文自行补全为官方规则：

- 统一页面宽度与页面边距。
- 栅格列数、槽宽与响应式断点。
- 全量组件的精确尺寸及全部属性枚举。
- 所有图标的尺寸、描边与命名规则。
- 完整深色主题。
- Hover、Pressed、Focus 等状态的全局定义。
- 动效时长、缓动曲线和转场规范。
- 全量无障碍合规情况。
- 各组件最新开发、发布和弃用状态。
- 两个同名 Switch 的版本关系。
