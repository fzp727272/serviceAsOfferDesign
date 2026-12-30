# 服务 Demo · 用户流程、页面与状态

> 整理日期：2026-12-29
> 范围：`design-vitamin/` 下可操作的 HTML 服务原型。用户给出的 `design-vitamin/vitamin/` 是 Vitamin C 组件参考快照；完整流程入口在上一级的 [服务全流程](./index.html)。本文区分“原型可以演示”与“业务规则已确认”，不把静态数据、状态切换控件或旧页面说明当作生产能力。

## 1. 按用户操作顺序走查

**首次购买主线：** 服务首页 → 服务详情 → 确认订单（立即预约／暂不预约）→ 支付结果 → 服务单（待预约／待到店）→ 扫码签到 → 排队中 → 服务中 → 已完成 → 我的订单。

表中链接可直接打开独立样例，不一定继承上一页的订单。要连续演示同一笔订单，应点击手机画板内的业务按钮。标为「面板」的状态由评审者在右侧“设计说明与演示状态”（支付结果页为“状态切换”）触发，不是用户操作。标为「弹层」的界面不另算页面。

### 01 · 进入服务、选方案

| 页面 / 状态 | 用户看到什么、怎么继续 |
| --- | --- |
| 服务首页：[无订单](./01-service-entry.html?orderPresence=none) | 浏览自行车、雪板服务目录 → 点具体方案，详情预选该方案。也可通过底部进入我的订单。 |
| 服务首页：单笔 [待预约](./01-service-entry.html?orderPresence=has&orderState=pending) / [待到店](./01-service-entry.html?orderPresence=has&orderState=booked) / [排队中](./01-service-entry.html?orderPresence=has&orderState=queued) | 分别看到「去预约」、预约时间和门店导航、排队号和「查看订单」；可直接续办，不用重新购买。 |
| 服务首页：[多笔订单](./01-service-entry.html?orderPresence=multiple) | 横向浏览待预约、待到店、排队中样例，分别进入对应服务单，或进入全部订单。 |
| 服务详情：[自行车保养](./02-service-detail.html?category=bike&group=bike-maintenance&option=basic) / [雪板保养](./02-service-detail.html?category=ski&group=ski-maintenance&option=ski-snowboard) | 查看介绍、适用门店、价格；多方案组可切换。点「查看门店」或查看可约日期进入共享弹层；此处是查询，不创建预约。点「购买服务」进结算。 |
| [维修表单](./04-repair-request.html) / [AI 维修咨询](./04-repair-request2.html) | 不知道选哪个维修项目时走下方「维修」分支，而不是直接购买未确认项目。 |

### 02 · 确认订单、支付

| 页面 / 状态 | 用户看到什么、怎么继续 |
| --- | --- |
| [确认订单 · 暂不预约](./05-order-checkout.html?bookingMode=later) | 核对服务、金额和微信支付 → 确认支付；此时不提交预约。 |
| [确认订单 · 立即预约](./05-order-checkout.html?bookingMode=now) | 未选齐门店、日期、时段时提示补选；选齐后弹层「确认选择」回结算，显示已选摘要且可修改 → 确认支付。此处确认选择不等于预约成功。弹层细节见 03。 |
| [订单详情 · 待付款](./10-service-order-detail.html?demoState=unpaid&paymentState=unpaid) | 从已有订单回来可「继续支付」进入结算，或「取消订单」进入取消确认。 |
| [支付结果 · 失败](./05-payment-result.html?paymentState=unpaid) | 提示未完成支付 →「重新支付」回结算。 |
| [支付结果 · 待确认](./05-payment-result.html?paymentState=unknown) / [订单内待确认](./10-service-order-detail.html?demoState=payment-unknown&paymentState=unknown) | 结果页显示加载提示，不允许重复支付或预约；右侧面板提供下一次模拟查询结果。订单内可返回「查看支付结果」。 |
| [支付成功 · 暂不预约](./05-payment-result.html?paymentState=paid&bookingMode=later) | 订单成为待预约；可看订单详情，或点「去预约」打开选择弹层。 |
| [支付成功 · 预约成功](./05-payment-result.html?paymentState=paid&bookingMode=now&bookingResult=created) | 两个结果均确认 →「查看预约订单」，进入待到店。连续走查请先在结算选齐门店和时段，以看到实际带入的样例。 |
| [支付成功 · 预约冲突](./05-payment-result.html?paymentState=paid&bookingMode=now&bookingResult=conflict) | 显示所选时段未约成功 →「去订单重新预约」，不重新付款。 |
| [支付成功 · 预约待确认](./05-payment-result.html?paymentState=paid&bookingMode=now&bookingResult=unknown) | 「预约确认中」不可操作，可查看同一订单的待确认状态；无需也不能重复提交预约。 |

