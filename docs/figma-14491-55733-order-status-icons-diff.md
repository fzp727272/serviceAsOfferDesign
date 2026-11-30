# Figma 14491:55733 → 订单详情状态图标差异记录

设计来源：[Figma · 产品特点类图标](https://www.figma.com/design/M4JMTZPCBq0cFSf8ZfAg1W/Vitamin-C---AI-version?node-id=14491-55733&t=7XufNz7LgyM3DkEr-1)

目标文件：[prototype/10-service-order-detail.html](../prototype/10-service-order-detail.html) 与 [prototype/service-journey.js](../prototype/service-journey.js)

## 布局与状态映射

- 仅替换订单详情顶部状态圆章中的图标，保留其尺寸、描边圆底、状态颜色、文案和布局。
- 采用所给 Figma 页面里的 24×24 technical icon SVG，落地为本地静态资源，不引用临时 Figma URL。
- 状态映射沿用现有订单状态机：待付款使用银行卡图标；支付待确认使用银行卡加问号；待预约使用日历加时钟；预约已取消使用日历关闭；预约待确认使用日历加问号；待到店使用日历勾选；排队中使用时钟；服务中使用扳手；已完成使用方框勾选；订单已取消使用圆形叉号。
- 「本次预约已自动取消」继续回退为待预约图标和状态语义。

## 不变范围

不调整订单信息架构、状态文案、操作、颜色、状态机、订单列表图标及其它页面。状态 SVG 置于项目本地资产目录。

## 设计上下文

已按状态含义重新检查所给 Figma 图标网格，前一版错配的定位针、体温计等图标不再作为状态图标使用。采用明确对应状态的银行卡、日历、问号、勾选、时钟、扳手和叉号符号；均为本地 SVG，不引用临时 Figma URL。订单详情的 10 种状态均已在浏览器切换并确认 SVG 成功加载。
