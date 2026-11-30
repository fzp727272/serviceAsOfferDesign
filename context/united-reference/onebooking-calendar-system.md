# OneBooking Calendar System 提炼

## 来源与范围

- Google Slides：[HACKATHON - OneBooking - Final Restit](https://docs.google.com/presentation/d/1w6FbNXlAp3_6ZgHhfHiUh43D-ctVhhqThffIbLx2fC8/edit?slide=id.g255999b2932_1_388#slide=id.g255999b2932_1_388)，共 24 页，内容为 OneBooking hackathon 的预约系统目标、工作坊痛点、技术挑战与方案演示。
- Confluence：[UI UX Design Brief OneBooking Calendar System](https://decathlon.atlassian.net/wiki/spaces/ONESUITE/pages/2777743471/UI+UX+Design+Brief+OneBooking+Calendar+System)。本次会话访问时被重定向至 Atlassian 登录页，且登录脚本加载失败，未能读取 brief 正文；因此本文的实质性提炼基于 Slides，Confluence 来源状态与待补内容统一记录在此。

### Confluence brief 访问状态

当前无法确认设计 brief 中具体的 UI/UX 页面、交互状态、字段、验证规则和响应式要求。取得页面访问权限或导出正文后，可在本文补充目标、用户流程、页面与状态、交互规则及约束，不再另建重复文档。

## 一句话总结

OneBooking 的目标是把“选择门店服务、查看可预约时段、创建预约、让技师在 Icare 接单并确认”的流程线上化，并把服务、资源、排班和预约数据连接起来，减少白板与系统并行、重复录入和预约信息不完整造成的工作坊运营摩擦。

## 目标用户与场景

核心使用者包括：

- 顾客：在 Decathlon 网站/应用或 Store Locator 中选择服务、门店和时段，完成预约，并能查看或编辑预约。
- 技师/工作坊团队：在 Icare 中查看本店待处理预约，提前了解干预内容与资源安排，确认预约并创建 PEC（维修/干预单）。
- 门店/服务运营者：维护可预约服务、技师和工作坊资源及其可用时段。

演示中的主场景是 Maria 上班途中自行车爆胎。她通过 Decathlon 应用预约 Englos 门店，在午休时修车；门店技师提前在 Icare 看到预约并做好接待准备。

## 当前痛点

- 技师需要在白板上的干预安排与 Icare 排班之间手动协调。
- 预约缺少问卷/问题信息，难以提前预判将要处理的干预。
- 现有预约只覆盖 urban mobility，不能满足其他工作坊/服务类型。
- 预约不在 Icare 中可见，技师需要把 Booxi 中的信息手动复制到 Icare。

## 目标预约流程

1. 顾客从服务入口、门店页或商品页选择服务及门店。
2. 系统根据服务、门店和所需资源查询可用时段，并展示可预约时间。
3. 顾客填写预约信息并提交；系统创建预约并发送确认邮件。
4. 顾客可查看或编辑自己的预约。
5. Icare 按门店读取尚未确认的预约；技师查看内容后确认预约。
6. 工作坊日历显示预约，技师据此创建 PEC 并完成维修服务。

预约信息至少需要支持会员/顾客标识、门店标识、服务元数据、开始时间和结束时间；预约还需要可识别的 ID 与状态。

## 系统与职责

| 系统/组件 | 演示文稿中的职责 |
| --- | --- |
| OneBooking | 后台服务、Booking API 与资源管理；负责预约相关编排。 |
| OneFF | 管理可预约时段/可用性；需要支持服务与资源的排期模型。 |
| ServiceFF | 面向前台的服务/预约能力；向预约接口提交预约。 |
| Icare | 技师工作工具；查看并确认预约、管理支持/PEC。 |
| WBO | 提供维修干预（PEC）相关 API。 |
| Effiplan | 提供资源/技师排班数据；演示涉及法国、意大利、比利时。 |
| Ilink / SPID | 服务目录或维修关联参考数据，包括流程、品类、服务和配件关系。 |
| PIM / Aggregator | 商品/目录信息及 decat.country 的目录访问路径。 |
| Event database | 接收并保存预约事件数据。 |

演示材料将整体架构标为 OneBooking、OneFF、Icare 与 WBO 等系统协作；白板架构图是现场照片，细节辨识度有限，具体权威系统边界仍应以正式架构文档为准。

## 接口与状态流转

第 23 页展示了 OneBooking 与 Icare 的预约协作草图：

- `POST /api/v2/event/reservations`：ServiceFF 创建预约；预约数据随后写入 Event database。示例字段包括会员 ID、门店 ID、元数据、开始和结束时间。
- `GET /api/v2/event/reservations/:storeId`：Icare 按门店读取预约，示例筛选条件为状态 `not validated`。
- `PATCH /api/v2/event/reservations/:storeId`：Icare 确认预约，将状态从 `not validated` 更新为 `validated`。

以上是幻灯片上的接口草图，不应直接视作最终 API 契约；路径参数、HTTP 方法语义、鉴权、幂等、取消/改期和错误处理都需要由正式接口规范确认。

## Hackathon 技术工作项

### 前台与 OneFF

- 为 Store Locator/门店页面提供服务选择和预约前台。
- 从 OneFF 查询服务可用时段。
- 展示可用资源/技师排班，并将服务与资源计划关联。
- 提供预约确认邮件，以及顾客查看、编辑预约的入口。
- 商品详情页（PDP）场景需要时段搜索端点。

### OneBooking 后台

- 明确 OneBooking、OneFF、Icare、WBO 的整体架构和职责边界。
- 接收前台服务数据，将服务/资源推送到 OneFF，并读取、校验 OneFF 返回的信息。
- 创建预约，支持预约创建与编辑，并提供将预约分发给下游的读取接口。

### OneFF 与工作坊

- 定义新的 Service 与 Resource SKU/模型及 OpenTime slot 模型。
- 建立服务与资源依赖关系。例如：更换内胎、轮胎维修可能依赖技师/工位时段；整车检修依赖专家技师时段。
- 工作坊侧需要读取预约、在 Icare 工作坊日历中显示预约，并从预约创建 PEC。

## 产品与体验要点

- 预约时段必须由服务和所需资源共同决定，不能只展示孤立的门店日历空档。
- 预约需要携带足够的服务/问题上下文，帮助工作坊预判维修干预和准备资源。
- 顾客侧的“预约成功”应与技师侧的“已确认/已排入日历”状态区分清楚，避免把提交成功误解为门店已确认。
- 预约查看、编辑和状态反馈是主流程的一部分，不只是首次创建表单。
- 服务入口需要扩展到 urban mobility 以外的工作坊类型，服务目录和资源模型应能表达不同服务的资源依赖。

## 待确认事项

- OneBooking 与 OneFF 谁是预约/可用性数据的最终权威来源，以及资源与时段冲突的处理规则。
- `ServiceFF`、`OneFF`、OneBooking、PIM/Aggregator、Ilink/SPID、WBO、Icare、Effiplan 的正式边界、数据流和环境/国家覆盖范围。
- 预约状态机：待确认、已确认、取消、改期、完成、爽约等状态及允许的转移。
- 预约问卷/问题描述、车型/产品信息、顾客联系方式等具体字段，以及隐私和保留策略。
- 取消与改期规则、重复提交/幂等、邮件发送失败、时段被抢占、跨时区和门店营业时间等异常情形。
- 第 24 页对 custom product 与 OneFF organic 两种方案的比较矩阵字样较简略，应回到原始架构/技术决策记录确认列定义与最终选择。

## 解读边界

演示文稿日期与背景指向 2023/2024 年的 hackathon 成果展示；其“目标已达成”指向演示中的 hackathon 目标，不足以证明当前生产系统已按该架构上线。技术挑战、接口和服务模型均应视为当时的方案/工作项，落地前需要与现行架构文档对齐。