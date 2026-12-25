# 服务首页原型


首页默认使用 `assets/banner.png`；该 Banner 展示自行车、滑雪板与雪橇等装备养护主题。对比预览：[A 运动线稿](./01-service-entry.html?variant=A) · [B 订单优先](./01-service-entry.html?variant=B) · [C 轻量目录](./01-service-entry.html?variant=C)。用预览栏或键盘左右键切换，订单状态沿用场景面板。

首页按自行车、雪板分组，以双列图册展示服务，5:4 图片下方依次展示名称、说明和价格。订单卡及服务图册左右距手机画板边缘均为 16px。图册直接写入 HTML，更新价格和方案时须与原目录的服务数据同步。服务图片裁自项目内的《2025维修目录》和 Wedze 单板素材。画板复用原首页样式；场景面板只切换订单状态，使用支持 `aria-pressed` 的原生按钮。

打开 [服务首页](./01-service-entry.html)。八项服务连续展示，品类名只在组标题显示，下方为四步流程图。订单卡按状态突出预约提示、到店时间或排队号。这是静态演示，服务和订单数据均为示例。首页与详情副本复用 `design-vitamin2` 的资源和 Vitamin 快照，两个目录需一起保留；详情副本通过 `option` 参数预选首页所点的具体方案，其余流程继续使用原目录。

## 组件与边界

- 导航使用 Vitamin NavBar（包含状态栏和微信胶囊静态参考），价格、品牌标识、图标、订单和部分预览链接使用 Vitamin Price、Logo、Icon、Link；Banner 方案切换箭头使用 Vitamin Button。组件快照来源与更新方式见 [原目录说明](../design-vitamin2/README.md)。
- 当前订单操作使用小号 Vitamin Link，保留链接跳转语义；32px 高度和按钮式背景是页面工程覆盖。
- 场景状态按钮保留原生按钮，以支持 `aria-pressed`；已核对 Vitamin Button，其当前 API 不转发此属性。Banner 箭头的 44px 高度、宽度和文字样式为评审控件工程覆盖。
- 服务整卡是业务导航链接：已核对 ProductCard 静态参考，但它不支持本页所需的服务说明和 Vitamin Price 组合，故采用双列图册业务布局，而非声称复用该组件。两项底部导航也保留业务实现：已核实的 Vitamin TabBar 是 3–5 项布局。
- 流程导航当前页链接保留原生链接，以提供 `aria-current`；Vitamin Link 当前不转发该属性，流程导航其他链接沿用同一业务布局。设计说明折叠保留原生 `details/summary`。
- 流程图、服务保障和须知是业务内容布局，不是 Vitamin 标准组件。使用现有语义 Token；卡片尺寸、流程连线及响应式断点是页面工程补充。原型不代表生产组件或真实小程序状态。