### 03 · 选择门店与时段、确认预约

| 页面 / 状态 | 用户看到什么、怎么继续 |
| --- | --- |
| [订单详情 · 已支付待预约](./10-service-order-detail.html?demoState=pending&paymentState=paid) | 「去预约」打开共享弹层；也可从首页或我的订单的待预约卡片打开。 |
| [门店与时间弹层](./10-service-order-detail.html?selectBooking=1) | 点「查看更多」进门店列表，按城市选择，查看地址、距离、营业时间并可联系门店；确认门店后选日期、时段。关掉未确认的弹层不创建预约。 |
| [拒绝定位](./10-service-order-detail.html?selectBooking=1&location=denied) · 弹层 | 提示未获权限，默认上海（不是定位结果）；可在门店列表手动切城。 |
| 可约 / 预约已满 / 连续时段不足 / 无可约时段 · 弹层 | 只有可约项可选；没选可约时段不能提交预约。无可约时段用订单页右侧「无可约时段」面板复现。 |
| 正常成功 · 面板 | 「确认预约」→ 同一订单进入待到店，显示已确认门店和时间。 |
| [时段冲突](./10-service-order-detail.html?bookingResult=conflict&paymentState=paid) | 不能约到原时段 → 保留已支付订单，重新选时间，不重付。 |
| 提交无响应 → 查明成功 / 失败 / 仍未知 · 面板 | 分别切换三个「无响应」样例，再提交预约：成功进入待到店；明确失败可重选；[仍未知](./10-service-order-detail.html?bookingResult=unknown&paymentState=paid)留在同一服务单、禁止重复提交和签到。用「查看预约结果」看状态弹窗。 |

详情看档期、结算确认选择、订单确认预约复用同一个弹层，但只有订单中的「确认预约」是这条路径的模拟提交。预约结果不是一张新订单。

### 04 · 到店、签到、排队、服务完成

| 页面 / 状态 | 用户看到什么、怎么继续 |
| --- | --- |
| [订单详情 · 待到店](./10-service-order-detail.html?demoState=booked&paymentState=paid&booking=created) | 看门店、预约时间、地址、营业时间；可导航、联系门店或取消本次预约；到店后点「扫码签到」。 |
| 「扫一扫」· 同页弹层 | 点「返回」仍为待到店；点「模拟扫码签到」进入排队中。不调用摄像头，不真实签到。 |
| [订单详情 · 排队中](./10-service-order-detail.html?demoState=queued) | 看到排队号和预计等待，可联系门店；没有自助取消整单入口。门店开始服务由面板模拟。 |
| [订单详情 · 服务中](./10-service-order-detail.html?demoState=active) | 查看服务进度、装备及预约记录，可联系门店。服务完成由面板模拟。 |
| [订单详情 · 已完成](./10-service-order-detail.html?demoState=completed) | 查看服务记录；「查看更多服务」回服务首页。没有签收、核销或入账页面。 |
| 直接到店、迟到转现场排号 | 规范中的目标路径，不补造线上预约。Demo 没有现场取号、迟到处理、身份核验或现场报价付款页面；只能借排队、服务中、已完成样例看后续界面。 |

### 05 · 不去了：先区分取消预约与取消订单

