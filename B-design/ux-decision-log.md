# iCare 预约排号 · UX 决策记录

状态：门店侧旅程和设计评审版发布已确认；生产接入保持阻塞。版本：2026-12-25。

## 旅程候选与适用性

| 候选 | 类型与范围 | 可定位的确认 | 本轮采用范围与阻塞 |
| --- | --- | --- | --- |
| [Service as Offer 用户使用 Journey](../context/prd/service-as-offer-user-journey.md)，2026-10-26 | C 端 To-be；顾客预约、签到与接待，采用 §3.2 阶段 04–06、§4 路径 D 作为交接定位；明确不覆盖 B 端独立界面 | [原 C 端决策记录](../design/ux-decision-log.md#dec-043-服务订单预约模型与-gap-处置)转录了用户决定；旅程原相对链接不可用 | 只作跨端交接证据。诊断分支建单时点、排号并发、状态同步仍不视为已确认。无 B 端分镜。 |
| 2026-10-27 四路径 To-be HTML（历史路径 `design/service-as-offer-user-journey.html`） | C 端四条顾客路径，外部 ID `JYD-J-001–004`、`JYD-F-001–028` | [原 C 端决策记录](../design/ux-decision-log.md)保留 `JYD-DEC-001` 的用户原答；本轮未在仓库找到对应 HTML | 不猜测分镜对应关系，也不把 C 端范围批准当成 B 端批准；历史 `JYD-GAP-002–010` 未解除。 |
| [顾客旅程与系统交互时序图](../context/prd/系统交互流程时序图.md)，路径 A | 跨端流程参考，含技师查看排号、接待及 iCare 工单关联；有两套履约方案，无分镜 ID | 未发现对某套 B 端旅程的确认 | 复用签到至技师接待的交接，不采用历史独立预约单建模或任一履约方案为本轮决定。 |
| [Repair 购买前与购买后旅程研究提炼](../context/united-reference/repair-pre-post-purchase-journey.md)，2026-10 | 欧洲自行车顾客研究，不是 iCare 店员任务旅程 | 无适用的本轮 B 端确认 | 不外推到门店工作台，不参与本轮分镜。 |
| [iCare B 端旅程](./icare-booking-queue-user-journey.html)及[工作记录](./icare-booking-queue-journey-notes.md)，2026-12-25 draft.1 | B 端 To-be：查预约、接待已排号顾客、开始服务及取消排队；`JYD-J-001–002`、`JYD-F-001–007` | DEC-006 / JYD-DEC-006，本轮用户明确采用；局部规则见 DEC-001–005 | 失败恢复和结果核实的具体契约保持未决。不覆盖 C 端签到、取号及 iCare 单据内履约。 |

## 当前证据

| ID | 来源 | 内容与边界 |
| --- | --- | --- |
| EV-001 | 本轮用户需求，第 1–2 点 | iCare 菜单单独设「预约排号」；「查看预约单」平铺指定字段，按起止日期筛选、正序，无筛选从今日起显示并分页。列表无行操作。 |
| EV-002 | 本轮用户需求，第 3 点 | 「当日排号」显示已签到排号的当日记录及指定字段，按号码正序；待服务行可开始服务或取消排队，其他状态无按钮；iCare 单据创建成功后跳转对应单据。 |
| EV-003 | 本轮企业微信截图 | 可见 iCare 桌面左侧导航、顶部栏及 Bookings 列表；仅为外壳参考。截图中的日/周切换、创建预约及旧行操作并非本轮需求。 |
| EV-004 | C 端 Journey §3.2 阶段 04–06、§4 路径 D；原决策记录 EV-056 / DEC-043 | 预约安排属于服务订单，没有独立预约单；顾客预约到店签到或直接到店取号，直接到店不补建预约安排。排号、服务订单、交易单与 iCare 工单不等同。 |
| EV-005 | 系统交互时序图路径 A；[历史 PRD](../context/prd/_[Service%20as%20Offer]%20Requirement%20Specification.md) §13.1 | 技师可接收排号信息，维保履约有关联 iCare 工单；历史资料也曾描述独立预约单。历史口径不能覆盖 EV-004，iCare B 端是否另有编号待确认。 |

### GAP-001：跨端预约记录的标识口径

- Requirement: Intake scope (pending decomposition)
- Question: iCare 两张列表的「预约单号」指哪一个编号？
- Affected surface or state: 查看预约单、当日排号（有预约的记录）。
- Impact: 决定两张列表如何指向同一笔预约安排，以及是否需要另一个编号来源；不预设门店侧新增业务对象。
- Recommendation: **A — 复用 C 端服务订单编号**；与已确认的 C 端对象模型一致，不为列表另建预约单。
- Alternatives: B — 使用已有独立预约编号（须有上游字段）；C — 此轮不定字段，交数据负责人确认，相关映射保持阻塞。
- Smallest confirmation: 选择编号来源，或明确暂缓。
- Evidence / owner: EV-001、EV-002、EV-004、EV-005 / 当前用户。
- Parent GAP: None
- Depends on: None
- Invalidates: None
- Branch: journey
- Parent status: Closed
- Status: Confirmed — DEC-001
- Next question: Recompute from the state loop

对应旅程缺口：`JYD-GAP-001`。

### DEC-001：预约单号使用上游独立预约编号

- Resolves: GAP-001 / Intake scope
- User-confirmed rule: 两张列表里有预约的记录，显示上游已有的独立预约编号，不用 C 端服务订单编号代替。
- Consequence: iCare 读取上游编号；不据此改变 C 端对象模型或要求 iCare 创建预约单。来源系统和具体字段仍待落实。
- Status: Confirmed

### GAP-002：两张列表的门店数据范围

- Requirement: Intake scope (pending decomposition)
- Question: iCare 员工进入该分区时，两张列表的数据限定在哪些门店？
- Affected surface or state: 查看预约单、当日排号。
- Impact: 决定查阅边界及当日队列操作的门店上下文；日期筛选不等于跨店权限。
- Recommendation: **A — 仅当前选中门店**；沿用截图已有门店上下文，不将单店接待与跨店调度混用。
- Alternatives: B — 预约列表跨有权限门店，当日排号仅当前门店；C — 两张列表均覆盖有权限的门店，后续须确定操作限制和号码冲突规则。
- Smallest confirmation: 选择一条门店范围规则。
- Evidence / owner: EV-001、EV-002、EV-003 / 当前用户。
- Parent GAP: None
- Depends on: None
- Invalidates: None
- Branch: journey
- Parent status: Closed
- Status: Confirmed — DEC-002
- Next question: Recompute from the state loop

对应旅程缺口：`JYD-GAP-002`。

### DEC-002：两张列表仅显示当前选中门店

- Resolves: GAP-002 / Intake scope
- User-confirmed rule: 查看预约单和当日排号都只显示 iCare 顶部当前选中门店的记录。
- Consequence: 日期查询和当日队列均在单店上下文中；不扩为跨店查阅或调度。
- Status: Confirmed

### GAP-003：取消排队的业务影响边界

- Requirement: Intake scope (pending decomposition)
- Question: 门店人员取消排队成功时，取消的业务对象是什么？
- Affected surface or state: 当日排号，待服务 → 取消排队。
- Impact: 决定顾客预约及服务订单是否保留，以及后续怎样接待；不能把取消排队当取消预约或整单。
- Recommendation: **A — 仅取消当前排号**；按 C 端已区分的对象边界，保留已有预约、服务订单和支付状态。
- Alternatives: B — 取消当前排号及其关联预约（若有），但保留服务订单和支付状态；C — 暂缓，取消分支保持阻塞。
- Smallest confirmation: 选择一次取消影响哪些业务对象。
- Evidence / owner: EV-002、EV-004 / 当前用户。
- Parent GAP: None
- Depends on: None
- Invalidates: None
- Branch: journey
- Parent status: Closed
- Status: Confirmed — DEC-003
- Next question: Recompute from the state loop

对应旅程缺口：`JYD-GAP-003`。

### DEC-003：取消排队只取消当前排号

- Resolves: GAP-003 / Intake scope
- User-confirmed rule: 只取消当前排号，保留已有预约、服务订单和支付状态。
- Consequence: 不将排号取消显示为预约取消、服务订单取消或支付变更。
- Status: Confirmed

### GAP-004：开始服务后建单结果未知的去向

- Requirement: Intake scope (pending decomposition)
- Question: 点击「开始服务」后，若尚未拿到建单结果，应从哪里继续确认？
- Affected surface or state: 当日排号 → 开始服务 → 超时或结果未知。
- Impact: 决定工作人员是否留在原队列，以及如何避免误跳或重复建单。
- Recommendation: **A — 留在原队列核实结果**；仅确认成功后跳转，未知期间不允许重复发起；符合 EV-002 的跳转前提。
- Alternatives: B — 不在队列内核实，由工作人员通过既有 iCare 工单查询核验（路径待确认）；C — 暂缓，异常分支保持阻塞。
- Smallest confirmation: 指定结果未知时的继续地点和责任。
- Evidence / owner: EV-002 / 当前用户。
- Parent GAP: None
- Depends on: None
- Invalidates: None
- Branch: state-recovery
- Parent status: Closed
- Status: Confirmed — DEC-004
- Next question: Recompute from the state loop

对应旅程缺口：`JYD-GAP-004`。

### DEC-004：建单结果未知时留在当日排号核实

- Resolves: GAP-004 / Intake scope
- User-confirmed rule: 留在当日排号核实，未知期间不重复建单，确认成功后才跳转至对应 iCare 单据。
- Consequence: 请求超时不当作明确失败或建单成功；核实机制和明确失败后的重试仍待定义。
- Status: Confirmed

### GAP-005：取消排队结果未知的去向

- Requirement: Intake scope (pending decomposition)
- Question: 取消排队请求超时、结果未知时，门店人员应从哪里核实？
- Affected surface or state: 当日排号 → 取消排队 → 结果未知。
- Impact: 决定该记录还能否继续被操作，以及何处得到权威结果。
- Recommendation: **A — 留在当日排号核实**；沿用已确认的建单异常去向，结果未知不当成取消成功或直接触发下一次操作。
- Alternatives: B — 交门店值班负责人通过既有排号工具核验，入口及交接待确认；C — 暂缓，结果未知分支保持阻塞。
- Smallest confirmation: 指定取消结果未知的继续地点和责任。
- Evidence / owner: EV-002 / DEC-003 / DEC-004 / 当前用户。
- Parent GAP: None
- Depends on: DEC-003
- Invalidates: None
- Branch: state-recovery
- Parent status: Closed
- Status: Confirmed — DEC-005
- Next question: Recompute from the state loop

对应旅程缺口：`JYD-GAP-005`。

### DEC-005：取消排队结果未知时留在当日排号核实

- Resolves: GAP-005 / Intake scope
- User-confirmed rule: 留在当日排号核实；未知期间不重复操作，也不显示为已取消。
- Consequence: 实际取消得到确认之前，不呈现取消成功。核实机制和明确失败后的重试仍待定义。
- Status: Confirmed

### GAP-006：确认 iCare 门店侧旅程版本

- Requirement: Intake scope (pending decomposition)
- Question: 是否采用 draft.1 的 B 端 To-be 旅程作为本轮规范依据？
- Affected surface or state: 查看预约单、当日排号及建单、取消的结果未知回路。
- Impact: 确定规范可依赖的分镜范围，不把尚未定义的反馈和恢复规则视为已批准。
- Recommendation: **A — 采用 draft.1 范围，保留已标注未决项**；该版本覆盖需求主线及已确认异常去向。
- Alternatives: B — 指定要修改或排除的一处旅程范围；C — 暂缓，保留草稿。
- Smallest confirmation: 选择是否采用 `JYD-J-001–002` / `JYD-F-001–007`。
- Evidence / owner: EV-001–005、DEC-001–005 / 当前用户。
- Parent GAP: None
- Depends on: DEC-001–005
- Invalidates: None
- Branch: journey
- Parent status: Closed
- Status: Confirmed — DEC-006
- Next question: Recompute from the state loop

### DEC-006：采用本轮 iCare 门店侧七幕旅程

- Resolves: GAP-006 / Intake scope
- User-confirmed rule: 采用 2026-12-25 draft.1 的 `JYD-J-001–002` / `JYD-F-001–007`，保留已标注未决规则。
- Consequence: 可进入 UX intake。C 端签到、取号及 iCare 工单内履约排除；查询失败、操作失败、未知结果核实等未获实施批准。
- Status: Confirmed

## UX intake

- 产品目标与可观察结果：帮助门店查阅预约、辨认当日签到记录、开始服务并进入对应 iCare 单据，或只取消一条排号（EV-001、EV-002、DEC-003、DEC-006）。
- 角色、触发、入口与前提：门店查阅/接待人员从 iCare「预约排号」进入，已选中门店；队列记录已签到取得排号。功能授权与技术实现仍待落实（DEC-002、DEC-006）。

### GAP-007：界定 iCare 页面视口范围

- Requirement: Intake scope (pending decomposition)
- Question: 本次 UX Spec 验收哪些工作台视口？
- Affected surface or state: 两张列表、日期筛选、分页、队列操作及反馈。
- Impact: 宽表列、控件及横向空间的规范与验收范围不同；旅程文档的窄屏测试不等于本功能要求支持手机。
- Recommendation: **A — 仅桌面 Web，1440×900 主参考、1280×800 最窄验收视口**；截图是桌面工作台，两张列表的列数较多。
- Alternatives: B — 桌面和横向平板，增加 1024×768；C — 仅桌面，采用现行 iCare 已规定的视口（请提供尺寸或标准）。
- Smallest confirmation: 指定视口范围。
- Evidence / owner: EV-003、DEC-006 / 当前用户。
- Parent GAP: None
- Depends on: DEC-006
- Invalidates: None
- Branch: accessibility-responsive
- Parent status: Closed
- Status: Confirmed — DEC-007
- Next question: Recompute from the state loop

### DEC-007：仅桌面 Web 视口

- Resolves: GAP-007 / Intake scope
- User-confirmed rule: 桌面 Web，1440×900 主参考、1280×800 最窄验收视口。
- Consequence: 不将手机或平板纳入产品验收；旅程阅读文档的 390px 测试不代表产品覆盖。
- Status: Confirmed

- 旅程范围及退出：`DEC-006`；已确认建单成功跳转及两种未知结果回队列核实。明确失败的 UI、重试及数据契约尚未规格化。
- 交付：本轮只产出 B 端 UX Spec Markdown 及工作记录，目标为 iCare HTML 实现；不生成页面原型、不实现 iCare 或 C 端代码。

### GAP-008：界定列表查看与队列操作的授权关系

- Requirement: Intake scope (pending decomposition)
- Question: 能查看「当日排号」的当前门店员工，是否都能执行待服务记录上的两个动作？
- Affected surface or state: 当日排号的查看与写操作；菜单入口授权。
- Impact: 决定是否存在只读员工、操作按钮授权状态及排队操作的验收主体。
- Recommendation: **A — 沿用现有 iCare 授权，分开判断查看与写操作**；不新增角色名称，也不把只读权限扩为可修改队列。
- Alternatives: B — 使用统一授权给两张列表及待服务行的操作；C — 指定 iCare 权限负责人，本轮暂不确认规则。
- Smallest confirmation: 指定查看与写操作是分开授权还是共用一个权限。
- Evidence / owner: EV-002、EV-003、DEC-002 / 当前用户。
- Parent GAP: None
- Depends on: DEC-002
- Invalidates: None
- Branch: scope
- Parent status: Closed
- Status: Confirmed — DEC-008
- Next question: Recompute from the state loop

### DEC-008：iCare 查看与写操作分别授权

- Resolves: GAP-008 / Intake scope
- User-confirmed rule: 沿用 iCare 授权，查看与操作分别判断，存在仅查看员工。
- Consequence: 待服务是状态前提，不替代权限判断；具体权限键及无权限呈现待定义。
- Status: Confirmed

### GAP-009：无障碍验收基线

- Requirement: Intake scope (pending decomposition)
- Question: 两张桌面列表和行操作应按哪一套无障碍基线验收？
- Affected surface or state: 导航、日期输入、表格、分页、行操作和反馈。
- Impact: 确定键盘、焦点、语义、对比度和动态反馈的验收门槛。
- Recommendation: **A — 以 WCAG 2.2 AA 为基线**；复用 iCare 原生组件，但不得因复用跳过两张新页面的验收。
- Alternatives: B — 沿用 iCare 已有的强制无障碍基线（需提供规范或版本）；C — 由 iCare 体验负责人定义，本轮暂保留为阻塞。
- Smallest confirmation: 指定适用基线。
- Evidence / owner: EV-003、DEC-007、DEC-008 / 当前用户。
- Parent GAP: None
- Depends on: DEC-007
- Invalidates: None
- Branch: accessibility-responsive
- Parent status: Closed
- Status: Confirmed — DEC-009
- Next question: Recompute from the state loop

### DEC-009：以 WCAG 2.2 AA 为无障碍基线

- Resolves: GAP-009 / Intake scope
- User-confirmed rule: WCAG 2.2 AA，覆盖键盘、焦点、表格语义、对比度和动态反馈。
- Consequence: 两个桌面视口都需验证，新页面不因复用外壳组件豁免。
- Status: Confirmed

### GAP-010：本轮规范的本地化覆盖

- Requirement: Intake scope (pending decomposition)
- Question: 本次规范需要覆盖哪些 UI 语言？
- Affected surface or state: 菜单、表头、控件、状态和异常反馈。
- Impact: 决定是否需要额外语言验收与长文本溢出覆盖；截图的 ZH 与 English 混排不能证明所有语种都在范围内。
- Recommendation: **A — 本轮只验收简体中文**；需求已提供中文标签，保留现有 iCare 本地化机制。
- Alternatives: B — 简体中文和英语同时纳入；C — 沿用 iCare 的完整已支持语种，由负责人提供清单。
- Smallest confirmation: 指定语言覆盖。
- Evidence / owner: EV-001–003 / 当前用户。
- Parent GAP: None
- Depends on: DEC-007
- Invalidates: None
- Branch: content-data
- Parent status: Closed
- Status: Confirmed — DEC-010
- Next question: Recompute from the state loop

### DEC-010：本轮只验收简体中文

- Resolves: GAP-010 / Intake scope
- User-confirmed rule: 本轮只验收简体中文，保留现有 iCare 本地化机制。
- Consequence: 不承诺新英语或其他语种翻译；需求中的渠道、队伍和品类标签不可混用。
- Status: Confirmed

### GAP-011：指定 UX 规范验收责任方

- Requirement: Intake scope (pending decomposition)
- Question: 谁负责对照本轮 UX Spec 签收实现结果？
- Affected surface or state: 两张列表、建单跳转、取消及异常路径的实现验收。
- Impact: 确定验收归属；不把规范检查当生产通过。
- Recommendation: **A — iCare 产品负责人签收，iCare QA 执行用例**；门店业务规则仍需由相应负责人核对。
- Alternatives: B — 门店业务负责人签收，iCare QA 执行用例；C — 暂缓指派，实施验收保持阻塞。
- Smallest confirmation: 指定签收角色。
- Evidence / owner: EV-001、EV-002、DEC-007–010 / 当前用户。
- Parent GAP: None
- Depends on: DEC-006
- Invalidates: None
- Branch: validation
- Parent status: Closed
- Status: Confirmed — DEC-011
- Next question: Recompute from the state loop

### DEC-011：iCare 产品签收，iCare QA 执行

- Resolves: GAP-011 / Intake scope
- User-confirmed rule: iCare 产品负责人签收，iCare QA 执行用例。
- Consequence: 验收以正式实现对照规范和用例的结果为准；旅程文档的浏览器检查不等于功能验收。
- Status: Confirmed

### GAP-012：确认 UX intake 范围

- Requirement: Intake scope (pending decomposition)
- Question: 是否按以下范围开始需求分解？
- Affected surface or state: 本轮 iCare 预约排号 UX Spec。
- Impact: 确定需求拆分边界；未提供的实现契约不能默认为已确认。
- Recommendation: **A — 采用下述范围并进入需求分解**；不扩大已批准 B 端旅程。
- Alternatives: B — 指定一处要改的范围；C — 暂缓，保留已确认旅程；D — 取消本轮规范。
- Smallest confirmation: 选择上述范围是否成立。
- Evidence / owner: EV-001–005、DEC-001–011 / 当前用户。
- Parent GAP: None
- Depends on: DEC-001–011
- Invalidates: None
- Branch: scope
- Parent status: Closed
- Status: Confirmed — DEC-012
- Next question: Recompute from the state loop

范围摘要：门店查阅和接待人员在 iCare 当前门店上下文中，从独立菜单分区访问「查看预约单」及「当日排号」。只读查阅、待服务的授权队列操作、建单跳转、仅取消排号和未知结果恢复都在范围内；C 端签到/取号、跨店调度和单据内履约在范围外。交付 Markdown UX Spec，目标为现有 iCare 桌面 Web 外壳和组件；只验收简体中文、1440×900 和 1280×800、WCAG 2.2 AA。iCare 产品签收，QA 执行。具体路由、设计 token、权限键、来源字段/状态字典、隐私及埋点契约待逐项确认或记录为阻塞，不增加未经要求的功能。

### DEC-012：确认 intake 范围

- Resolves: GAP-012 / Intake scope
- User-confirmed rule: 按上述入门范围开始需求分解。
- Consequence: 须先呈现完整需求及覆盖清单，再开展逐需求决策。不视具体契约为已确认。
- Status: Confirmed

## 需求库存与覆盖清单 · 结构已确认

主体均为当前所选门店、拥有相应 iCare 权限的门店工作人员（DEC-002、DEC-008）。同一体验中的中间状态和恢复作为相应结果的子项，不跨需求混放。

| 需求 | 触发 → 目标表面 → 可观察结果及验收 | 旅程 / 来源 |
| --- | --- | --- |
| REQ-001 | 未设日期，从菜单进入查看预约单 → 该店今日起的记录按正序分页平铺，可逐页查阅，无行操作 | JYD-F-001 / EV-001、DEC-001–002、006、008、012 |
| REQ-002 | 输入起止日期 → 查看预约单 → 该店所选日期内的记录按正序平铺，无行操作 | JYD-F-002 / EV-001、DEC-001–002、006、008、012 |
| REQ-003 | 为接待进入当天队列 → 当日排号 → 仅该店当天已签到排号记录，按号码正序；待服务且有权限才可操作 | JYD-F-003 / EV-002、EV-004、DEC-002、006、008、012 |
| REQ-004 | 授权人员选择待服务行的开始服务 → 当日排号 / iCare 单据 → 确认工单创建后自动打开对应单据；未知回队列核实、不重复创建 | JYD-F-004–005 / EV-002、DEC-004、006、008、012 |
| REQ-005 | 授权人员选择待服务行的取消排队 → 当日排号 → 仅所选排号被取消；未知回队列核实、不重复操作，不显示为已取消 | JYD-F-006–007 / EV-002、DEC-003、005–006、008、012 |

intake GAP-001 / DEC-001 → REQ-001–003；GAP-002 / DEC-002 → REQ-001–005；GAP-003 / DEC-003 与 GAP-005 / DEC-005 → REQ-005；GAP-004 / DEC-004 → REQ-004；GAP-006–012 / DEC-006–012 → REQ-001–005。

### 共享覆盖（以下每行分别适用于 REQ-001–005）

每行默认适用于 1440×900 和 1280×800（DEC-007）。`E` = Evidence，`C` = Confirmed，`B` = Owner-blocked（本轮原子核对前的待决项，列出待确认责任职能，不表示已接受），`NA` = Not applicable（附理由）。行内表述依次是检查项；状态 / 追踪；依赖；待确认责任方（仅 B）。

| 维度 / 表面 | 原子检查 | 状态 / 追踪 | 依赖 / 待确认责任方 |
| --- | --- | --- | --- |
| 旅程 / 外壳 | 当前门店是读取或操作上下文 | C / DEC-002 | 无 |
| IA / 菜单 | 单独「预约排号」分区 | E / EV-001 | 在 iCare 外壳 |
| IA / 菜单 | 同一个页面切换「查看预约单」与「当日排号」视角 | C / DEC-014 | 独立分区 |
| IA / 菜单 | 首次进入且无已保存视角时显示查看预约单 | C / DEC-015 | 同页切换 |
| IA / 同页视角 | 切回查看预约单时重置为今日起、第一页 | C / DEC-016 | 同页切换，不含切店或退出 |
| IA / 菜单 | 当前项标识 | B / EV-003 | 导航结构 / iCare UX |
| IA / 外壳 | 预约视角切店后重置查询，不显示旧门店结果；队列切店处置另核对 | C（预约）/ DEC-017；B（队列）/ DEC-002 | 门店上下文 / iCare 产品 |
| 状态 / 外壳 | 分区内单独缺少预约查看权限 | NA / DEC-018；有分区查看权即能看两个视角 | 无 |
| 状态 / 外壳 | 无分区访问权限的现有 iCare 外壳行为 | B / DEC-008、018 | iCare 权限 / iCare 产品 |
| 状态 / 外壳 | 无有效门店或上下文不可用结果 | B / DEC-002 | 门店选择器 / iCare 产品 |
| 内容 / 全部 | 简体中文及复用本地化机制 | C / DEC-010 | 外壳 |
| 内容 / 全部 | 涉及会员信息的展示合规 | B / EV-001–002 | 字段权限 / 数据隐私负责人 |
| 响应 / 1440×900 | 默认视口的内容层级 | B / DEC-007 | 页面结构 / iCare UX |
| 响应 / 1440×900 | 导航与交互布局 | B / DEC-007 | 外壳组件 / iCare UX |
| 响应 / 1440×900 | 溢出承载位置 | B / DEC-007 | 各表面内容 / iCare UX |
| 响应 / 1280×800 | 最窄视口的内容层级 | B / DEC-007 | 页面结构 / iCare UX |
| 响应 / 1280×800 | 导航与交互布局 | B / DEC-007 | 外壳组件 / iCare UX |
| 响应 / 1280×800 | 溢出承载位置 | B / DEC-007 | 各表面内容 / iCare UX |
| 无障碍 / 全部 | WCAG 2.2 AA | C / DEC-009 | 两个视口 |
| 无障碍 / 全部 | DOM / 焦点顺序 | B / DEC-009 | 页面结构 / iCare UX |
| 无障碍 / 全部 | 键盘操作 | B / DEC-009 | 控件选型 / iCare UX |
| 无障碍 / 全部 | 控件名称、状态与值 | B / DEC-009 | 控件选型 / iCare UX |
| 无障碍 / 全部 | 对比度验收 | B / DEC-009 | iCare token / iCare UX |
| 无障碍 / 全部 | 指针目标尺寸验收 | B / DEC-009 | iCare 组件 / iCare UX |
| 无障碍 / 全部 | 状态及错误宣告 | B / DEC-009 | 各状态 UI / iCare UX |
| 交付 / 全部 | 语义 HTML landmarks 和层级 | B / DEC-012 | 外壳 / iCare 前端 |
| 交付 / 全部 | 实际路由及刷新/返回契约 | B / DEC-012 | iCare 路由 / iCare 前端 |
| 交付 / 全部 | iCare 组件边界 | B / DEC-012 | 外壳 / iCare 前端 |
| 交付 / 全部 | CSS token 与布局契约 | B / DEC-012 | iCare 组件库 / iCare 前端 |
| 交付 / 全部 | 埋点与是否允许采集字段 | B / DEC-012 | 数据隐私 / iCare 产品 |
| 交付 / 全部 | 数据与权限可行性复核 | B / DEC-008、012 | 上游接入 / iCare 技术 |
| 验收 / 全部 | iCare 产品签收、QA 执行 | C / DEC-011 | 实现 |
| 验收 / 全部 | 目标浏览器与用例确认 | B / DEC-007、011 | 支持矩阵 / iCare QA |

### REQ-001 · 查看预约单（默认，两个视口）

| 维度 | 原子检查 | 状态 / 追踪 | 依赖 / 待确认责任方 |
| --- | --- | --- | --- |
| 旅程 | 入口打开且未设日期 → 查看今日起的本店列表 | E / EV-001、DEC-002、006 | 共享入口 |
| IA | 预约列表为逐条平铺，行无操作 | E / EV-001 | 预约数据 |
| IA | 列分组及固定列是否需要 | B / EV-001 | 字段及溢出 / iCare UX |
| 默认 | 以今日为起点 | E / EV-001 | 门店今日规则 |
| 默认 | 今日以北京时间计算 | C / DEC-021 | Asia/Shanghai |
| 成功 | 按预约时段开始时间升序 | C / DEC-019 | 上游数据 |
| 成功 | 同一开始时间以稳定的上游唯一键排序 | C / DEC-020 | 稳定分页；具体字段仍待数据契约 |
| 交互 | 正序分页 | E / EV-001 | 稳定排序 |
| 交互 | 分页控件与页大小 | B / EV-001 | 列表布局 / iCare UX |
| 加载 | 首次加载保留表头，表身显示加载状态 | C / DEC-024 | 查询状态 |
| 加载 | 翻页中的可见反馈 | B / EV-001 | 查询状态 / iCare UX |
| 空 | 无未来预约的反馈 | B / EV-001 | 查询成功 / iCare UX |
| 部分 | 单字段缺失或行数据不完整反馈 | B / DEC-001 | 上游契约 / iCare 产品 |
| 错误恢复 | 列表区内报错，可重试当前请求 | C / DEC-023 | 沿用当前门店及目标页 |
| 不可用 | 上游不可用时的反馈 | B / EV-001 | 错误分类 / iCare 技术 |
| 内容 | 预约单号、打码手机号、会员卡号、预约时段、预约门店、服务内容、服务品类、预约单状态、服务单号、支付状态、渠道均必有表头 | E / EV-001、DEC-001 | 上游字段 |
| 内容 | 上游独立预约编号来源的字段定位 | B / DEC-001 | 数据字典 / 数据负责人 |
| 内容 | 品类、状态和渠道枚举映射 | B / EV-001 | 数据字典 / 数据负责人 |
| 验证及破坏性 | 默认只读，无输入提交、行级修改、取消或撤销 | NA / EV-001；日期输入在 REQ-002 | 只读 |
| 交付 | 默认查询参数与分页数据协议 | B / EV-001 | 查询和分页 / iCare 技术 |

### REQ-002 · 查看预约单（已选择日期范围，两个视口）

| 维度 | 原子检查 | 状态 / 追踪 | 依赖 / 待确认责任方 |
| --- | --- | --- | --- |
| 旅程 | 有明确起止日期 → 查本店该范围 → 逐条阅读 | E / EV-001、DEC-002、006 | REQ-001 |
| IA | 与默认态共享只读列表和字段 | E / EV-001 | REQ-001 字段及列组 |
| 交互 | 筛选提交时机 | B / EV-001 | 日期控件 / iCare UX |
| 交互 | 清空日期后返回默认列表 | B / EV-001 | 默认查询 / iCare UX |
| 交互 | 筛选后分页与页码重置 | B / EV-001 | REQ-001 分页 / iCare 产品 |
| 验证 | 日期端点包含方式 | B / EV-001 | 门店时区 / iCare 产品 |
| 验证 | 日期只填一个端点时的规则 | B / EV-001 | 日期控件 / iCare 产品 |
| 验证 | 起日晚于结束日时的反馈 | B / EV-001 | 日期控件 / iCare UX |
| 加载 | 更换范围期间的反馈 | B / EV-001 | 筛选提交 / iCare UX |
| 成功 | 范围内正序平铺 | E / EV-001 | REQ-001 排序与字段 |
| 空 | 选定日期无记录时的反馈 | B / EV-001 | 成功空结果 / iCare UX |
| 部分、不可用 | 继承默认态数据缺口与服务不可用规则 | B / EV-001 | REQ-001 对应状态 / iCare 产品 |
| 错误恢复 | 查询失败时保留的日期及恢复入口 | B / EV-001 | 日期状态 / iCare UX |
| 破坏性 | 日期筛选不修改记录，无撤销契约 | NA / EV-001；列表只读 | 只读 |
| 交付 | 范围查询参数、格式及请求事件 | B / EV-001 | 端点及提交规则 / iCare 技术 |

### REQ-003 · 当日排号（浏览，两个视口）

| 维度 | 原子检查 | 状态 / 追踪 | 依赖 / 待确认责任方 |
| --- | --- | --- | --- |
| 旅程 | 门店已有签到排号 → 当日列表 → 辨认记录 | E / EV-002、DEC-002、006 | C 端交接 |
| IA | 队列分组和两类队伍的排列 | B / EV-002 | 队伍及号码规则 / iCare 产品 |
| 默认 | 只显示当天的已签到排号 | E / EV-002 | 门店今日规则 |
| 成功 | 排队号码按正序 | E / EV-002 | 上游号码 |
| 成功 | 同号或跨队伍号的确定性次序 | B / EV-002 | 队伍及号码规则 / iCare 产品 |
| 权限 | 待服务是行操作前提，另检查写权限 | C / DEC-008、EV-002 | 权限模型 |
| 权限 | 只读员工如何看到操作列 | B / DEC-008 | 权限模型 / iCare UX |
| 加载 | 打开及更新期间的反馈 | B / EV-002 | 状态订阅或加载 / iCare UX |
| 空 | 没有已签到排号的反馈 | B / EV-002 | 成功空结果 / iCare UX |
| 部分 | 没有预约的当日记录的空值表现 | B / EV-004、DEC-001 | 直接到店交接 / iCare 产品 |
| 不可用 | 队列来源不可用时的反馈 | B / EV-002 | 错误分类 / iCare 技术 |
| 错误恢复 | 查询或更新失败的恢复入口 | B / EV-002 | 队列数据 / iCare UX |
| 内容 | 排队号码、签到时间、队伍、预约单号、打码手机号、会员卡号、预约时间、预约门店、服务内容、服务品类、预约单状态、服务单号、支付状态、渠道表头 | E / EV-002、DEC-001 | 字段映射 |
| 内容 | 排队/预约/支付状态的权威映射与字段来源 | B / EV-002 | 上游状态字典 / 数据负责人 |
| 交互 | 列表更新频率与触发 | B / EV-002 | 排号系统 / iCare 产品 |
| 交互 | 行操作出口 | E / EV-002 | REQ-004、005 |
| 验证及破坏性 | 浏览本身不提交或修改；行操作单独核对 | NA / EV-002；浏览为读取 | REQ-004、005 |
| 交付 | 当日查询与更新事件契约 | B / EV-002 | 门店当日与刷新规则 / iCare 技术 |

### REQ-004 · 当日排号 → iCare 单据（两个视口）

| 维度 | 原子检查 | 状态 / 追踪 | 依赖 / 待确认责任方 |
| --- | --- | --- | --- |
| 旅程 | 已授权且待服务 → 开始服务 → 确认新建后自动打开对应单据 | E / EV-002、DEC-008 | REQ-003 |
| IA | 开始操作在所选行内 | E / EV-002 | REQ-003 操作列 |
| 加载 | 建单期间的动作锁定范围 | B / DEC-004 | 写入状态 / iCare UX |
| 验证 | 状态或权限变化时阻止并反馈 | B / DEC-008 | 后端复核 / iCare 技术 |
| 未知恢复 | 留队列核实，不重复建单 | C / DEC-004 | 建单结果 |
| 未知恢复 | 核实结果的触发及依据 | B / DEC-004 | 结果查询 / iCare 技术 |
| 错误恢复 | 明确失败时的反馈和重试入口 | B / EV-002、DEC-004 | 区分未知 / iCare UX |
| 部分成功 | 工单创建已确认但跳转失败的恢复 | B / EV-002 | 明确工单编号 / iCare UX |
| 成功 | 返回队列时的上下文与刷新 | B / EV-002 | iCare 返回 / iCare UX |
| 不可用 | 建单服务不可用时的反馈 | B / EV-002 | 错误分类 / iCare 技术 |
| 内容 | 行级操作反馈使用的唯一标识 | B / EV-002 | 排号和 iCare 工单 ID / iCare 产品 |
| 交付 | 创建幂等及工单跳转契约 | B / DEC-004 | iCare 单据系统 / iCare 技术 |
| 空 | 行动作仅适用于已有记录 | NA / EV-002；无行即无动作 | REQ-003 |
| 破坏性 | 不取消排号或订单；建单后能否撤销 | B / EV-002；建单为写入 | iCare 业务状态 / iCare 产品 |

### REQ-005 · 当日排号（取消排队，两个视口）

| 维度 | 原子检查 | 状态 / 追踪 | 依赖 / 待确认责任方 |
| --- | --- | --- | --- |
| 旅程 | 已授权且待服务 → 取消所选排号 → 保留预约、服务订单及支付 | C / EV-002、DEC-003、008 | REQ-003 |
| IA | 取消操作在所选行内 | E / EV-002 | REQ-003 操作列 |
| 破坏性 | 是否需二次确认 | B / DEC-003 | 业务风险 / iCare 产品 |
| 破坏性 | 是否可撤销取消 | B / DEC-003 | 排号系统 / iCare 产品 |
| 加载 | 取消中的反馈与动作锁定 | B / DEC-005 | 写入状态 / iCare UX |
| 验证 | 状态或权限变化时阻止并反馈 | B / DEC-008 | 后端复核 / iCare 技术 |
| 成功 | 取消成功后的列表呈现 | B / DEC-003 | 状态字典 / iCare 产品 |
| 未知恢复 | 回队列核实、未知不重复、不报已取消 | C / DEC-005 | 取消结果 |
| 未知恢复 | 核实结果的触发及依据 | B / DEC-005 | 结果查询 / iCare 技术 |
| 错误恢复 | 明确失败反馈和重试入口 | B / DEC-005 | 区分未知 / iCare UX |
| 不可用 | 排号写服务不可用时反馈 | B / EV-002 | 错误分类 / iCare 技术 |
| 内容 | 核对所选记录的显示标识及结果文案 | B / EV-002 | 确认与反馈 / iCare UX |
| 交付 | 取消及结果读取的事件契约 | B / DEC-003、005 | 排号系统 / iCare 技术 |
| 空 | 行动作仅适用于已有记录 | NA / EV-002；无行即无动作 | REQ-003 |
| 部分成功 | 取消已确认但列表未刷新时如何呈现 | B / DEC-003、005 | 确认与列表更新 / iCare UX |

### DEC-013：确认五项需求及覆盖清单

- Resolves: Intake scope / REQ-001–005
- User-confirmed rule: 采用清单的五项需求拆分，按 REQ-001 到 REQ-005 逐项处理。
- Consequence: 可开始 REQ-001；结构确认不批准任何待决规则。
- Status: Confirmed

## REQ-001 决策路径

### GAP-013：预约排号分区的两项入口结构

- Requirement: REQ-001
- Question: 门店人员从 iCare 左侧的「预约排号」进入两项功能时，应使用侧栏子菜单还是分区内导航？
- Affected surface or state: 首次从 iCare 外壳进入查看预约单。
- Impact: 决定从菜单进入或在两个任务间切换的路径；独立分区本身已经确定。
- Recommendation: **A — 左侧菜单独立入口，进入后用区内页级导航切换**；截图侧栏为窄图标轨道，两个中文入口不必挤入现有导航宽度。
- Alternatives: B — 左侧独立分区展开两条子菜单，可直接从侧栏到任一项；需核实现有外壳是否支持二级菜单。
- Smallest confirmation: 选择菜单下的两项入口布局。
- Evidence / owner: EV-001、EV-003、DEC-012–013 / 当前用户。
- Parent GAP: None
- Depends on: DEC-013
- Invalidates: None
- Branch: information-architecture
- Parent status: Closed
- Status: Confirmed — DEC-014
- Next question: Recompute from the state loop

后续缺口按此处的覆盖表、旅程与依赖重新激活；涉及其他需求的共享规则在处理对应需求时单独追踪。

### DEC-014：同一页面切换两个视角

- Resolves: GAP-013 / REQ-001，共享至 REQ-002–005
- User-confirmed rule: “放一个页面 但可以有切换视角”。从左侧「预约排号」进入同一页面，在页面内切换「查看预约单」和「当日排号」；不是两张独立页面。
- Consequence: 五项可观察结果及已批准分镜保持不变，两张列表作为同一页面的两个视角。URL 持久化与视角控件语义不由此确定。
- Status: Confirmed

### GAP-014：首次进入的默认视角

- Requirement: REQ-001
- Question: 从侧栏首次进入「预约排号」且没有已保存视角时，默认显示哪一个视角？
- Affected surface or state: 同页面的首次进入。
- Impact: 决定无需额外操作就能看见哪个列表；不决定返回或刷新后的记忆行为。
- Recommendation: **A — 查看预约单**；与用户最初给出的功能顺序一致，直接承接 JYD-F-001 的默认查询。
- Alternatives: B — 当日排号；进门即可接待，查预约需要一次切换。
- Smallest confirmation: 指定没有已保存视角时的默认项。
- Evidence / owner: EV-001、EV-002、DEC-006、DEC-014 / 当前用户。
- Parent GAP: None
- Depends on: DEC-014
- Invalidates: None
- Branch: information-architecture
- Parent status: Closed
- Status: Confirmed — DEC-015
- Next question: Recompute from the state loop

### DEC-015：首次进入默认查看预约单

- Resolves: GAP-014 / REQ-001
- User-confirmed rule: 首次进入且没有已保存的视角时，默认显示「查看预约单」。
- Consequence: 默认进入今日起的预约列表；不推定存在视角保存能力。
- Status: Confirmed

### GAP-015：切换视角后的返回行为

- Requirement: REQ-001
- Question: 从「当日排号」切回「查看预约单」时，是否保留本次页面会话中的预约查询状态？
- Affected surface or state: 同页视角切换，不含退出页面或切换门店。
- Impact: 决定来回查看和接待时是否需要重复筛选或翻页。
- Recommendation: **A — 同一门店、同次打开期间保留日期和页码**；页内切换不丢失查阅进度，也不跨店复用。
- Alternatives: B — 每次切回都重置成今日起、第一页，保证再次进入看到相同默认态。
- Smallest confirmation: 指定切回时保留还是重置预约列表进度。
- Evidence / owner: EV-001、DEC-002、DEC-014–015 / 当前用户。
- Parent GAP: None
- Depends on: DEC-014
- Invalidates: None
- Branch: information-architecture
- Parent status: Closed
- Status: Confirmed — DEC-016
- Next question: Recompute from the state loop

### DEC-016：切回预约列表时重置查询

- Resolves: GAP-015 / REQ-001，共享至 REQ-002
- User-confirmed rule: 从「当日排号」切回「查看预约单」时，重置为今日起、第一页。
- Consequence: 不恢复原日期或页码；不推定切店或浏览器刷新后的行为。
- Status: Confirmed

### GAP-016：预约列表所在视角切换门店后如何处置旧查询

- Requirement: REQ-001
- Question: 在「查看预约单」中切换顶部当前门店，是否继续使用原日期查询？
- Affected surface or state: 查看预约单 → 顶部切换门店。
- Impact: 确定新店首次显示的查询范围；两种选项都不能保留或短暂显示旧店的记录。
- Recommendation: **A — 新店重新从今日起、第一页查询**；与切回视角重置的决定一致，不继承原店查看进度。
- Alternatives: B — 在新店沿用原日期范围（如有），但始终从第一页开始，便于比较同段日期。
- Smallest confirmation: 指定新店是否继承原日期范围。
- Evidence / owner: DEC-002、DEC-016 / 当前用户。
- Parent GAP: None
- Depends on: DEC-002
- Invalidates: None
- Branch: information-architecture
- Parent status: Closed
- Status: Confirmed — DEC-017
- Next question: Recompute from the state loop

### DEC-017：预约视角切店后重置查询

- Resolves: GAP-016 / REQ-001，共享至 REQ-002
- User-confirmed rule: 新门店从今日起、第一页重新查询，不显示旧门店记录。
- Consequence: 不继承原门店的日期或页码；队列视角的待核实操作不由此决定。
- Status: Confirmed

### GAP-017：拒绝查看时的入口可见性

- Requirement: REQ-001
- Question: 员工没有查看预约单权限时，是否仍展示「查看预约单」切换项？
- Affected surface or state: 员工可进入预约排号分区，但没有查看预约单权限。
- Impact: 决定用户能否看到不可访问功能的入口；两种方案都不加载未授权预约数据。
- Recommendation: **A — 隐藏无权限的预约视角**；不让店员选择无法阅读的列表。若只授权当日排号，默认进入该视角。
- Alternatives: B — 保留预约视角入口，选择后显示 iCare 标准无权限反馈，不加载数据。
- Smallest confirmation: 指定没有预约查看权限时的入口是否可见。
- Evidence / owner: DEC-008、DEC-014–015 / 当前用户。
- Parent GAP: None
- Depends on: DEC-008
- Invalidates: None
- Branch: information-architecture
- Parent status: Closed
- Status: Confirmed — DEC-018
- Next question: Recompute from the state loop

### DEC-018：两个视角共用查看授权

- Resolves: GAP-017 / REQ-001，共享至 REQ-002–005
- User-confirmed rule: “不存在这个情况 都有权限的”。在可查看该分区的员工范围内，不存在只可查看当日排号、不可查看预约单的角色；两个视角都可看。
- Consequence: 不设计分区内单视角拒绝状态；DEC-008 的队列写操作仍单独授权。未推定所有 iCare 账号都能进入该分区。
- Status: Confirmed

### GAP-018：预约记录的正序主键

- Requirement: REQ-001
- Question: 默认预约列表的“正序”按哪个字段排序？
- Affected surface or state: 查看预约单 → 今日起分页列表。
- Impact: 决定跨日及同日预约的阅读顺序；同一开始时间的并列次序另行核对。
- Recommendation: **A — 按预约时段开始时间升序**；门店按到店时间安排接待，而不是按录单先后。
- Alternatives: B — 按预约创建时间升序，优先呈现最早录入的预约。
- Smallest confirmation: 指定主排序字段。
- Evidence / owner: EV-001、DEC-002、DEC-015 / 当前用户。
- Parent GAP: None
- Depends on: DEC-015
- Invalidates: None
- Branch: information-architecture
- Parent status: Closed
- Status: Confirmed — DEC-019
- Next question: Recompute from the state loop

### DEC-019：以预约时段开始时间升序

- Resolves: GAP-018 / REQ-001，共享至 REQ-002
- User-confirmed rule: 按预约时段开始时间升序，不按创建时间。
- Consequence: 默认及筛选预约共用主排序；同一开始时间的次序不由此确定。
- Status: Confirmed

### GAP-019：同一开始时间的稳定次序

- Requirement: REQ-001
- Question: 同一门店、同一预约时段开始时间的预约，按什么顺序排列？
- Affected surface or state: 查看预约单 → 同时段记录跨分页。
- Impact: 避免同一数据快照在重复查询或翻页时次序抖动；不指定业务优先级。
- Recommendation: **A — 上游提供稳定唯一键作为第二排序键**；不要求人从预约编号推断录入时间，也避免相同时间和不同来源下分页不稳定。
- Alternatives: B — 按创建时间先后排列；创建时间相同仍须技术使用稳定唯一键。
- Smallest confirmation: 指定并列是否表达创建顺序，还是仅要求稳定。
- Evidence / owner: EV-001、DEC-001、DEC-019 / 当前用户。
- Parent GAP: None
- Depends on: DEC-019
- Invalidates: None
- Branch: information-architecture
- Parent status: Closed
- Status: Confirmed — DEC-020
- Next question: Recompute from the state loop

### DEC-020：并列时使用稳定唯一键

- Resolves: GAP-019 / REQ-001，共享至 REQ-002
- User-confirmed rule: 相同预约开始时间只要求排序稳定，以上游唯一键作为第二排序键。
- Consequence: 不按创建时间推定优先级。具体唯一键及分页协议留给数据契约。
- Status: Confirmed

### GAP-020：「今日」的时间基准

- Requirement: REQ-001
- Question: 列表中「今日」以哪个时区计算？
- Affected surface or state: 查看预约单无日期范围时的起点。
- Impact: 决定跨日时哪些预约进入默认列表；队列使用相同基准仍需在 REQ-003 核对。
- Recommendation: **A — 当前门店业务时区**；同店员工保持一致，不受浏览器时区影响。
- Alternatives: B — 全部固定为北京时间（Asia/Shanghai）；C — 由 iCare 产品明确既有业务日口径，当前保持阻塞。
- Smallest confirmation: 指定今日的时间基准。
- Evidence / owner: EV-001、DEC-002、DEC-019 / 当前用户。
- Parent GAP: None
- Depends on: DEC-002
- Invalidates: None
- Branch: state-recovery
- Parent status: Closed
- Status: Confirmed — DEC-021
- Next question: Recompute from the state loop

### DEC-021：从北京时间计算默认预约列表的今日

- Resolves: GAP-020 / REQ-001，共享至 REQ-002 的日期解释
- User-confirmed rule: 统一采用北京时间（Asia/Shanghai）。
- Consequence: 默认查询起点是北京时间当日 00:00，不由员工浏览器时区决定。REQ-003 的当天口径留待对应需求核对。
- Status: Confirmed

### GAP-021：无有效当前门店时的恢复入口

- Requirement: REQ-001
- Question: 顶栏没有有效的当前门店时，预约视角应如何引导员工恢复？
- Affected surface or state: 查看预约单 → 门店上下文缺失或不可用。
- Impact: 当前门店是读取前提；没有有效门店不能把列表显示成「没有预约」或查询其他门店。
- Recommendation: **A — 留在预约排号页，提示通过顶栏选择门店**；复用截图已有门店入口，不另增门店选择流程。
- Alternatives: B — 直接打开 iCare 现有门店选择器后再进入列表；需确认该外壳支持程序触发。
- Smallest confirmation: 指定由用户打开顶栏，还是自动打开已有选择器。
- Evidence / owner: EV-003、DEC-002、DEC-017 / 当前用户。
- Parent GAP: None
- Depends on: DEC-002
- Invalidates: None
- Branch: state-recovery
- Parent status: Closed
- Status: Confirmed — DEC-022
- Next question: Recompute from the state loop

### DEC-022：无有效门店时提示使用顶栏选择

- Resolves: GAP-021 / REQ-001，共享至 REQ-002
- User-confirmed rule: 留在预约排号页，提示通过顶栏选择门店。
- Consequence: 不自动开选择器、不查询其他门店、不呈现为数据为空。
- Status: Confirmed

### GAP-022：预约只读查询失败的恢复入口

- Requirement: REQ-001
- Question: 默认预约列表加载失败之后，允许员工在哪里重试？
- Affected surface or state: 查看预约单 → 初次加载或翻页报错。
- Impact: 决定失败能否低成本恢复，而不是误认为没有预约。
- Recommendation: **A — 列表区内报错并提供重试当前请求**；保留当前门店和目标页，不要求员工刷新或重新进分区。
- Alternatives: B — 使用 iCare 现有全局错误与刷新入口，列表内不再提供重试。
- Smallest confirmation: 指定由列表区还是外壳提供恢复操作。
- Evidence / owner: EV-001、DEC-017、DEC-022 / 当前用户。
- Parent GAP: None
- Depends on: DEC-017
- Invalidates: None
- Branch: state-recovery
- Parent status: Closed
- Status: Confirmed — DEC-023
- Next question: Recompute from the state loop

### DEC-023：在列表区重试预约只读查询

- Resolves: GAP-022 / REQ-001
- User-confirmed rule: 在列表区显示错误和重试按钮，重试该次请求。
- Consequence: 初次加载或翻页失败不误显示为空，也不要求重新进分区；保留当前门店与目标页。
- Status: Confirmed

### GAP-023：预约列表首次查询中的反馈

- Requirement: REQ-001
- Question: 首次打开预约列表且请求未返回时，列表区应显示哪种加载反馈？
- Affected surface or state: 查看预约单 → 初次加载。
- Impact: 用户是否在加载期间就能看见表格结构，以及如何区分加载与空结果。
- Recommendation: **A — 保留表头，表身显示加载状态**；让布局稳定且直观区分加载、空及错误。
- Alternatives: B — 列表区先显示通用加载占位，返回后显示表头及结果。
- Smallest confirmation: 指定加载期间是否显示表头。
- Evidence / owner: EV-001、DEC-023 / 当前用户。
- Parent GAP: None
- Depends on: DEC-023
- Invalidates: None
- Branch: state-recovery
- Parent status: Closed
- Status: Confirmed — DEC-024
- Next question: Recompute from the state loop

### DEC-024：预约列表首次加载时保留表头

- Resolves: GAP-023 / REQ-001
- User-confirmed rule: 先显示表头，表身显示加载状态。
- Consequence: 加载、成功空结果和错误反馈不能互相替代；翻页时的反馈仍待确认。
- Status: Confirmed

### GAP-024：常规 UX 细节的决策授权

- Requirement: Intake scope
- Question: 剩余常规 UX 细节是否授权本轮代拟定并在发布前集中复核？
- Affected surface or state: 五项需求中尚未闭合的交互、反馈、无障碍及 HTML 表达。
- Impact: 决定是逐个询问，还是逐项记录有依据的设计决定；不改变业务和技术事实的确认责任。
- Recommendation: **A — 授权代拟常规 UX 细节**；仍按需求顺序逐项记录规则和理由，遇到影响业务语义或缺失上游契约便保留阻塞并单问。
- Alternatives: B — 继续逐个询问，包括常规状态和纯展示细节；C — 暂停在现有已确认决定，不生成最终规范。
- Smallest confirmation: 指定是否委托常规 UX 细节。
- Evidence / owner: DEC-006、DEC-012–024 / 当前用户。
- Parent GAP: None
- Depends on: DEC-012
- Invalidates: None
- Branch: scope
- Parent status: Closed
- Status: Confirmed — DEC-025
- Next question: Recompute from the state loop

### DEC-025：授权代拟常规 UX 细节

- Resolves: GAP-024 / Intake scope
- User-confirmed rule: 授权拟定常规细节，逐项记录理由；业务和接口缺口另确认。
- Consequence: 可代定常规展示、交互、语义及无障碍规则，不能代替上游确认业务语义或宣称接口已经存在。
- Status: Confirmed

### GAP-025：预约读取契约的待补归属

- Requirement: REQ-001
- Question: 谁负责落实预约只读查询的真实数据契约？
- Affected surface or state: 查看预约单的接口、稳定排序/分页、实际字段与枚举。
- Impact: 缺少已证实的接口和字段映射，能定义 UI 边界及验收用例，但不能宣称已具备生产接入条件。
- Recommendation: **A — 由 iCare 技术联合预约数据负责人交付**；把实际接口、来源字段/状态字典和稳定分页键列为上线前条件，不阻止规范定义已有证据支持的 UI。
- Alternatives: B — 本轮提供现行接口或数据字典，逐项补齐；C — 暂缓且不指派，预约读取的生产接入及依赖范围保留阻塞。
- Smallest confirmation: 指定由谁落实预约数据契约，或提供可核对的契约。
- Evidence / owner: EV-001、DEC-001、DEC-019–020、DEC-025 / 当前用户确认归属。
- Parent GAP: None
- Depends on: DEC-020
- Invalidates: None
- Branch: content-data
- Parent status: Closed
- Status: Blocked by owner — DEC-026
- Next question: Recompute from the state loop

### DEC-026：预约生产读取契约由技术与数据负责人补齐

- Resolves: GAP-025 / REQ-001，共享至 REQ-002
- User-confirmed rule: iCare 技术联合预约数据负责人补齐；UX 先规格化已确认行为，生产接入保持阻塞。
- Consequence: 不虚构接口、实际字段、枚举或稳定分页键，不宣称为可生产上线。UI 可按照抽象数据契约评审。
- Status: Blocked by owner

### GAP-026：会员卡号的隐私展示口径

- Requirement: REQ-001
- Question: 列表中的会员卡号允许展示完整值吗？
- Affected surface or state: 预约列表会员卡号；同类字段在当日排号同步追踪。
- Impact: 用户明确要求手机号打码，未说明会员卡号；不能把表头需求理解成完整值已获授权。
- Recommendation: **A — 由 iCare 数据隐私负责人确认卡号展示规则，生产交付保持阻塞**；在规范中保留列，不承诺完整卡号，也不虚构掩码格式。
- Alternatives: B — 已有获准的掩码规则，本轮提供后采用；C — 已有获准的完整展示规则，本轮提供其适用权限后采用。
- Smallest confirmation: 指定卡号口径的负责人，或提供已批准规则。
- Evidence / owner: EV-001、EV-002、DEC-008、DEC-025 / 当前用户确认归属。
- Parent GAP: None
- Depends on: DEC-008
- Invalidates: None
- Branch: content-data
- Parent status: Closed
- Status: Deferred by user — DEC-027
- Next question: Recompute from the state loop

### DEC-027：会员卡号展示合规不由本轮设计审批

- Resolves: GAP-026 / REQ-001，共享至 REQ-002–003
- User-confirmed rule: “这个不管 我只负责设计”。本轮不审批完整展示或掩码格式。
- Consequence: 规格保留会员卡号列，仅接收经生产权限与隐私规则批准的可展示值；未审批前不交付真实卡号显示。建议由数据隐私职能处理，未视为用户已指派。
- Status: Deferred by user

## 常规 UX 授权决定与状态审计

以下均基于 DEC-025 代拟，待发布复核，不代表生产组件已提供。各编号只确定一项规则；上游契约均保持独立。

| 决策 | 覆盖及规则 | 依据与理由 |
| --- | --- | --- |
| DEC-028 | 通用：当前视角通过可见选中样式与可访问选中状态同时表达，见页内原生语义或等价标签页模式 | DEC-009、014；颜色不作唯一线索 |
| DEC-029 | 通用：正文内容依次为页标题、视角切换、当前视角控制区、反馈及列表 | EV-001–003；按任务顺序 |
| DEC-030 | 通用：仅列表区允许横向滚动，页标题、切换与控件不横滚 | DEC-007；两视口都避免整页横向溢出 |
| DEC-031 | 通用：两视角均为语义表格，表头关联列；长服务内容可换行，不用悬停作为唯一读取方式 | DEC-009；完整内容可读 |
| DEC-032 | 通用：可见焦点、逻辑 Tab 序；标签切换用 iCare 可访问控件，若采用 tablist 则按标签页键盘模式切换 | DEC-009、014；可操作 |
| DEC-033 | 通用：加载及成功使用礼貌状态宣告，关键错误须可感知而非只有颜色 | DEC-009；动态更新可被感知 |
| DEC-034 | 通用：复用 iCare 现有字体、色彩、间距、焦点和组件 token，不指定猜测值；对比及目标尺寸按已批准基线实测 | EV-003、DEC-009、012；不从截图反推设计系统 |
| DEC-035 | REQ-001：翻页保留表头及分页区，表身显示加载，避免把旧页显示成目标页 | DEC-024；保持请求与数据一致 |
| DEC-036 | REQ-001：无未来预约显示专用空态，不与错误/加载共用 | DEC-023–024；空结果清晰 |
| DEC-037 | REQ-001：单字段无值以「—」呈现，不猜测字段；不可识别的数据以查询失败处理，不当成空列表 | DEC-001、026；不误认记录 |
| DEC-038 | REQ-001：分页放在表格后，显示当前页并提供上一页/下一页；页大小使用 iCare 已有标准，未核实前不定生产数字 | EV-001、DEC-026；不依赖总页数即可导航 |
| DEC-039 | REQ-001：只读列表按需求字段顺序平铺；默认不额外固定列或新增行导航 | EV-001；保持范围 |
| DEC-040 | 通用：整分区无权时依 iCare 现有访问控制；页面不展示未授权数据，不自创新权限或错误页 | DEC-008、018、025；权限键仍待 iCare 技术 |
| DEC-041 | 通用：不规定新埋点；如生产要求采集，iCare 产品与隐私确认事件与字段之前不得采集会员标识 | DEC-025、027；最小化数据 |
| DEC-042 | 通用：现有 iCare 应用负责实际路由、刷新和返回集成，UX 不引入独立新路由作为前提 | DEC-014、025；单页面两个视角 |
| DEC-043 | 通用：浏览器验收沿用 iCare 支持矩阵，QA 同时验证两视口、键盘及屏幕阅读器关键路径；当前矩阵未提供 | DEC-007、009、011；不冒充已验收 |

REQ-001 审计：已定义 UI 读流程、默认排序、分页控件、加载、空及失败恢复；无行级写操作。训练/评审可用合成展示值。生产为 **Blocked**：DEC-026、027；真实接口、唯一键、批准展示值、整区权限与 QA 支持矩阵仍待核实。不可用按列表区非空错误提示并可重试（DEC-023），不声称可识别未经提供的错误码。共享验收按 DEC-028–034、040–043，实际组件 ID、权限键、路由由技术落实。

## REQ-002 决策路径

### GAP-027：日期筛选的包含边界

- Requirement: REQ-002
- Question: 日期范围的开始日期和结束日期是否都应包含？
- Affected surface or state: 查看预约单 → 选择起止日期。
- Impact: 决定同日查询及结束日记录是否出现。
- Recommendation: **A — 两端日期都包含**；符合选择自然日区间的通常预期，并能查单日。
- Alternatives: B — 结束日不包含，需在日期控件明确提示；C — 暂缓，范围边界不定。
- Smallest confirmation: 指定日期端点是否包含。
- Evidence / owner: EV-001、DEC-021、025 / 当前用户。
- Parent GAP: None
- Depends on: DEC-021
- Invalidates: None
- Branch: state-recovery
- Parent status: Closed
- Status: Confirmed — DEC-044
- Next question: Recompute from the state loop

### DEC-044：日期范围包含起止两天

- Resolves: GAP-027 / REQ-002
- User-confirmed rule: 起止两端都包含，允许开始和结束选同一天。
- Consequence: 使用北京时间自然日，查询逻辑从起日 00:00（含）到结束日下一天 00:00（不含）。
- Status: Confirmed

### GAP-028：可查询的历史日期

- Requirement: REQ-002
- Question: 有筛选时，可以查询今日之前的预约吗？
- Affected surface or state: 开始/结束日期可选择的范围。
- Impact: 默认从今日起不等于筛选也限制今日起；历史查阅决定数据范围。
- Recommendation: **A — 允许查询上游可提供的历史日期**；默认打开仍只显示今日起，不假设历史保留期限。
- Alternatives: B — 筛选也只允许今天及未来；C — 暂缓，历史日期保持阻塞。
- Smallest confirmation: 指定是否在 UX 范围内允许选历史日期。
- Evidence / owner: EV-001、DEC-021、044 / 当前用户。
- Parent GAP: None
- Depends on: DEC-044
- Invalidates: None
- Branch: state-recovery
- Parent status: Closed
- Status: Confirmed — DEC-045
- Next question: Recompute from the state loop

### DEC-045：按上游支持范围查询历史日期

- Resolves: GAP-028 / REQ-002
- User-confirmed rule: 筛选时允许查历史日期，范围以上游提供的数据为准。
- Consequence: 不写死可查历史天数；不得把上游明确不可查询显示成无记录。
- Status: Confirmed

| 决策 | REQ-002 常规 UX 授权决定 | 依据与理由 |
| --- | --- | --- |
| DEC-046 | 完整日期范围通过「查询」显式应用，选中即不自动发请求 | DEC-025、044；避免单端点查询 |
| DEC-047 | 单端点不提交并提示补齐另一端 | DEC-044；输入可恢复 |
| DEC-048 | 起日晚于结束日不提交，反馈在结束日期附近 | DEC-044；纠正无效范围 |
| DEC-049 | 「清空」复位到今日起、第一页 | EV-001、DEC-016；同默认语义 |
| DEC-050 | 筛选后仍用共享分页；新范围从第一页开始 | EV-001、DEC-020；平铺不等于必须一次加载全部 |
| DEC-051 | 载入范围结果时复用表头及表身加载状态 | DEC-024、035；保持稳定 |
| DEC-052 | 查询失败保留该次已提交的起止日期；列表内重试同请求 | DEC-023、046；避免重新输入 |
| DEC-053 | 成功空结果告知所选范围无预约，仍可修改或清空日期 | DEC-036、049；不与错误混用 |
| DEC-054 | 筛选范围异常或上游不可用仍使用明确错误，不显示为零结果 | DEC-037、045；不误报完整数据 |

REQ-002 审计：状态、日期输入和恢复已代定；读取范围及历史保留由 DEC-026 责任方补齐、卡号受 DEC-027 限制。应用共享无障碍及两视口约束（DEC-028–034、040–043）。生产 **Blocked**，不虚构范围参数、响应字段或数据保留政策。

## REQ-003 决策路径

### GAP-029：线上和门店队伍的排列方式

- Requirement: REQ-003
- Question: 当日排号应把线上和门店记录合在一个列表中，还是按队伍分组？
- Affected surface or state: 当日排号 → 默认查看。
- Impact: 决定排号正序的作用范围；不自动将线上队伍当作接待优先。
- Recommendation: **A — 同一列表按号码正序，队伍作列**；延续用户要求的号码正序和队伍字段。
- Alternatives: B — 按两类队伍分别分组，每组号码正序。
- Smallest confirmation: 指定合并或分组。
- Evidence / owner: EV-002、DEC-014 / 当前用户。
- Parent GAP: None
- Depends on: DEC-014
- Invalidates: None
- Branch: information-architecture
- Parent status: Closed
- Status: Confirmed — DEC-055
- Next question: Recompute from the state loop

### DEC-055：两类队伍合并在同一列表

- Resolves: GAP-029 / REQ-003
- User-confirmed rule: 合并按号码正序；队伍单独一列。
- Consequence: 不按队伍分段，不从队伍或排序推定接待优先级。
- Status: Confirmed

### GAP-030：当日队列的数据接入归属

- Requirement: REQ-003
- Question: 谁负责落实日界线、队列排序、状态字典和更新接口？
- Affected surface or state: 当日排号浏览。
- Impact: 未有上游契约，无法为队列声明生产可用；不猜测接待优先级、同号规则、状态源和更新能力。
- Recommendation: **A — 交 iCare 技术与排号数据负责人**；设计描述同店当日及号码正序，建议与预约采用同一北京时间，具体契约保持阻塞。
- Alternatives: B — 提供现有队列定义与接入资料供本轮核对；C — 暂缓，不指派负责人。
- Smallest confirmation: 指定补齐责任或提供契约。
- Evidence / owner: EV-002、DEC-021、025、055 / 当前用户确认归属。
- Parent GAP: None
- Depends on: DEC-055
- Invalidates: None
- Branch: content-data
- Parent status: Closed
- Status: Blocked by owner — DEC-056
- Next question: Recompute from the state loop

### DEC-056：生产队列读取契约交技术和排号数据负责人

- Resolves: GAP-030 / REQ-003
- User-confirmed rule: 交 iCare 技术和排号数据负责人落实。
- Consequence: 同号次序、业务日界线、状态源及更新能力不得作为已批准的生产契约。北京时间是供核对的建议，不是当日队列的确认口径。
- Status: Blocked by owner

| 决策 | REQ-003 常规 UX 授权决定 | 依据与理由 |
| --- | --- | --- |
| DEC-057 | 当日排号无日期筛选，进入和返回时以当前门店当日重读 | EV-002、DEC-002、014；不在当天视角混入历史 |
| DEC-058 | 切店后保持当日排号视角，在新门店重读；旧店数据和响应不能渲染到新门店 | DEC-002、017；避免对错误门店操作 |
| DEC-059 | 无有效门店使用预约视角的同类顶栏提示 | DEC-022；共用恢复入口 |
| DEC-060 | 无队列写权限时只读，不渲染操作列；有权限时非待服务行不给按钮 | EV-002、DEC-008、018；不显示无法执行的动作 |
| DEC-061 | 当日排号加载、空及错误遵循预约列表的反馈模式；成功空态说明今日尚无签到排号 | DEC-023–024、036；不把无法读取误报成空 |
| DEC-062 | 提供「刷新」获取当日队列；不承诺自动轮询频率或实时推送，更新接口仍属 DEC-056 | DEC-025、056；人工可主动读取 |
| DEC-063 | 未预约记录的预约专属字段显示「—」，如实际有值则按上游展示；身份和交易字段不据此编造 | EV-004、DEC-037；直接到店不补预约 |
| DEC-064 | 行操作以合格的队列记录与真实状态为上下文；号码、队伍、渠道分别显示，不推断相互对应 | EV-002、DEC-055；避免错操作 |

REQ-003 审计：已定义 UI 读流程、入口、权限展示、两队伍合并、直接到店、刷新及空错区分；共享语义与响应式规则适用（DEC-028–034、040–043）。生产 **Blocked**：DEC-056，卡号 DEC-027；未确认日界线、队列同号顺序、真实状态源及更新协议。

## REQ-004 决策路径

### GAP-031：开始服务的真实写入和核实契约

- Requirement: REQ-004
- Question: 谁负责落实开始服务写入、并发保护、结果查询和跳转契约？
- Affected surface or state: 开始服务 → 核实结果 → 打开对应工单。
- Impact: 前端的操作锁不替代生产幂等、状态复核或结果核实；没有契约不能把点击当建单成功。
- Recommendation: **A — 交 iCare 工单技术与排号技术负责人**；可先定反馈和恢复 UI，真实写入与核实保持阻塞。
- Alternatives: B — 提供现有工单创建和队列状态查询契约；C — 暂缓指派，建单接入保持阻塞。
- Smallest confirmation: 指定补齐责任或提供契约。
- Evidence / owner: EV-002、DEC-004、008、025 / 当前用户确认归属。
- Parent GAP: None
- Depends on: DEC-056
- Invalidates: None
- Branch: design-system-delivery
- Parent status: Closed
- Status: Deferred by user — DEC-065
- Next question: Recompute from the state loop

### DEC-065：暂缓指派开始服务的接入负责人

- Resolves: GAP-031 / REQ-004
- User-confirmed rule: 暂缓指派，建单接入保持阻塞。
- Consequence: 不将建单写入、并发保护、结果查询和跳转认作已可用；不阻碍设计规格定义反馈；不提供删除或撤销工单行为。
- Status: Deferred by user

| 决策 | REQ-004 常规 UX 授权决定 | 依据与理由 |
| --- | --- | --- |
| DEC-066 | 已提交建单的行显示「正在创建 iCare 单据」，同一排号暂时不可再开始或取消 | DEC-004、025；避免同一行冲突 |
| DEC-067 | 结果未知显示待核实，可主动「核实结果」；该动作只能读取既有请求结果，不能再次创建 | DEC-004；实现受 DEC-065 阻塞 |
| DEC-068 | 明确失败才可在复核仍待服务且有权限后重试，显示可感知错误 | DEC-004、008；不将未知或不可用当可写入 |
| DEC-069 | 若创建成功但打开失败，留在当日排号可重试打开同一单据，不再建单 | EV-002、DEC-004；区分写入与导航 |
| DEC-070 | 从已打开的单据返回时，以当前门店重读当日队列；工单页不在本轮设计内 | DEC-057、065；不使用陈旧状态 |
| DEC-071 | 操作发出前必须核对服务资格与门店权限；失去任一条件则提示并刷新行状态，不继续提交 | EV-002、DEC-008；生产复核由 DEC-065 阻塞 |

REQ-004 审计：已明确授权、写入中、未知、明确失败、确认成功、跳转失败与返回的设计反馈；不可用按能否确证结果分别进入明确失败或未知，不能自动重发。生产 **Blocked**：DEC-065 未指派、相应权限键及目标路由未确认；实际验收两视口（DEC-043）。

## REQ-005 决策路径

### GAP-032：取消成功后的列表呈现

- Requirement: REQ-005
- Question: 确认取消成功后，该笔排号在当日列表中保留还是移除？
- Affected surface or state: 当日排号 → 确认取消成功。
- Impact: 决定员工如何复核今天发生过的取消，不影响预约或支付。
- Recommendation: **A — 保留原行、标明排号已取消、移除操作按钮**；列表涵盖今日已签到排号，不仅列待服务。
- Alternatives: B — 移除原行，同时显示取消成功反馈；当日列表以后不提供该排号的回看。
- Smallest confirmation: 指定成功后保留还是移除。
- Evidence / owner: EV-002、DEC-003、005 / 当前用户。
- Parent GAP: None
- Depends on: DEC-003
- Invalidates: None
- Branch: state-recovery
- Parent status: Closed
- Status: Confirmed — DEC-072
- Next question: Recompute from the state loop

### DEC-072：取消成功后从列表移除该行

- Resolves: GAP-032 / REQ-005，共享至 REQ-003 的显示范围
- User-confirmed rule: 从列表移除该行，保留取消成功反馈。
- Consequence: 核实成功之前不能移除；后续读取不得把已确认取消的行当成可操作排号。
- Status: Confirmed

### GAP-033：取消排队的真实写入和回查契约

- Requirement: REQ-005
- Question: 谁负责落实取消写入、并发保护和结果核实契约？
- Affected surface or state: 待服务 → 取消 → 状态核实及列表同步。
- Impact: 未确认上游授权、取消状态、回查及列表一致性；不能把反馈设计当成生产可用。
- Recommendation: **A — 交 iCare 技术与排号负责人补齐**。
- Alternatives: B — 提供已有契约；C — 与开始服务一致，暂缓指派，生产保持阻塞。
- Smallest confirmation: 指定补齐责任或提供契约。
- Evidence / owner: EV-002、DEC-003、005、065、072 / 当前用户确认归属。
- Parent GAP: None
- Depends on: DEC-072
- Invalidates: None
- Branch: design-system-delivery
- Parent status: Closed
- Status: Deferred by user — DEC-073
- Next question: Recompute from the state loop

### DEC-073：暂缓指派取消排队生产接入负责人

- Resolves: GAP-033 / REQ-005
- User-confirmed rule: 暂缓指派，生产保持阻塞。
- Consequence: 不将取消写入、并发保护、结果查询及刷新一致性认作已可用。
- Status: Deferred by user

| 决策 | REQ-005 常规 UX 授权决定 | 依据与理由 |
| --- | --- | --- |
| DEC-074 | 点击「取消排队」先二次确认；显示排队号码和队伍，说明只取消该排号；不默认提交 | DEC-003、025；降低误操作 |
| DEC-075 | 关闭或否决确认时回到原行，不发送请求、焦点回触发项 | DEC-009、074；可退出 |
| DEC-076 | 提交后显示正在取消，暂锁同一排号的开始和取消动作 | DEC-005、066；避免冲突 |
| DEC-077 | 结果未知保留行，显示待核实，可发起只读「核实结果」 | DEC-005、067；不重发写入 |
| DEC-078 | 明确失败才可在复核仍待服务且有权限后重试，显示可感知错误 | DEC-008、068；对象和状态先复核 |
| DEC-079 | 确认取消后移除原行；若焦点随行移除，移至后续可操作行，找不到则移至队列标题 | DEC-009、072；焦点不丢失 |
| DEC-080 | 若取消已确认但刷新失败，保留成功反馈与移除结果，另提示列表刷新失败 | DEC-005、072；不让旧结果恢复已取消行 |
| DEC-081 | 不提供撤销或重新排号入口；排号再次加入规则不在本轮设计内 | EV-002、DEC-003、006；不增加业务动作 |

REQ-005 审计：确认前、确认关闭、提交中、未知、明确失败、成功、成功后刷新失败及取消后焦点已覆盖。生产 **Blocked**：DEC-073，未指派授权校验、写入/回查、幂等和列表一致性责任。不能把一次提交认作成功。

### 发布前覆盖审计

共享覆盖表和各需求表为结构检查点快照；此处是最终处置索引，覆盖快照中的 B 行，不能把快照中的待定责任职能视为已接受。

| 范围 | 设计规则处置 | 生产阻塞或延期 |
| --- | --- | --- |
| REQ-001–005 共享 | 入口/上下文 DEC-014–018、022、058–059；导航与层级 DEC-028–032；视觉及响应 DEC-030–034；访问、埋点、路由、QA DEC-040–043 | iCare 技术需核验真实路由、门店与授权；支持浏览器矩阵未提供；卡号与可能的埋点须另行审批 DEC-027、041 |
| REQ-001 | DEC-019–024、035–039 覆盖排序、日界线、无门店、加载、空、失败、不可用、部分数据、字段顺序与分页；默认无需验证或破坏性规则 | 预约生产来源、枚举、分页协议 DEC-026；卡号 DEC-027 |
| REQ-002 | DEC-044–054 与共享预约规则覆盖范围、输入验证、清空、分页、加载、空、失败及历史不可用；无写操作 | 范围查询输入、可查历史边界及实际接口 DEC-026、045 |
| REQ-003 | DEC-055、057–064 覆盖当日、合并、刷新、失效旧门店、空/失败、直接到店、授权与行动出口；DEC-072 排除确认取消的行 | 真实队列日界线、同号次序、业务状态字典及查询/刷新 DEC-056；卡号 DEC-027 |
| REQ-004 | DEC-004、066–071 覆盖处理、复核、回查、失败、路由失败、返回；无行即无动作，无撤销设计（DEC-065） | 写入、幂等、结果查询、权限键、跳转路由 DEC-065 |
| REQ-005 | DEC-003、005、071–072、074–081 覆盖确认、验证、处理中、待核实、明确失败、移除、焦点及刷新失败；无行即无动作 | 写入、并发与结果核实、列表同步 DEC-073 |

### GAP-034：发布评审

- Requirement: Intake scope / REQ-001–005
- Question: 是否发布设计评审版，而不将未决生产能力标为可实施？
- Affected surface or state: 单页、两个视角的 Markdown UX Spec。
- Impact: 五项设计结果均可描述，但生产接入有阻塞；不能选择“所有表面生产无阻塞”的完整发布。
- Recommendation: **C — 发布已确认的设计范围**，排除未决生产接口实现，列出各项上线阻塞。
- Alternatives: B — 指定一条决定修改；D — 暂缓不生成最终文档。
- Smallest confirmation: 指定发布、修订或暂缓。
- Evidence / owner: DEC-012、025–027、056、065、073 / 当前用户。
- Parent GAP: None
- Depends on: REQ-001–005 状态审计
- Invalidates: None
- Branch: validation
- Parent status: Closed
- Status: Confirmed — DEC-RELEASE-001
- Next question: 仅 C 允许发布已确认设计范围。

### DEC-RELEASE-001：发布已确认设计范围

- Resolves: GAP-034 / REQ-001–005
- User-confirmed rule: 发布已确认的设计范围，明确排除未决生产能力。
- Consequence: [iCare 预约排号 UX Spec](./icare-booking-queue-ux-spec.md) 可用于设计评审。REQ-001–005 的生产接入仍为 Blocked；不生成页面原型或产品 HTML。
- Status: Confirmed
