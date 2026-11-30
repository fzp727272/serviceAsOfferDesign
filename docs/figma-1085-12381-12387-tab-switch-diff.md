# Tab 切换样式优化 · 实施 Diff（待确认）

- Figma: `n253eFZHs9YdPq642CJJn5`
  - 状态 A（右选中 / 立即预约）: `1085:12381`
  - 状态 B（左选中 / 暂不预约）: `1085:12387`
  - 实屏参照（确认订单页内 tab 组）: `1076:11763`
- 目标文件: `prototype/05-order-checkout.html`
- 状态: ✅ 已实施并验证（2026-11-04）
  - 内联 JS 语法检查通过；`tests/checkout.test.cjs` 1/1 通过
  - 截图核对两态：`?bookingMode=now` / `?bookingMode=later`，4px 顶部留白、#EFF1F3 轨道、10px 外扩斜切、选中加粗上移均符合
  - fieldset 已移入 `.body` 滚动容器，tab 随内容滚动不再固定顶部

## 1. 层级 / 布局变更

| 项 | 现状 | 目标 |
| --- | --- | --- |
| tab 位置 | `<fieldset class="booking-options">` 位于 `header.nav` 与 `.body` 之间，滚动时始终固定顶部 | 移入 `.body` 滚动容器内作为第一个子节点，随内容滚动（tab 不 fix 顶部） |
| tab 栏高度 | `min-height:48px`（两行 grid） | 固定 `height:48px`，两列等宽 `grid-template-columns:1fr 1fr` |
| 灰色轨道 | 无轨道，仅选中项白色斜切块铺满整栏 | 新增轨道层：`top:4px; height:44px; left:0; right:0; background:#EFF1F3`（顶部留 4px 页面底色 #f8f8f8） |
| 选中白色块高度 | 铺满 48px 栏 | 铺满 48px 栏（比轨道高出 4px，形成"浮起"感），宽度 `calc(50% + 10px)` 靠外侧对齐 |
| 斜切方向 | 5% 斜切 | 10px 斜切，分割线底部向外扩：左选中 `polygon(0 0, calc(100% - 10px) 0, 100% 100%, 0 100%)`；右选中镜像 `polygon(10px 0, 100% 0, 100% 100%, 0 100%)` |

## 2. 样式变更

| 元素 | 现状 | 目标（Figma 实测） |
| --- | --- | --- |
| 轨道背景 | — | `#EFF1F3`（rgb 239,241,243），直角无圆角 |
| 选中块背景 | `#fff` clip-path 5% | `#fff` clip-path 10px 斜切（见上） |
| 选中文案 | `#101010 / 700 / 14px / lh20`，垂直居中 | 保持 `#101010 / 700 / 14px / lh20`，视觉中心上移 4px（Figma top=10/48） |
| 未选中文案 | `#616161 / 500 / 14px` | `#616161 / 500 / 14px / lh24`，垂直居中（Figma top=12/48） |
| 下划线指示 | 基线样式遗留 `border-bottom:3px`（已被覆盖为 0） | 确认移除，无下划线 |
| 焦点态 | `outline:2px solid var(--brand)` | 保留不变（无障碍） |

## 3. 文案变更

无。仍为「暂不预约 / 立即预约」，`legend`（到店安排）继续视觉隐藏。

## 4. 交互 / 脚本变更

无。radio `name="bookingMode"` 结构不变，`service-journey.js` 逻辑不受影响。

## 5. 验证计划

1. `node` 内联脚本语法检查（沿用现有 checkout 检查命令）。
2. 浏览器截图对比两种状态（`?bookingMode=now` / `?bookingMode=later`），核对：4px 顶部留白、#EFF1F3 轨道、10px 斜切、选中加粗上移。
3. 滚动 `.body` 确认 tab 随内容滚出（不再固定顶部）。
