(() => {
  // `page` identifies the underlying HTML page; `href` may select a particular state.
  const groups = [
    {
      id: "discovery", title: "发现与购买", main: true, pages: [
        { id: "home", page: "01-service-entry.html", href: "01-service-entry.html?scenario=all", title: "服务首页", description: "查看当前订单，浏览自行车和雪板养护服务。" },
        {
          id: "service-detail", page: "02-service-detail.html", href: "02-service-detail.html?category=bike", title: "服务详情", description: "确认服务内容、关联商品与价格。",
          branches: [{
            type: "repair-switch", title: "用户维修需求 · 两个版本", ariaLabel: "切换维修需求版本", defaultVersion: "ai",
            options: [
              { id: "ai", page: "04-repair-request2.html", href: "04-repair-request2.html", title: "AI 维修咨询", label: "打开 AI 维修咨询", description: "通过对话描述问题，查看模拟分析和相关服务建议。" },
              { id: "form", page: "04-repair-request.html", href: "04-repair-request.html", title: "描述维修需求", label: "打开描述维修需求", description: "填写故障现象与可选图片，由门店确认维修项目和报价。" },
            ],
          }],
        },
        { id: "checkout", page: "05-order-checkout.html", href: "05-order-checkout.html", title: "确认订单", description: "核对金额，使用微信支付。" },
        { id: "payment-result", page: "05-payment-result.html", href: "05-payment-result.html", title: "支付结果", description: "确认支付结果后，成功可立即预约。" },
      ],
    },
    {
      id: "booking", title: "预约服务", main: true, pages: [
        { id: "select-booking", page: "10-service-order-detail.html", href: "10-service-order-detail.html?selectBooking=1", title: "选择门店与时间", description: "在共享选择弹框中按城市查看门店，选择可约日期与时段。" },
        { id: "booking-created", page: "10-service-order-detail.html", href: "10-service-order-detail.html?booking=created", title: "服务订单 · 预约状态", description: "预约结果是订单状态而非独立流程节点；结果待确认时在订单状态栏说明，并可在订单内查看结果弹窗。预约时间属于同一服务订单；不提供更换预约，扫码前取消需二次确认。" },
      ],
    },
    {
      id: "completion", title: "到店与完成", main: true, pages: [
        {
          id: "queued", page: "10-service-order-detail.html", href: "10-service-order-detail.html?demoState=queued", title: "服务单详情 · 扫码后排队", description: "到店扫码成功后，在订单详情查看门店排队号。",
          branches: [{ type: "links", title: "其他订单状态", links: [
            { page: "10-service-order-detail.html", href: "10-service-order-detail.html?booking=created", title: "查看预约信息" },
            { page: "10-service-order-detail.html", href: "10-service-order-detail.html?paymentState=unpaid", title: "待付款服务单" },
          ] }],
        },
        { id: "active", page: "10-service-order-detail.html", href: "10-service-order-detail.html?demoState=active", title: "服务中", description: "在订单详情查看服务进度与预约信息。" },
        { id: "completed", page: "10-service-order-detail.html", href: "10-service-order-detail.html?demoState=completed", title: "服务已完成", description: "在订单详情查看服务状态与预约信息。" },
        { id: "orders-history", page: "my-orders.html", href: "my-orders.html", title: "我的订单", description: "查看历史记录或再次购买服务。" },
      ],
    },
    {
      id: "cancellation", title: "取消订单与退款", main: true, pages: [
        { id: "cancel-appointment", page: "10-service-order-detail.html", href: "10-service-order-detail.html?booking=cancelled", title: "仅取消本次预约", description: "到店签到前可取消本次门店和时段安排；服务订单保留为待预约，可重新选择，不会因此发起退款。" },
        { id: "cancel-order", page: "10-service-order-detail.html", href: "10-service-order-detail.html?demoState=cancelled&paymentState=paid", title: "取消服务订单", description: "用户可在到店签到成功前取消服务订单；门店可在服务完成前取消。已支付订单按实付金额原路全额退款；未支付订单无需退款，权益订单无支付交易。" },
        {
          id: "refund-progress", page: "10-service-order-detail.html", href: "10-service-order-detail.html?demoState=cancelled&paymentState=paid&refundState=processing", title: "查看退款进度", description: "取消后在订单详情查看退款记录：处理中、成功或异常。退款异常时退款尚未完成，请联系门店或客服核实。",
          refundStates: [
            { id: "processing", title: "退款处理中" },
            { id: "succeeded", title: "退款成功" },
            { id: "failed", title: "退款异常" },
          ],
        },
      ],
    },
    {
      id: "other-entries", title: "权益、维修与其他入口", main: false, pages: [
        { id: "equipment", page: "equipment-library.html", href: "equipment-library.html", title: "我的装备", description: "从具体装备查看相关服务与可用权益。" },
        { id: "benefit", page: "03-benefit-detail.html", href: "03-benefit-detail.html", title: "权益详情", description: "核对来源商品，使用权益后继续预约，无需再次支付。" },
        { id: "repair-ai", page: "04-repair-request2.html", href: "04-repair-request2.html", title: "AI 维修咨询", description: "描述装备问题并查看模拟分析和相关服务建议。" },
        { id: "repair-form", page: "04-repair-request.html", href: "04-repair-request.html", title: "描述维修需求", description: "无法判断项目时先描述问题，不直接生成诊断或报价。" },
        { id: "orders", page: "my-orders.html", href: "my-orders.html", title: "我的订单", description: "按状态筛选，从对应订单继续付款、预约或查看记录。" },
        { id: "unpaid-order", page: "10-service-order-detail.html", href: "10-service-order-detail.html?paymentState=unpaid", title: "待付款服务单", description: "查看待付款服务单并继续支付。" },
        { id: "messages", page: "13-message-landing.html", href: "13-message-landing.html", title: "服务消息", description: "消息进入关联服务单，不跳转泛订单列表。" },
      ],
    },
  ];

  const entryPaths = [
    {
      title: "购买商品赠送权益", parts: [
        { title: "购后扫码进入", href: "01-service-entry.html?entry=scan" },
        " / ",
        { title: "商品订单跳转权益", href: "03-benefit-detail.html?entry=order&sourceOrder=810263" },
        { connector: "→", ariaLabel: "然后" },
        { title: "选择门店与时间", href: "10-service-order-detail.html?selectBooking=1&context=benefit&benefit=inspection&name=安全检查&equipment=Rockrider%20ST%20530" },
        "，无需再次支付。扫码不执行装备绑定。",
      ],
    },
    {
      title: "浏览其他商品或服务", parts: [
        { title: "其他商品页面进入", href: "01-service-entry.html?entry=product" },
        " / ",
        { title: "服务入口进入", href: "01-service-entry.html?entry=service" },
        "，在同一首页浏览服务。",
      ],
    },
    {
      title: "不确定维修项目", parts: [
        { title: "AI 维修咨询", href: "04-repair-request2.html" },
        "，描述问题并查看相关服务建议；也可",
        { title: "填写维修需求", href: "04-repair-request.html" },
        "，由门店确认项目与报价。",
      ],
    },
    {
      title: "继续已有服务", parts: [
        { title: "我的订单", href: "my-orders.html" },
        { connector: "→", ariaLabel: "然后" },
        { title: "对应服务单", href: "10-service-order-detail.html" },
        "，按当前状态继续付款、预约或查看进度。",
      ],
    },
    {
      title: "从消息返回", parts: [
        { title: "服务消息", href: "13-message-landing.html" },
        { connector: "→", ariaLabel: "然后" },
        { title: "关联服务单", href: "10-service-order-detail.html" },
        "，保留原服务与预约上下文。",
      ],
    },
  ];

  const repairBranch = groups.flatMap(group => group.pages)
    .flatMap(page => page.branches || []).find(branch => branch.type === "repair-switch");
  const repairVersions = Object.fromEntries(repairBranch.options.map(option => [option.id, option]));

  function renderRefundStates(page) {
    const previews = document.createElement("nav");
    previews.className = "journey-refund-states";
    previews.setAttribute("aria-label", "退款状态演示");
    page.refundStates.forEach(refund => {
      const preview = document.createElement("a");
      preview.dataset.refundPreview = refund.id;
      preview.href = `10-service-order-detail.html?demoState=cancelled&paymentState=paid&refundState=${refund.id}`;
      preview.textContent = refund.title;
      previews.append(preview);
    });
    return previews;
  }

  function renderBranch(branch) {
    const container = document.createElement("div");
    container.className = "branch";
    if (branch.type === "repair-switch") {
      container.classList.add("repair-version-switch");
      container.setAttribute("data-repair-switch", "");
      const heading = document.createElement("strong");
      heading.textContent = branch.title;
      const options = document.createElement("div");
      options.className = "repair-version-options";
      options.setAttribute("role", "group");
      options.setAttribute("aria-label", branch.ariaLabel);
      branch.options.forEach(option => {
        const button = document.createElement("button");
        button.type = "button";
        button.dataset.version = option.id;
        button.setAttribute("aria-pressed", String(option.id === branch.defaultVersion));
        button.textContent = option.title;
        options.append(button);
      });
      const selected = repairVersions[branch.defaultVersion];
      const description = document.createElement("p");
      description.setAttribute("data-version-description", "");
      description.textContent = selected.description;
      const link = document.createElement("a");
      link.setAttribute("data-version-link", "");
      link.href = selected.href;
      link.textContent = selected.label;
      container.append(heading, options, description, link);
    } else if (branch.type === "links") {
      container.append(document.createTextNode(branch.title), document.createElement("br"));
      branch.links.forEach((item, index) => {
        if (index) container.append(document.createTextNode(" / "));
        const link = document.createElement("a");
        link.href = item.href;
        link.textContent = item.title;
        container.append(link);
      });
    }
    return container;
  }

  function renderMain(container) {
    const lanes = groups.filter(group => group.main).map(group => {
      const section = document.createElement("section");
      section.className = "lane";
      const heading = document.createElement("h2");
      heading.textContent = group.title;
      const list = document.createElement("ol");
      group.pages.forEach(page => {
        const item = document.createElement("li");
        const link = document.createElement("a");
        link.className = "node";
        link.href = page.href;
        link.textContent = page.title;
        const description = document.createElement("p");
        description.textContent = page.description;
        item.append(link);
        if (page.refundStates) item.append(renderRefundStates(page));
        item.append(description);
        (page.branches || []).forEach(branch => item.append(renderBranch(branch)));
        list.append(item);
      });
      section.append(heading, list);
      return section;
    });
    container.replaceChildren(...lanes);
  }

  function renderEntryPaths(container) {
    const heading = container.querySelector("#entry-title");
    const paths = entryPaths.map(path => {
      const item = document.createElement("div");
      item.className = "entry-path";
      const title = document.createElement("h3");
      title.textContent = path.title;
      const description = document.createElement("p");
      path.parts.forEach(part => {
        if (typeof part === "string") {
          description.append(document.createTextNode(part));
        } else if (part.connector) {
          const connector = document.createElement("span");
          connector.className = "path-connector";
          connector.setAttribute("aria-label", part.ariaLabel);
          connector.textContent = part.connector;
          description.append(connector);
        } else {
          const link = document.createElement("a");
          link.className = "path-link";
          link.setAttribute("href", part.href);
          link.textContent = part.title;
          description.append(link);
        }
      });
      item.append(title, description);
      return item;
    });
    container.replaceChildren(heading, ...paths);
  }

  function panelCurrent() {
    const file = location.pathname.split("/").pop();
    const params = new URLSearchParams(location.search);
    const nodes = groups.flatMap(group => group.pages);
    const state = params.get("demoState");
    const currentId = file === "10-service-order-detail.html"
      ? state === "cancelled" ? (params.get("refundState") ? "refund-progress" : "cancel-order")
        : params.get("booking") === "cancelled" ? "cancel-appointment"
        : params.get("selectBooking") === "1" ? "select-booking"
        : state === "completed" || (!state && params.get("serviceState") === "completed") ? "completed"
        : state === "active" || (!state && params.get("serviceState") === "active" && params.get("checkin") !== "done") ? "active"
        : state === "queued" || (!state && params.get("checkin") === "done") ? "queued"
        : state === "unpaid" || (!state && params.get("paymentState") === "unpaid") ? "unpaid-order"
        : state === "booked" || (!state && params.get("booking") === "created") ? "booking-created" : null
      : nodes.find(item => item.page === file)?.id;
    return { currentId, current: nodes.find(item => item.id === currentId) };
  }

  function updatePanelCurrent() {
    const { currentId, current } = panelCurrent();
    document.querySelectorAll(".journey-navigation [data-journey-id]").forEach(link => {
      if (link.dataset.journeyId === currentId) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
      if (link.dataset.journeyId === currentId && link.closest("details")) link.closest("details").open = true;
    });
    const refundState = new URLSearchParams(location.search).get("refundState");
    document.querySelectorAll(".journey-navigation [data-refund-preview]").forEach(link => {
      if (currentId === "refund-progress" && link.dataset.refundPreview === (refundState === "pending" ? "processing" : refundState)) {
        link.setAttribute("aria-current", "page");
      } else link.removeAttribute("aria-current");
    });
    const title = document.querySelector(".journey-panel [data-journey-current-title]");
    const description = document.querySelector(".journey-panel [data-journey-current-description]");
    if (title) title.textContent = current?.title || "服务单详情";
    if (description) description.textContent = current?.description || "查看当前服务单状态与后续操作。";
  }

  function renderPanel() {
    const file = location.pathname.split("/").pop();
    const { currentId, current } = panelCurrent();
    const homePanel = file === "01-service-entry.html" ? document.querySelector("aside.journey-panel") : null;
    const oldPanel = document.querySelector("aside.annotation, aside.page-annotation, aside.design-panel, aside.scenario-panel");
    const panel = homePanel || document.createElement("aside");
    panel.className = "journey-panel";
    panel.setAttribute("aria-label", "服务流程与页面说明");

    if (!homePanel) {
      const home = document.createElement("a");
      home.className = "journey-home";
      home.href = "index.html";
      home.textContent = "完整流程";
      const title = document.createElement("h2");
      title.setAttribute("data-journey-current-title", "");
      title.textContent = current?.title || "服务单详情";
      const description = document.createElement("p");
      description.setAttribute("data-journey-current-description", "");
      description.textContent = current?.description || "查看当前服务单状态与后续操作。";
      panel.append(home, title, description);
    }

    const nav = document.createElement("nav");
    nav.className = "journey-navigation";
    nav.setAttribute("aria-label", "服务流程导航");
    const navTitle = document.createElement("h3");
    navTitle.className = "journey-navigation-title";
    navTitle.textContent = "使用链路";
    nav.append(navTitle);
    groups.forEach(group => {
      const section = document.createElement(group.main ? "section" : "details");
      section.className = "journey-group";
      if (!group.main && group.pages.some(page => page.id === currentId)) section.open = true;
      const heading = document.createElement(group.main ? "h4" : "summary");
      heading.textContent = group.title;
      const list = document.createElement("ol");
      list.className = "journey-steps";
      group.pages.filter(page => page.id !== "orders").forEach(page => {
        const item = document.createElement("li");
        const link = document.createElement("a");
        link.dataset.journeyId = page.id;
        link.href = page.href;
        link.textContent = page.title;
        if (page.id === currentId) link.setAttribute("aria-current", "page");
        item.append(link);
        if (page.refundStates) item.append(renderRefundStates(page));
        list.append(item);
      });
      section.append(heading, list);
      nav.append(section);
    });

    if (homePanel) {
      homePanel.querySelector(".flow-nav")?.remove();
      const notes = homePanel.querySelector(".design-notes");
      if (notes && location.hash !== "#home-design-notes") notes.open = false;
      homePanel.querySelector("#home-design-notes-link").before(nav);
    } else {
      if (oldPanel) {
        const details = document.createElement("details");
        details.className = "journey-details";
        const summary = document.createElement("summary");
        summary.textContent = ["05-payment-result.html", "06-appointment-result.html", "08-appointment-result.html"].includes(file)
          ? "状态切换" : "设计说明与演示状态";
        const content = document.createElement("div");
        while (oldPanel.firstChild) content.append(oldPanel.firstChild);
        details.append(summary, content);
        oldPanel.replaceWith(panel);
        panel.append(nav, details);
      } else {
        document.querySelector(".presentation, .page-presentation, .preview, .stage")?.append(panel);
        panel.append(nav);
      }
      const tools = document.createElement("div");
      tools.className = "journey-tools";
      [["../design/service-as-offer-ux-spec.html#journey", "需求与流程说明"], ["../design/design-guide/design.md", "Vitamin C 规范"]].forEach(([href, label]) => {
        const link = document.createElement("a");
        link.href = href;
        link.textContent = label;
        tools.append(link);
      });
      panel.append(tools);
    }
    updatePanelCurrent();
  }

  window.ServiceJourneyMap = { groups, repairVersions, renderMain, entryPaths, renderEntryPaths, renderPanel, updatePanelCurrent };
  const board = document.querySelector("[data-journey-board]");
  if (board) renderMain(board);
  const entries = document.querySelector("[data-entry-paths]");
  if (entries) renderEntryPaths(entries);
})();