| 用户意图 / 状态 | 页面、操作与后续 |
| --- | --- |
| 只改到店计划，保留服务 | 待到店详情 →「取消本次预约」二次确认弹层。保留则仍是待到店；确认则 [预约已取消，订单保留](./10-service-order-detail.html?booking=cancelled&paymentState=paid) →「重新预约」。不退款、不直接改约。 |
| 到预约日 23:59 | 在待到店详情的面板切换「无记录更新」→ [本次预约已自动取消](./10-service-order-detail.html?demoState=booking-expired&paymentState=paid)，订单回待预约；「已有记录更新」不自动取消。无真实后台任务。 |
| 不再需要服务，取消整单 | 从待付款、待预约等可操作样例点「取消订单」→ 核对订单/退款影响 → 必选原因，未选会提示；「保留订单」不变，确认后进入取消结果。待到店详情隐藏整单取消入口，但我的订单里的待到店卡仍有「取消服务」；不要把这两个入口视为已经统一。 |
| [未支付订单已取消](./10-service-order-detail.html?demoState=cancelled&paymentState=unpaid) / [权益订单已取消](./10-service-order-detail.html?demoState=cancelled&context=benefit&paymentState=unpaid) | 支付明细显示「无需退款」；权益单没有支付交易，不代表权益已恢复。可重新下单。 |
| [门店已取消订单](./10-service-order-detail.html?demoState=cancelled&paymentState=paid&cancelSource=store) | 用户看取消结果、原因和退款状态；没有门店侧操作页面。 |
| 已支付取消：[退款处理中](./10-service-order-detail.html?demoState=cancelled&paymentState=paid&refundState=processing) / [退款成功](./10-service-order-detail.html?demoState=cancelled&paymentState=paid&refundState=succeeded) / [退款异常](./10-service-order-detail.html?demoState=cancelled&paymentState=paid&refundState=failed) | 点支付明细的退款状态 →「退款记录」弹层，查看取消订单、发起退款、退款处理中和结果节点；异常可联系门店。状态可手动预览，不发起真实退款。 |

### 06 · 离开后再回来：我的订单、服务消息

| 入口 / 状态 | 用户下一步 |
| --- | --- |
| [我的订单](./my-orders.html) · 全部 / 待付款 / 待预约 / 待到店 | 筛选或点卡片；可分别立即付款、立即预约、查看预约。示例卡片也提供取消服务，最终以对应详情当前可见操作为准。 |
| 我的订单 · 排队中 / 服务中 / 已完成 / 已取消 | 分别查看订单、查看并确认（进入服务中详情，不是签收）、查看记录或再次穿线、查看取消/退款结果。 |
| 服务消息：[下单成功](./13-message-landing.html?messageEvent=order-created) / [预约成功](./13-message-landing.html?messageEvent=booked) / [临近预约](./13-message-landing.html?messageEvent=reminder) | 看消息摘要 → 进入对应订单；普通下单样例落到待付款，后两项落到待到店。 |
| 服务消息：[排队](./13-message-landing.html?messageEvent=queued) / [服务完成](./13-message-landing.html?messageEvent=completed) / [订单取消](./13-message-landing.html?messageEvent=cancelled) | 分别回到排队中、已完成、已取消；排队通知另显示编号与预计等待。 |
| 服务消息：[门店取消](./13-message-landing.html?messageEvent=store-cancelled) / [退款成功](./13-message-landing.html?messageEvent=refund-succeeded) / [退款异常](./13-message-landing.html?messageEvent=refund-failed) | 新增演示事件 → 对应取消或退款结果，不是已确认的通知范围。 |
| [无法识别通知](./13-message-landing.html?messageEvent=invalid) | 提示事件无效 →「前往我的订单」，不凭无效消息判断订单状态。 |

### 其他起点 · 装备、购后权益、未知故障

