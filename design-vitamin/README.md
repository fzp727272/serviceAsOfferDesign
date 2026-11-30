# Vitamin C 服务原型

从 [服务首页](./01-service-entry.html) 或 [完整流程](./index.html) 打开。此目录是静态演示，不执行真实支付或预约。

## 当前改造范围

- 首页使用 Vitamin StatusBar、WeChat、Tabs、Button、Tag 和 Price。两项底部导航及业务卡片保留原型实现。
- 业务页面的共享标题导航使用 Vitamin NavBar，并保留原型的返回事件、回退地址和历史记录行为。
- 其余业务页面内容、表单、操作及弹层仍主要是原型副本，尚未逐项完成 Vitamin 组件和语义 Token 的映射，不能视为完整改造。
- `legacy/` 保留原历史入口；`variants/01-service-entry-figma-1126-16388.html` 在源原型中即缺少对应 CSS 和 JavaScript，暂不可用。

## 组件来源

`vitamin/` 是从 `test-guide/.github/skills/vitamin-design/assets/` 复制的本地参考快照；Token 文件记录的快照日期为 2026-11-11。它是 HTML 原型参考，不是生产组件。更新时需从该 Skill 重新核对组件 API、依赖和 Token，再替换相应文件并验证页面行为。

共享导航适配层位于 `components/prototype-nav.js`；门店及预约选择器仍使用原型的业务实现。部分复制页面保留原 Figma 捕获工具，其脚本来自网络；主要页面和 Vitamin 资源使用本地文件。
