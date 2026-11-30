# 自行车服务目录设计 Resources

## Knowledge

- [项目整理：服务 Offer 清单](./context/prd/服务Offer清单.md)
  当前项目的自行车方案服务、单项维修与履约字段，是设计目录时的首要依据。用于确认现有服务、内容边界和数据缺口；源表价格及工序耗时不等于已核实的当前销售承诺。
- [项目需求：Service as Offer PRD](./context/prd/_[Service%20as%20Offer]%20Requirement%20Specification.md)
  定义服务 Offer、服务单及预约流程的产品背景。用于理解目录需要支撑的交易和履约场景。
- [Canyon 官方：Repair, spares and warranty](https://www.canyon.com/en-us/customer-service/repair-spares-warranty/)
  官方售后入口把维修、备件、认可技师和保修放在同一问题入口中。用于对照顾客可能需要的售后任务；页面内容与服务范围因品牌/市场而异。
- [Trek 官方：Service](https://www.trekbikes.com/us/en_US/service/)
  官方服务页面中的一个维修案例提到更换轮组并附带刹车、碗组和链条检查/调整。仅用于思考“维修”和“相关检查”的呈现，不可据单一案例推断为所有门店的标准承诺。

## Wisdom (Communities)

尚未核实适合本项目的高信号自行车维修或零售服务目录社区。后续可用一线门店技师与顾客访谈检验分类是否符合真实表达。

## Gaps

- 本地项目清单并非已核验的实时售卖配置；上线前需由业务确认价格、权益、可服务门店、预约占用时长和预计交付时间。
- 尚未通过本地顾客访谈验证服务分类名称是否易懂。