| 用户路径 | 页面 / 状态 → 下一步 |
| --- | --- |
| 从装备找服务 | [我的装备](./equipment-library.html)：按品类查看、未选/已选、添加装备的模拟反馈；或看 [无装备空态](./equipment-library.html?equipmentState=none)。点推荐服务进带装备上下文的服务详情（接 01），点权益进权益详情；确认装备返回首页时，首页不展示已选装备。 |
| 从购买记录或扫码找权益 | [商品订单入口样例](./03-benefit-detail.html?entry=order&sourceOrder=810263)进入权益详情；[购后扫码](./01-service-entry.html?entry=scan)仅落到服务首页，不完成识别/绑定。旧 [我的装备与权益入口](./all-benefits.html)可进入装备页。 |
| 核对权益是否可用 | [可兑换](./03-benefit-detail.html?state=available)可查看服务、来源商品订单弹层和使用须知；[商品关联待同步](./03-benefit-detail.html?state=pending)、[权益暂不可用](./03-benefit-detail.html?state=unavailable)、[无效权益](./03-benefit-detail.html?benefit=invalid)不可兑换。权益上下文的服务详情不要求重新购买。 |
| 兑换后去预约 | 「使用权益兑换」→ 确认弹层（也可暂不兑换）→「兑换成功」弹框 →「确认，查看订单详情」→ 权益服务单打开门店/时段弹层（接 03），跳过支付。兑换成功只是本地反馈。 |
| 不清楚故障：AI 咨询 | [AI 维修咨询](./04-repair-request2.html) → 示例或输入症状，可加照片或使用受浏览器支持限制的语音转文字 → 等待回复 → 获得追问或示例服务推荐 → 点服务卡回详情（接 01）。本地规则不识图、不诊断或报价。 |
| 不清楚故障：填写表单 | [描述维修需求](./04-repair-request.html) → 未填问题提示必填；装备、照片选填 → 保存后显示本地反馈；「查看服务门店」仅预览，不建单、不提交真实预约。没有接续的门店接单、诊断或报价画板。 |

## 2. 当前已确认的产品方向

这些是规范/决策记录中的方向，不代表生产接口或整条需求已验收：

- 服务订单是履约主记录，预约时间归属该订单；取消预约不等于取消服务订单。
- 不支持直接更换预约；取消后重新预约是另一条路径。
- 预约时段窗口为未来 7 天；窗口是否含当天、末日算法及时区未定。
- 预约结果未知时留在同一订单核实，不把无响应当失败或成功、不重复提交；支付未知也不能提示已支付或安全重试。
- 用户拒绝定位时默认上海并明确提示是默认城市；不扩大为所有定位失败的兜底。
- 维修问题说明为必填，装备信息和图片可选，不要求顾客先自检。
- 六类基础微信通知事件已确认，但发送、授权和恢复契约尚未确认。
- 实际服务完成不等于签收、核销、最终完结或入账；签收/核销方案暂缓。

