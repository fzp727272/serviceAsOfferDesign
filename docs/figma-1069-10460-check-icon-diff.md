# Figma Check 图标统一替换记录

状态：已按用户确认完成原型替换。

设计来源：[Check · 库图标，1069:10460](https://www.figma.com/design/n253eFZHs9YdPq642CJJn5/Circularity--Service-as-offer-2026?node-id=1069-10460&m=dev)。

## 图标依据

- 已读取节点结构、截图与导出的 SVG；目标实例为 18×18px。
- 白色勾形矢量边界约 13.159×9.409px，位于实例内 x=2.646px、y=4.296px。
- 使用 Figma 矢量资产，不用字体字符模拟勾形。落地时保存为本地资产，不依赖临时下载 URL。
- 白底正文中的图标沿用原文字颜色；蓝底选中标识保持白色勾形。统一几何形状，不强行给所有位置添加蓝色背景。

## 替换范围

原型扫描共发现 15 处匹配，涉及 9 个产品页面/脚本文件（其中部分匹配行包含多个符号），另调整 1 个共享样式文件：

| 文件 | 替换位置 |
| --- | --- |
| prototype/store-time-picker.css | 门店卡选中态伪元素 |
| prototype/store-time-picker.js | 更多门店列表、选中时段 |
| prototype/02-service-detail.html | 消息状态、预览时段 |
| prototype/05-payment-result.html | 支付成功标识 |
| prototype/post-purchase-flow.js | 动态支付成功状态 |
| prototype/06-store-selection.html | 旧页面已选门店标识 |
| prototype/07-date-time-selection.html | 旧页面选中时段 |
| prototype/equipment-library.html | 账号自动同步标识 |
| prototype/my-orders.html | 已接单进度标识 |
| prototype/service-system.css | 正文内图标的尺寸、颜色继承及 Figma SVG 遮罩样式 |

已有 SVG 勾选标识检查是否与目标同形；同形资源直接复用，不重复创建。
技能数据、脚本终端输出和历史文档中的符号不属于产品界面，不作机械替换。

## 布局、文案和层级

- 不改变页面结构、信息层级、文案、选中规则或支付预约流程。
- 用 SVG 图标替代原字符占位，保留原有对齐及间距；门店角标保持 18×18px。
- 装饰性图标使用 aria-hidden；保留状态文字和 aria-pressed，不以图标替代可访问名称。
- 动态状态更新不能继续使用 textContent 写入勾号；成功态使用图标，失败和未知态保持现有语义。

## 验证结果

- 原型目录不再出现文字勾号及其转义形式。
- 共享选择器状态测试通过：11 项断言；修改页面内联 JavaScript 语法检查通过。
- 编辑器诊断涉及的修改文件均无错误；Figma SVG 在支付成功卡片中正常加载，尺寸为 18×18px。
- 尚未对各原型画板逐一做人工视觉检查；移动布局与交互逻辑未改动。