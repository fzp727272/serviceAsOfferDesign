# Figma → Code implementation plan: 1143:21048（服务首页设计优化）

Source: [Figma node 1143:21048](https://www.figma.com/design/n253eFZHs9YdPq642CJJn5/Circularity--Service-as-offer-2026?node-id=1143-21048&m=dev)（Section - 服务首页手机画板）

Target: `prototype/01-service-entry.html` 与 `prototype/01-service-entry.css`（不改 `01-service-entry.js` 的行为逻辑）。

## 现状核对（实测 vs 设计稿锚点）

以 `?scenario=all`（订单与权益，即设计稿 pictured state）在 375 × 812 画板内实测：

| 区块 | Figma 锚点（y / 高） | 当前实现（y / 高） | 结论 |
| --- | --- | --- | --- |
| Hero | 0 / 354 | 0 / 354 | 一致 |
| 服务保障条 | 290 / 56 | 288 / 56 | 差 2px（负 margin -66 应为 -64，下间距 10 应为 8） |
| 当前订单区块 | 354 / 122（白卡 x12 w351 p12） | 354 / 98（通栏、无白卡） | **结构差异**：缺白色卡片容器与 12px 内缩 |
| 分类 Tab 栏 | 476 / 48 | 452 / 48 | 随订单区块高度联动 |
| 装备/权益白卡 | 536 / 256（Tab 栏下留 12px 间隙） | 500 / 244（紧贴 Tab 栏） | **缺 12px 顶部间隙**；内含应隐藏的标题 |
| 权益标题「我的装备/权益」 | hidden（不显示） | 显示「专属权益」+ 品牌色竖条 | **视觉差异**：设计稿隐藏该标题 |
| 服务分组（自行车…） | 792 起 | 744 起 | 随上述高度联动；设计稿权益容器内含 30px 预留空白，不复刻（见「偏差」） |
| 底部主导航 | 744 / 68 | 744 / 68 | 一致 |

其余已一致、不动：Hero 渐变与插画、微信胶囊、「了解服务」胶囊、Tab 栏 3px 下划线、服务卡 72 × 80 图与价格层级、标签首枚品牌色、底部 Tab 图标与文案、页面渐变 `#f0f1ff → #f8f8f8`。

## 变更清单

1. **当前订单改为白卡内缩**（对齐 Figma `1143:21072`）
   - `01-service-entry.html`：`<section class="personal-order">` 增加 `personal` 类（复用既有白卡样式：`margin: 0 12px; padding: 12px; background: #fff`）。
   - `01-service-entry.css`：新增 `.personal-order .personal-heading { margin-top: 0; }`，使「当前订单」标题贴白卡内边距，订单卡（`#f5f6fc`）收为 327 宽。
   - 结果：订单区块 354–476（高 122），Tab 栏回到 476，与设计稿一致。
2. **服务保障条位置微调**：`.trust-strip` margin 由 `-66px 12px 10px` 改为 `-64px 12px 8px`（290–346，下留 8px 至订单白卡）。
3. **Tab 栏与装备/权益白卡之间补 12px 间隙**：`.directory-personal` margin 由 `0 12px` 改为 `12px 12px 0`（白卡顶边 536，对齐 Figma `Frame 2053141422` 的 `pt-12`）。
4. **隐藏权益标题**（对齐 Figma `1143:21547` hidden）：`.directory-personal .personal-benefits > .personal-heading` 改为视觉隐藏（sr-only 裁剪），保留给读屏用户；权益列表与装备行之间维持 8px 间距。
5. **缓存版本号**：HTML 内 `01-service-entry.js?v=` 更新为 `figma-1143-21048-order-card`，样式表链接追加 `?v=figma-1143-21048`（仅缓存破坏，逻辑不变）。

## 保持不变的交互

- 四种场景切换（订单与权益 / 只有订单 / 只有权益 / 无订单权益）与 URL 写入。
- 分类栏吸顶、滚动同步高亮、方向键 / Home / End 键盘导航。
- 装备、查看预约、去预约、服务卡、底部导航跳转与「复制界面到 Figma」。

## 偏差说明（有意为之）

- Figma 权益容器（`1143:21546`）内含 30px 底部预留空白（疑似为隐藏标题或第三权益预留）。不复刻该空白，避免白卡内出现无意义空区；因此服务分组起点较设计稿略高（约 774 vs 792）。
- 默认场景仍为「只有权益」（预览工具默认值）；设计稿 pictured state 对应 `?scenario=all`，验证以该参数进行。

## 验证

- `?scenario=all` 实测锚点：trust 290/56（x12 w351）、订单白卡 354/122（x12 w351，标题 366、订单内卡 392/72 w327）、Tab 栏 476/48、装备权益白卡 536 起（与 Tab 栏 12px 间隙）、权益标题 1 × 1 裁剪隐藏（`clip: rect(0,0,0,0)`）、权益卡 614/64 与 686/64、首分组 762 起、底部导航 744/68。与变更清单一致。
- 场景切换复核：`orders` 仅订单（白卡高 82）、`benefits` 仅权益、`recommendations` 仅推荐（2 项）、回 `all` 恢复订单 + 权益；每次切换回顶（scrollTop 0），装备白卡位置随内容联动正常。
- 截图比对 Figma 1143:21048：订单白卡、Tab 栏下划线、装备/权益卡与隐藏标题的视觉层级一致。
- 编辑器诊断：`01-service-entry.html`、`01-service-entry.css` 无错误。

## 状态

已实现并验证（2026-11-06）。