依据：[DEC-043 与 GAP 处置记录](../design/ux-decision-log.md)、[DEC-045 预约窗口与结果反馈记录](../design/ux-decision-log.md)及 [UX Spec 范围与冲突处理](../design/service-as-offer-ux-spec.html#current-scope)。

## 3. 需要确认的决策 / 阻塞项

| 优先级 | 需要确认 | 当前证据与影响 |
| --- | --- | --- |
| **P0** | **已支付整单能否取消？用户取消与门店取消各自适用什么状态？是否退款、退多少、原路退回还是其他处置？** | 首页说仅待付款可取消、已支付只取消预约且不承诺退款；订单页/README 展示已支付整单全额退款；UX Spec 将已支付资金处置列为 Deferred（GAP-017）。请产品、订单/交易与门店统一口径，再保留或收敛退款 UI。 |
| **P0** | **结算选择“现在预约”时，预约确认与支付如何编排？** | 当前结算可先选择预约，而流程导航仍像支付后预约。需确认提交先后、资源是否预占及释放、支付成功但预约冲突/未知时如何查询和补偿、重复提交幂等，以及无意向时的默认选项。已确定“两个结果分别确认”，具体协议仍阻塞。 |
| **P1** | **服务目录与门店资源的正式数据是什么？** | 服务 Offer、价格、适用条件/门店、服务工时、占用窗口、取件时效由谁维护；30 分钟资源窗口与 45 分钟示例工时不能当真实排班承诺。详情中的示例价格和时段也不是实时报价/资源。对应 GAP-006、GAP-011。 |
| **P1** | **权益如何核验、兑换和恢复？** | 触发事件、有效期/次数/适用门店、装备/订单匹配、重复兑换处理；创建还是复用服务单；取消后权益何时恢复及是否保留原有效期。当前兑换成功弹框只是演示。对应 GAP-007、GAP-038、GAP-041、GAP-048。 |
| **P1** | **维修/未知故障路径如何接入实际履约？** | 是否允许诊断前预约、需求是否建单及建单时点、门店如何接收、诊断后服务项目/报价/付款如何确认、拒绝报价如何处理；AI 和图片能力的生产边界。对应 GAP-008 及未知故障旅程阻塞。 |
| **P1** | **到店签到和排队的真实规则是什么？** | 顾客扫门店码还是出示个人码、码用途/有效期/扫描方、装备和订单如何匹配；重复扫码、迟到、身份不匹配、未知结果及人工替代方案；排队号和预计等待的权威来源。当前只手动展示状态和示例号码。对应 GAP-015、GAP-042。 |
| **P1** | **订单状态由哪个系统负责，完成边界到哪里？** | 支付、预约、签到、排队、服务中、服务完成和取消的权威来源、同步/刷新与状态不一致恢复；“服务完成”之后的签收、核销、完结和入账方案。状态切换控件不是状态机或接口定义。对应 GAP-016、GAP-018、GAP-050。 |
| **P2** | **首页的订单、权益、推荐和装备如何组合？** | 多笔进行中订单的聚合/排序、每种状态的主操作、跨装备筛选与切换保留、商品推荐匹配及无结果/查询失败反馈。装备库当前选择返回首页不显示已选装备。对应 GAP-040、GAP-049、GAP-050。 |
| **P2** | **消息通知如何真正发送和恢复？** | 临近预约阈值、消息模板/字段、订阅权限、失败重试/送达口径、失效链接和跨账号校验；门店取消/退款是否纳入通知。对应 GAP-019。 |
| **P2** | **原型的无障碍与评审状态是否要纳入正式组件规范？** | README 记录退款成功色在白底上的文字对比度不足 4.5:1；多个原生按钮/弹窗是为演示补充的工程实现，不一定是 Vitamin 组件能力。需设计系统确认状态色、焦点和生产组件边界。 |

## 4. 已发现的原型/文档不一致

1. **取消与退款冲突（最高优先级）**：`index.html` 的演示边界限定待付款整单取消；`10-service-order-detail.html` 和 README 展示已支付整单取消及全额退款；UX Spec / DEC-043 将已支付资金处置暂缓。建议先定业务规则，再决定哪些交互保留为“待评审状态”。
2. **预约路径顺序不一致**：2026-11-02 预约决定支持详情查档期、结算选“现在预约/暂不预约”；`05-order-checkout.html` 有相应选项，但 `index.html` 的流程图仍排成支付后预约。应统一流程图、页面文字和状态入口。
3. **直接到店被流程图简化**：UX Spec 有 D 路径和现场项目/费用确认边界；原型只提供状态预览，没有现场取号或现场交易流程。
4. **退款通知超出已确认事件**：基础六类事件之外，消息页的门店取消和退款通知明确只是新增建议。
5. **预约结果页面仍有旧入口**：`06-appointment-result.html`、`07-appointment-detail-cancel.html` 仍在目录中；当前规范将预约结果/信息收敛到服务订单，不把结果弹层视为独立流程节点。主流程应以订单详情承载为准，旧页需标识为历史/兼容入口或决定是否保留。
6. **规范与演示快照边界**：`vitamin/` 是组件参考快照而非生产组件；业务流程由父目录 HTML/JS 模拟。需要避免把快照组件能力、示例金额、固定 2026-10-26 至 11-01 日历或浏览器本地状态当成生产约定。

## 5. 建议评审顺序

1. 先确认 P0：整单取消/退款政策，以及“现在预约”时支付与资源预占的先后。
2. 再确认权益和未知故障是否有可落地的建单、资格、报价与恢复规则。
3. 定义门店签到/队列与订单状态权威来源，再补齐直接到店和服务完成边界。
4. 最后收敛首页聚合、消息授权/送达、设计系统与无障碍验收。

在上述规则确认前，原型适合作为流程评审和状态讨论工具，不宜作为生产验收清单或业务承诺。

## 参考入口

- [服务全流程与演示边界](./index.html)
- [服务原型说明](./README.md)
- [Service as Offer UX Spec](../design/service-as-offer-ux-spec.html)
- [UX 决策记录](../design/ux-decision-log.md)
