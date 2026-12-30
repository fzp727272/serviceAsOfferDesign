(() => {
  const scriptBase = document.currentScript?.src || location.href;
  document.body.classList.add("vitamin-app");
  const params = new URLSearchParams(location.search);
  const file = location.pathname.split("/").pop();
  const bookingResult = params.has("bookingResult")
    ? ["created", "conflict", "unknown"].includes(params.get("bookingResult")) ? params.get("bookingResult") : "unknown"
    : null;
  if (bookingResult) {
    params.set("booking", bookingResult === "created" ? "created" : bookingResult === "conflict" ? "none" : "unknown");
    params.delete("demoState");
  }
  if (["06-store-selection.html", "07-date-time-selection.html"].includes(file)) {
    const destination = new URL("10-service-order-detail.html", location.href);
    destination.search = params.toString();
    destination.searchParams.set("selectBooking", "1");
    if (params.get("reschedule") === "1") {
      ["city", "store", "date", "time"].forEach(key => {
        const old = params.get(`old${key[0].toUpperCase()}${key.slice(1)}`);
        if (old) destination.searchParams.set(key, old);
      });
      destination.searchParams.set("booking", "created");
      destination.searchParams.set("notice", "reschedule-unavailable");
      destination.searchParams.delete("selectBooking");
    }
    location.replace(destination.href);
    return;
  }
  let pickerReady;
  const loadScript = name => new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = new URL(name, scriptBase).href;
    script.onload = resolve;
    script.onerror = reject;
    document.head.append(script);
  });
  const openOrderBooking = async (context = new URLSearchParams(location.search), trigger = document.activeElement) => {
    const demo = context.get("demoState");
    const result = context.get("bookingResult");
    const blocked = ["unpaid", "unknown"].includes(context.get("paymentState")) ||
      ["created", "unknown"].includes(context.get("booking")) || ["created", "unknown"].includes(result) ||
      context.get("checkin") === "done" || context.has("serviceState") || context.get("reschedule") === "1" ||
      ["unpaid", "booked", "queued", "active", "completed", "cancelled", "payment-unknown", "booking-unknown"].includes(demo);
    if (blocked) return;
    try {
      pickerReady ||= window.StoreTimePicker ? Promise.resolve() : (typeof storeCities !== 'undefined' ? Promise.resolve() : loadScript("booking-fixtures.js?v=20261104-one-css")).then(() => loadScript("components/store-time-picker.js?v=20261104-one-css-popup"));
      await pickerReady;
      const repairPreview = context.get("context") === "repair";
      const selection = await StoreTimePicker.open({root: document.querySelector(".page-artboard,.artboard,.app"), value: Object.fromEntries(context), mode: repairPreview ? "preview" : "order", trigger, demoState: document.querySelector('[data-booking-preview][aria-pressed="true"]')?.dataset.bookingPreview || "available"});
      if (!selection || repairPreview) return;
      const destination = new URL("10-service-order-detail.html", location.href);
      destination.search = context.toString();
      ["demoState", "selectBooking", "reschedule", "result", "notice", "oldCity", "oldStore", "oldDate", "oldTime"].forEach(key => destination.searchParams.delete(key));
      Object.entries(selection).forEach(([key, value]) => destination.searchParams.set(key, value));
      const outcome = selection.bookingResult || "created";
      destination.searchParams.set("booking", outcome === "created" ? "created" : outcome === "unknown" ? "unknown" : "none");
      destination.searchParams.set("bookingResult", outcome);
      if (context.get("context") !== "benefit") destination.searchParams.set("paymentState", "paid");
      location.assign(destination.href);
    } catch (error) {
      pickerReady = undefined;
      console.error("预约选择器加载失败", error);
      const message = document.createElement("p");
      message.setAttribute("role", "alert");
      message.textContent = "门店时间选择暂时无法加载，请稍后重试。";
      trigger?.insertAdjacentElement("afterend", message);
    }
  };
  window.openServiceOrderBooking = openOrderBooking;
  document.addEventListener("click", event => {
    const link = event.target.closest("a[href]");
    if (!link) return;
    if (link.closest(".journey-navigation")) return;
    const destination = new URL(link.href, location.href);
    const target = destination.pathname.split("/").pop();
    const legacyPicker = ["06-store-selection.html", "07-date-time-selection.html"].includes(target);
    const orderPicker = ["10-service-order-detail.html", "12-service-order-detail.html"].includes(target) && destination.searchParams.get("selectBooking") === "1";
    if (destination.origin !== location.origin || (!legacyPicker && !orderPicker)) return;
    // The workbench has no phone artboard; let its link open the order instead.
    if (!document.querySelector(".page-artboard,.artboard,.app")) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    const context = new URLSearchParams(location.search);
    destination.searchParams.forEach((value, key) => context.set(key, value));
    openOrderBooking(context, link);
  }, true);
  if (params.get("change") === "reschedule") {
    params.delete("change");
    params.set("notice", "reschedule-unavailable");
    const destination = new URL(location.href);
    destination.search = params.toString();
    history.replaceState(null, "", destination);
  }
  if (["08-reschedule-review.html", "10-reschedule-review.html"].includes(file)) {
    const destination = new URL("10-service-order-detail.html", location.href);
    destination.search = params.toString();
    destination.searchParams.set("notice", "reschedule-unavailable");
    destination.searchParams.delete("change");
    destination.searchParams.delete("reschedule");
    if (!params.has("booking")) destination.searchParams.set("booking", "created");
    location.replace(destination.href);
    return;
  }
  const changePages = {
    "11-service-cancel-review.html": "cancel",
    "13-service-cancel-review.html": "cancel",
  };
  if (changePages[file]) {
    const destination = new URL("10-service-order-detail.html", location.href);
    destination.search = params.toString();
    destination.searchParams.set("change", changePages[file]);
    if (changePages[file] === "cancel" && !params.has("paymentState") && !params.has("booking")) destination.searchParams.set("paymentState", "unpaid");
    location.replace(destination.href);
    return;
  }
  document.addEventListener("click", event => {
    const link = event.target.closest("a[href]");
    if (!link) return;
    const destination = new URL(link.href, location.href);
    const kind = changePages[destination.pathname.split("/").pop()];
    if (!kind || destination.origin !== location.origin) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    const context = new URLSearchParams(location.search);
    if (!link.closest(".journey-panel")) {
      destination.searchParams.forEach((value, key) => context.set(key, value));
    }
    const order = new URL("10-service-order-detail.html", location.href);
    order.search = context.toString();
    order.searchParams.set("change", "cancel");
    location.assign(order.href);
  }, true);
  if (file === "index.html") return;
  if (params.has("change")) {
    const kind = params.get("change");
    const destination = new URL(location.href);
    destination.searchParams.delete("change");
    history.replaceState(null, "", destination);
    if (kind === "cancel") {
      setTimeout(() => document.querySelector("#order-cancel-action")?.click(), 0);
    }
  }
  const purchasePages = ["05-order-checkout.html", "05-payment-result.html", "06-appointment-result.html", "07-appointment-detail-cancel.html", "08-reschedule-review.html", "10-service-order-detail.html", "11-service-cancel-review.html", "08-appointment-result.html", "09-appointment-detail-cancel.html", "10-reschedule-review.html", "12-service-order-detail.html", "13-service-cancel-review.html"];
  document.body.classList.toggle("purchase-flow", purchasePages.includes(file));
  if (["07-appointment-detail-cancel.html", "09-appointment-detail-cancel.html", "06-appointment-result.html", "08-appointment-result.html"].includes(file)) {
    const destination = new URL("10-service-order-detail.html", location.href);
    destination.search = params.toString();
    if (["06-appointment-result.html", "08-appointment-result.html"].includes(file)) {
      const result = params.get("result") || "created";
      const knownResult = ["created", "conflict", "unknown"].includes(result) ? result : "unknown";
      destination.searchParams.set("booking", knownResult === "created" ? "created" : knownResult === "conflict" ? "none" : "unknown");
      destination.searchParams.delete("demoState");
      if (knownResult !== "created") destination.searchParams.set("bookingResult", knownResult);
    } else if (!destination.searchParams.has("booking")) destination.searchParams.set("booking", "created");
    destination.searchParams.delete("result");
    location.replace(destination.href);
    return;
  }
  const contextKeys = ["category", "name", "description", "price", "context", "benefit", "equipment", "order", "sourceOrder", "entry", "city", "store", "date", "time", "booking", "serviceState", "checkin", "payment", "paymentState"];
  const withContext = (href) => {
    const url = new URL(href, location.href);
    if (["07-appointment-detail-cancel.html", "09-appointment-detail-cancel.html"].some(name => url.pathname.endsWith(`/${name}`))) {
      url.pathname = url.pathname.replace(/(?:07|09)-appointment-detail-cancel\.html$/, "10-service-order-detail.html");
      if (!params.has("booking") && !url.searchParams.has("booking")) url.searchParams.set("booking", "created");
    }
    const active = new URLSearchParams(location.search);
    if (!url.pathname.endsWith("/01-service-entry.html")) {
      contextKeys.forEach(key => {
        if (active.has(key) && !url.searchParams.has(key)) url.searchParams.set(key, active.get(key));
      });
    }
    if (["10-service-order-detail.html", "12-service-order-detail.html"].some(name => url.pathname.endsWith(`/${name}`))) {
      if (active.get("demoState") === "cancelled") url.searchParams.set("demoState", "cancelled");
    }
    return url;
  };
  document.addEventListener("click", event => {
    const link = event.target.closest("a[href]");
    if (!link || link.closest(".journey-navigation") || link.hasAttribute("download") || link.getAttribute("href").startsWith("#") || link.hasAttribute("data-fresh-start")) return;
    const url = new URL(link.href);
    if (url.origin === location.origin && url.pathname.includes("/prototype/") && url.pathname.endsWith(".html")) {
      link.href = withContext(link.href).href;
    }
  }, true);

  window.ServiceJourneyMap.renderPanel();

  const root = document.querySelector(".artboard, .page-artboard, .device, .phone");
  if (!root) return;
  const serviceImages = { bike: "order-bike-repair.png", badminton: "order-badminton.png", tennis: "order-badminton.png", ski: "device-wedze.png" };
  root.querySelectorAll(".page-thumb, .service-thumb, .service-strip .service-icon").forEach(thumb => {
    const image = document.createElement("img");
    image.src = `assets/figma/${serviceImages[params.get("category")] || serviceImages.bike}`;
    image.alt = params.get("name") || "服务项目";
    image.addEventListener("error", () => {
      thumb.textContent = "服务图片暂不可用";
    });
    thumb.removeAttribute("aria-label");
    thumb.replaceChildren(image);
  });
  const setText = (selector, text) => root.querySelectorAll(selector).forEach(node => { node.textContent = text; });
  let savedCancellation = null;
  if (file === "10-service-order-detail.html" && params.has("order")) {
    try {
      savedCancellation = window.OrderCancellation.get(params.get("order"));
      if (savedCancellation) {
        ["context", "store", "storeId", "city", "date"].forEach(key => {
          if (savedCancellation[key]) params.set(key, savedCancellation[key]);
        });
        if (savedCancellation.bookingTime) params.set("time", savedCancellation.bookingTime);
      }
    } catch (error) {
      console.error("读取取消演示记录失败", error);
      root.querySelector("#cancellation-storage-error").hidden = false;
    }
  }
  const equipmentHints = {
    bike: "可用于自行车，到店时确认具体型号",
    badminton: "可用于羽毛球，到店时确认具体型号",
    tennis: "可用于网球，到店时确认具体型号",
    ski: "可用于滑雪装备，到店时确认具体型号",
  };
  setText(".booking-equipment-value", params.get("equipment") || equipmentHints[params.get("category")] || equipmentHints.bike);
  if (params.has("name")) {
    setText(".page-service-copy > strong, #service-name, .service-strip .service-info > strong", params.get("name"));
    setText(".service-name", params.get("name"));
    root.querySelectorAll(".page-row, .detail").forEach(row => {
      if (["服务", "服务项目"].includes(row.querySelector("span")?.textContent.trim())) row.querySelector("strong").textContent = params.get("name");
    });
  }
  const cities = { shanghai: "上海门店", hangzhou: "杭州门店", beijing: "北京门店" };
  const storeLocations = {
    shanghai: [
      { address: "上海市杨浦区淞沪路161号", distance: "2.3 km", hours: "10:00–22:00" },
      { address: "上海市徐汇区漕溪北路", distance: "4.8 km", hours: "10:00–22:00" },
    ],
    hangzhou: [
      { address: "杭州市滨江区江南大道", distance: "1.8 km", hours: "10:00–22:00" },
      { address: "杭州市西湖区古墩路", distance: "4.2 km", hours: "10:00–22:00" },
    ],
    beijing: [
      { address: "北京市朝阳区大屯路", distance: "3.1 km", hours: "10:00–22:00" },
      { address: "北京市朝阳区广渠路", distance: "5.4 km", hours: "10:00–22:00" },
    ],
  };
  const city = cities[params.get("city")] ? params.get("city") : "shanghai";
  const storeIndex = params.get("store") === "store-2" ? 1 : 0;
  const matchedStore = typeof storeCities === 'undefined' ? null : storeCities.find(item => item.key === city)?.stores.find(item => item.id === params.get('storeId') || item.name === params.get('store'));
  const store = matchedStore?.name || (params.get('store') && !/^store-[12]$/.test(params.get('store')) ? params.get('store') : `${cities[city]} ${storeIndex === 1 ? "02" : "01"}`);
  const storeLocation = matchedStore ? {...matchedStore, distance: `${matchedStore.distance.toFixed(1)} km`} : storeLocations[city][storeIndex];
  const date = params.get("date") || "2026-10-24";
  const time = params.get("time") || "11:00";
  const appointment = /^\d{4}-\d{2}-\d{2}$/.test(date) && /^\d{2}:\d{2}$/.test(time) ? `${date} ${time}` : "请重新选择预约时间";
  const rows = root.querySelectorAll(".page-row, .rows > .row");
  rows.forEach(row => {
    const label = row.querySelector("span")?.textContent.trim();
    const value = row.querySelector("strong");
    if (!value) return;
    if (["门店", "服务门店"].includes(label)) value.textContent = store;
    if (["预约时间", "时间"].includes(label)) value.textContent = appointment;
    if (label === "预约") value.textContent = `${appointment} ${store}`;
    if (label === "装备" && params.has("equipment")) value.textContent = params.get("equipment");
    if (label === "实付金额" && value.id !== "payment-amount" && Number.isFinite(Number(params.get("price"))) && params.has("price")) value.textContent = `¥${Number(params.get("price")).toFixed(2)}`;
    if (["交易", "交易状态"].includes(label) && params.get("context") === "benefit") value.textContent = "权益兑换，无需支付";
    if (["交易", "交易状态"].includes(label) && params.get("paymentState") === "unpaid") value.textContent = "待支付";
  });
  if (params.has("order")) setText(".page-service-copy small", `服务单 ${params.get("order")}`);
  root.querySelectorAll(".page-service-copy small").forEach(node => {
    node.textContent = node.textContent.replace(/（评审示例）| · 评审示例| · 示例/g, "");
  });
  const booking = params.get("booking");
  const booked = booking === "created";
  if (file === "06-store-selection.html") {
    if (params.get("context") === "benefit") setText(".service-strip .service-info span", "权益服务 · 待预约");
    if (params.get("context") === "repair") setText(".service-strip .service-info span", "维修项目待门店确认");
    if (params.get("paymentState") === "unpaid") setText(".service-strip .service-info span", "待支付 · 暂不可预约");
    if (params.get("paymentState") === "unknown") setText(".service-strip .service-info span", "支付待确认 · 暂不可预约");
  }
  if (["11-service-cancel-review.html", "13-service-cancel-review.html"].includes(file)) {
    const orderCancelled = params.get("demoState") === "cancelled";
    const canCancelOrder = !orderCancelled && !booked && booking !== "unknown" && !params.has("serviceState") && params.get("context") !== "benefit" && (params.get("paymentState") === "unpaid" ||
      (!params.has("paymentState") && !booked && booking !== "cancelled"));
    const cancelAction = root.querySelector("[data-open-dialog='service-cancel-dialog']");
    const boundaryMessage = root.querySelector("#service-cancel-boundary");
    if (cancelAction) cancelAction.hidden = !canCancelOrder;
    root.querySelector(".page-foot-actions").classList.toggle("single-action", !canCancelOrder);
    root.querySelectorAll("a[href*='10-service-order-detail.html'], a[href*='12-service-order-detail.html']").forEach(link => {
      const destination = new URL(link.href);
      if (canCancelOrder) destination.searchParams.set("paymentState", "unpaid");
      if (orderCancelled) destination.searchParams.set("demoState", "cancelled");
      link.href = destination.href;
    });
    if (boundaryMessage && orderCancelled) {
      boundaryMessage.textContent = "此待付款服务单已取消，不能再次取消。";
      const feedback = root.querySelector("#service-cancel-feedback");
      if (feedback) feedback.hidden = false;
      setText(".page-intro h1", "服务单已取消");
      const returnLink = root.querySelector(".page-foot-actions a[href*='10-service-order-detail.html'], .page-foot-actions a[href*='12-service-order-detail.html']");
      if (returnLink) {
        const destination = new URL(returnLink.href);
        destination.searchParams.set("demoState", "cancelled");
        destination.searchParams.set("paymentState", "unpaid");
        destination.searchParams.set("booking", "none");
        returnLink.href = destination.href;
      }
    } else if (boundaryMessage && !canCancelOrder) {
      setText(".page-intro h1", "当前服务单不可取消");
      boundaryMessage.textContent = params.get("paymentState") === "unknown"
        ? "支付结果待确认，暂不能取消服务单。请返回订单查看状态，勿重复支付。"
        : "此服务单不能在此取消。预约建立后、到店扫码签到前，可在服务单内取消本次预约。";
    }
    rows.forEach(row => {
      const label = row.querySelector("span")?.textContent.trim();
      const value = row.querySelector("strong");
      if (!value) return;
      if (label === "预约") value.textContent = booking === "created" ? `${appointment} ${store}` : booking === "cancelled" ? "预约已取消" : "尚未创建";
      if (label === "服务单状态") value.textContent = orderCancelled ? "已取消" : canCancelOrder ? "待支付" : params.get("paymentState") === "unknown" ? "支付待确认" : "已生效";
      if (label === "交易") value.textContent = orderCancelled || canCancelOrder ? "未支付" : params.get("context") === "benefit" ? "权益兑换" : params.get("paymentState") === "unknown" ? "待确认" : "已支付";
    });
  }
  if (["13-message-landing.html", "15-message-landing.html"].includes(file)) {
    const events = {
      "order-created": { title: "服务下单成功", description: "这笔服务订单已创建，您可以在订单中查看下一步。", state: params.get("context") === "benefit" ? "pending" : "unpaid" },
      booked: { title: "预约成功", description: "门店和到店时间已确认，请按时携带装备到店。", state: "booked" },
      reminder: { title: "即将到预约时间", description: "请核对门店与预约时间，到店后扫描门店签到二维码。", state: "booked" },
      queued: { title: "签到成功，开始排队", description: "请留意门店叫号，排队编号和预计等待时间如下。", state: "queued" },
      completed: { title: "服务已完成", description: "本次服务已完成，您可以查看订单详情。", state: "completed" },
      cancelled: { title: "服务订单已取消", description: "这笔服务订单已取消，请在订单详情查看资金处理进度。", state: "cancelled" },
      "store-cancelled": { title: "门店已取消服务订单", description: "门店已取消这笔服务订单，请在订单详情查看原因和资金处理进度。", state: "cancelled", paid: true },
      "refund-succeeded": { title: "退款成功", description: "退款已原路退回，请在订单详情查看退款信息。此消息仅为演示。", state: "cancelled", paid: true, refund: "succeeded" },
      "refund-failed": { title: "退款处理异常", description: "退款尚未完成，请在订单详情查看处理提示。此消息仅为演示。", state: "cancelled", paid: true, refund: "failed" },
    };
    let messageEvent = params.get("messageEvent") || (params.get("serviceState") === "completed" ? "completed" : booked ? "booked" : "order-created");
    const renderMessage = () => {
      const item = Object.hasOwn(events, messageEvent) ? events[messageEvent] : null;
      const link = document.querySelector("#message-order-link");
      const error = document.querySelector("#message-feedback");
      error.hidden = Boolean(item);
      if (!item) {
        setText("#message-title", "无法识别此通知");
        setText("#message-description", "消息中的事件信息无效，请从我的订单查看当前服务。");
        error.textContent = "消息事件无效，不能据此判断服务订单状态。";
        link.dataset.destination = "my-orders.html";
        link.setAttribute("label", "前往我的订单");
        return;
      }
      setText("#message-title, .page-service .page-tag", item.title);
      setText("#message-description", item.description);
      rows.forEach(row => {
        if (row.querySelector("span")?.textContent.trim() === "当前进度") row.querySelector("strong").textContent = item.title;
      });
      ["#message-queue-number", "#message-queue-wait", "#message-queue-note"].forEach(selector => {
        root.querySelector(selector).hidden = messageEvent !== "queued";
      });
      document.querySelectorAll("[data-message-event]").forEach(button => {
        button.setAttribute("aria-pressed", String(button.dataset.messageEvent === messageEvent));
      });
      const destination = withContext("10-service-order-detail.html");
      ["serviceState", "checkin", "bookingResult", "messageEvent"].forEach(key => destination.searchParams.delete(key));
      destination.searchParams.set("demoState", item.state);
      destination.searchParams.set("booking", ["booked", "queued", "completed"].includes(item.state) ? "created" : "none");
      destination.searchParams.set("paymentState", item.state === "unpaid" ? "unpaid" : item.state === "cancelled" ? (item.paid || params.get("paymentState") === "paid" ? "paid" : "unpaid") : "paid");
      if (messageEvent === "store-cancelled") destination.searchParams.set("cancelSource", "store");
      else destination.searchParams.delete("cancelSource");
      if (item.refund) destination.searchParams.set("refundState", item.refund);
      else destination.searchParams.delete("refundState");
      if (item.state === "queued") destination.searchParams.set("checkin", "done");
      link.dataset.destination = destination.href;
      link.setAttribute("label", "查看这笔服务订单");
      if (!link.dataset.boundDestination) {
        link.dataset.boundDestination = "true";
        link.addEventListener("click", () => {
          if (link.dataset.destination) location.href = link.dataset.destination;
        });
      }
      const current = new URL(location.href);
      current.searchParams.set("messageEvent", messageEvent);
      history.replaceState(null, "", current);
    };
    document.querySelectorAll("[data-message-event]").forEach(button => {
      button.addEventListener("click", () => {
        messageEvent = button.dataset.messageEvent;
        renderMessage();
      });
    });
    renderMessage();
  }
  if (["07-appointment-detail-cancel.html", "09-appointment-detail-cancel.html", "10-service-order-detail.html", "12-service-order-detail.html"].includes(file)) {
    if (file.includes("appointment-detail-cancel") && booking === "cancelled") {
      setText("#appointment-state, .page-heading", "预约已取消");
      root.querySelector("#cancel-appointment-action").hidden = true;
    }
    if (file.endsWith("service-order-detail.html")) {
      const initialState = params.get("demoState") === "cancelled" ? "cancelled" :
        params.get("serviceState") === "completed" ? "completed" :
          params.get("serviceState") === "active" ? "active" :
            params.get("checkin") === "done" ? "queued" :
              params.get("demoState") || (params.get("paymentState") === "unknown" ? "payment-unknown" :
          booking === "unknown" ? "booking-unknown" :
          params.get("paymentState") === "unpaid" ? "unpaid" :
              booking === "cancelled" ? "booking-cancelled" : booked ? "booked" : "pending");
      const orderStates = {
        unpaid: { tag: "待付款", heading: "订单待支付", appointment: "尚未创建", location: "选择后显示", payment: "待支付", progress: 0, action: "继续支付", href: "05-order-checkout.html", ticket: false },
        pending: { tag: "待预约", heading: params.get("context") === "benefit" ? "权益服务，待预约" : "已支付，待预约", appointment: "尚未创建", location: "选择后显示", payment: params.get("context") === "benefit" ? "权益兑换" : "已支付", progress: 0, action: "选择门店与时段", href: "10-service-order-detail.html?selectBooking=1", ticket: false },
        booked: { tag: "待到店", heading: "预约成功，待到店", appointment: "已创建", location: `${store} ${appointment}`, payment: params.get("context") === "benefit" ? "权益兑换" : "已支付", progress: 1, action: "去门店", href: "#store-navigation-dialog", ticket: true },
        queued: { tag: "排队中", heading: "已到店，正在排队", appointment: "已创建", location: `${store} ${appointment}`, payment: params.get("context") === "benefit" ? "权益兑换" : "已支付", progress: 2, ticket: true },
        "booking-cancelled": { tag: "预约已取消", heading: "预约已取消，订单保留", appointment: "已取消", location: `${store} ${appointment}`, payment: params.get("context") === "benefit" ? "权益兑换" : "已支付", progress: 0, action: "重新预约", href: "10-service-order-detail.html?selectBooking=1", ticket: false, feedback: "本次预约已取消，服务订单保留。您可以重新选择门店和时间。" },
        "booking-expired": { tag: "待预约", heading: "本次预约已自动取消", appointment: "本次预约已取消", location: "请重新选择门店和时间", payment: params.get("context") === "benefit" ? "权益兑换" : "已支付", progress: 0, action: "重新预约", href: "10-service-order-detail.html?selectBooking=1", ticket: false, feedback: "预约当天该次预约无任何记录更新，系统于当晚 23:59 取消预约。服务订单保留，状态回退为待预约。" },
        active: { tag: "服务中", heading: "服务进行中", appointment: "已创建", location: `${store} ${appointment}`, payment: params.get("context") === "benefit" ? "权益兑换" : "已支付", progress: 3, action: "返回我的订单", href: "my-orders.html", ticket: false },
        completed: { tag: "已完成", heading: "服务已完成", appointment: "已创建", location: `${store} ${appointment}`, payment: params.get("context") === "benefit" ? "权益兑换" : "已支付", progress: 3, ticket: false },
        cancelled: { tag: "订单已取消", heading: "服务订单已取消", appointment: "尚未创建", location: "未预约", payment: "未支付", progress: 0, action: "重新下单", href: "01-service-entry.html?scenario=all", ticket: false, outline: true, feedback: "订单已取消，无需继续支付" },
        "payment-unknown": { tag: "支付待确认", heading: "支付结果待确认", appointment: "尚未创建", location: "尚未预约", payment: "待确认", progress: -1, action: "查看支付结果", href: "05-payment-result.html?paymentState=unknown", ticket: false, feedback: "暂未确认扣款结果，请勿重复支付。结果确认后再预约。" },
        "booking-unknown": { tag: "预约待确认", heading: "预约结果待确认", appointment: "待确认", location: "提交结果待确认", payment: params.get("context") === "benefit" ? "权益兑换" : "已支付", progress: -1, action: "查看预约结果", href: "#booking-result-dialog", ticket: false, statusMessage: "暂未查明本次预约结果，请勿重复提交。服务订单保留，查询确认后再继续。" },
      };
      const statusIcons = {
        unpaid: "payment",
        pending: "pending",
        booked: "map-pin",
        queued: "time",
        "booking-cancelled": "cancel",
        "booking-expired": "overdue",
        active: "refresh",
        completed: "completed",
        cancelled: "cancel",
        "payment-unknown": "attention",
        "booking-unknown": "attention",
      };
      let state = orderStates[initialState] ? initialState : "pending";
      const cancellation = window.OrderCancellation;
      const isCurrentDetail = file === "10-service-order-detail.html";
      let cancelRecord = savedCancellation;
      if (cancelRecord) state = "cancelled";
      let previewCancelSource = state === "cancelled" ? params.get("cancelSource") : null;
      let cancelledPaid = cancelRecord ? cancelRecord.paid : params.get("paymentState") === "paid";
      let cancelledBooking = cancelRecord ? cancelRecord.booking : params.get("cancelledBooking");
      const requestedRefundState = cancellation?.normalizeRefundState(params.get("refundState"));
      let refundState = cancelRecord?.refundState || (Object.hasOwn(cancellation?.refundLabels || {}, requestedRefundState) ? requestedRefundState : "processing");
      const previewTimes = {
        cancelled: "2026-10-24 10:40:00（示例）",
        initiated: "2026-10-24 10:40:10（示例）",
        processing: "2026-10-24 10:42:00（示例）",
        succeeded: "2026-10-24 11:10:00（示例）",
        failed: "2026-10-24 11:10:00（示例）",
      };
      const primaryAction = root.querySelector("#order-primary-action");
      const resultDialog = document.querySelector("#booking-result-dialog");
      const showBookingResult = result => {
        const created = result === "created";
        const failed = result === "conflict";
        document.querySelector("#booking-result-title").textContent = created ? "预约成功" : failed ? "本次预约未成功" : "预约结果待确认";
        document.querySelector("#booking-result-description").textContent = created
          ? "已确认预约成功，门店和到店时间已更新到这笔服务订单。"
          : failed ? "已确认本次预约未成功，所选时段未能保留。服务订单仍在，您可以重新选择门店和时间。"
            : "暂时无法查明本次预约是否成功，请勿重复提交。结果确认前不能扫码签到。";
        document.querySelector("#booking-result-summary").textContent = `${params.get("name") || "自行车标准保养套餐"} · ${store} · ${appointment}${created ? "" : "（本次提交信息，非成功凭证）"}`;
        if (!resultDialog.open) resultDialog.showModal();
      };
      const cancelAppointmentSummary = document.querySelector("#cancel-appointment-summary");
      if (cancelAppointmentSummary) cancelAppointmentSummary.textContent = `${store} · ${appointment}`;
      let copyToastTimer;
      if (file === "10-service-order-detail.html") {
        const scanDemo = document.querySelector("#scan-demo");
        const refundPopup = root.querySelector("#refund-history-popup");
        root.querySelector("#refund-entry").addEventListener("click", () => {
          refundPopup.open();
          refundPopup.querySelector(".vitamin-popup__close").focus();
        });
        root.querySelector("#refund-history-close").addEventListener("click", () => refundPopup.close());
        root.querySelector("#order-checkin-action").addEventListener("click", () => {
          if (!scanDemo.open) scanDemo.showModal();
        });
        document.querySelector("#scan-demo-close").addEventListener("click", () => scanDemo.close());
        document.querySelector("#scan-demo-complete").addEventListener("click", () => {
          scanDemo.close();
          state = "queued";
          renderOrderState();
        });
      }
      setText("#order-number", params.get("order") || "SO-2601024");
      setText("#order-created-at", params.get("orderTime") || "2026-10-24 10:30");
      root.querySelector("#order-number-copy").addEventListener("click", async () => {
        const orderNumber = root.querySelector("#order-number").textContent.trim();
        let copied = false;
        if (navigator.clipboard?.writeText) {
          try {
            await navigator.clipboard.writeText(orderNumber);
            copied = true;
          } catch (error) {
            console.warn("无法使用剪贴板 API，将尝试兼容复制方式。", error);
          }
        }
        if (!copied) {
          const input = document.createElement("textarea");
          input.value = orderNumber;
          input.setAttribute("readonly", "");
          input.setAttribute("aria-hidden", "true");
          input.style.position = "fixed";
          input.style.opacity = "0";
          document.body.append(input);
          input.select();
          try {
            copied = document.execCommand("copy");
          } catch (error) {
            console.warn("兼容复制方式也未能复制订单编号。", error);
          } finally {
            input.remove();
          }
        }
        const toast = root.querySelector("#order-toast");
        toast.textContent = copied ? "已复制订单编号" : "复制失败，请手动选择订单编号";
        toast.hidden = false;
        window.clearTimeout(copyToastTimer);
        copyToastTimer = window.setTimeout(() => {
          toast.hidden = true;
        }, 2000);
      });
      primaryAction.addEventListener("click", event => {
        if (state === "booking-unknown") {
          event.preventDefault();
          showBookingResult("unknown");
          return;
        }
        if (primaryAction.dataset.destination) {
          if (primaryAction.dataset.external === "true") window.open(primaryAction.dataset.destination, "_blank", "noopener,noreferrer");
          else location.href = primaryAction.dataset.destination;
        }
      });
      document.querySelector("[data-cancel-order]")?.addEventListener("click", () => {
        document.querySelector("#cancel-order-dialog")?.close();
        state = "cancelled";
        renderOrderState();
      });
      if (isCurrentDetail) {
        const dialog = document.querySelector("#order-cancellation-confirm");
        const reason = document.querySelector("#order-cancellation-reason");
        const errorMessage = document.querySelector("#order-cancellation-error");
        function clearReasonError() {
          reason.removeAttribute("aria-invalid");
          reason.removeAttribute("aria-describedby");
          errorMessage.hidden = true;
        }
        reason.addEventListener("change", () => {
          if (reason.value && reason.hasAttribute("aria-invalid")) clearReasonError();
        });
        root.querySelector("#order-cancel-action").addEventListener("click", () => {
          if (!cancellation.canCancel(state)) return;
          reason.value = "";
          clearReasonError();
          const booked = state === "booked";
          const bookingSummary = dialog.querySelector("#order-cancellation-booking");
          dialog.querySelector("#order-cancellation-name").textContent = params.get("name") || "自行车标准保养套餐";
          dialog.querySelector("#order-cancellation-number").textContent = `订单号 ${params.get("order") || "SO-2601024"}`;
          bookingSummary.textContent = booked ? `${store} · ${appointment}` : "";
          bookingSummary.hidden = !booked;
          dialog.querySelector("#order-cancellation-booking-impact").hidden = !booked;
          const amount = Number(params.get("price") || 199.9);
          dialog.querySelector("#order-cancellation-refund").textContent = params.get("context") === "benefit"
            ? "本单无支付交易，无需退款。"
            : state === "unpaid"
            ? "订单未支付，无需退款。"
            : Number.isFinite(amount) && amount >= 0 && amount < 1e21
            ? `实付 ¥${amount.toFixed(2)} 将全额退回原支付渠道。`
            : "订单金额异常，暂不能取消，请核对订单。";
          dialog.showModal();
        });
        document.querySelector("#order-cancellation-back").addEventListener("click", () => dialog.close());
        document.querySelector("#order-cancellation-submit").addEventListener("click", () => {
          if (!cancellation.canCancel(state)) {
            errorMessage.textContent = "订单状态已变化，当前不能取消，请重新查看订单。";
            errorMessage.hidden = false;
            return;
          }
          if (!reason.value) {
            errorMessage.textContent = "请选择取消原因。";
            errorMessage.hidden = false;
            reason.setAttribute("aria-invalid", "true");
            reason.setAttribute("aria-describedby", errorMessage.id);
            reason.focus();
            return;
          }
          const amount = Number(params.get("price") || 199.9);
          const paid = state !== "unpaid" && params.get("context") !== "benefit";
          if (paid && (!Number.isFinite(amount) || amount < 0 || amount >= 1e21)) {
            errorMessage.textContent = "订单金额异常，暂不能取消，请核对订单。";
            errorMessage.hidden = false;
            return;
          }
          const now = new Date().toLocaleString("zh-CN", { hour12: false });
          const record = {
            order: params.get("order") || "SO-2601024",
            context: params.get("context") || "purchase",
            store,
            storeId: params.get("storeId"),
            city,
            date,
            bookingTime: time,
            paid,
            amount: paid ? amount : null,
            booking: ["booked", "queued", "active"].includes(state) ? "created" : "none",
            actor: "customer",
            reason: reason.value,
            time: now,
            refundState: paid ? "processing" : null,
            refundUpdatedAt: paid ? now : null,
            refundEvents: paid ? [{ state: "initiated", time: now }, { state: "processing", time: now }] : [],
          };
          try {
            cancellation.save(record);
          } catch (error) {
            console.error("保存取消演示记录失败", error);
            errorMessage.textContent = "无法保存本地演示记录，请检查浏览器存储后重试。";
            errorMessage.hidden = false;
            return;
          }
          cancelRecord = record;
          cancelledPaid = record.paid;
          cancelledBooking = record.booking;
          refundState = record.refundState;
          state = "cancelled";
          dialog.close();
          renderOrderState();
        });
        document.querySelectorAll("[data-refund-state]").forEach(button => {
          button.addEventListener("click", () => {
            const feedback = document.querySelector("#refund-preview-feedback");
            if (state !== "cancelled" || !cancelledPaid) {
              feedback.textContent = "请先查看已支付且已取消的订单，再切换退款演示状态。";
              return;
            }
            const nextState = button.dataset.refundState;
            if (nextState !== refundState && cancelRecord) {
              const now = new Date().toLocaleString("zh-CN", { hour12: false });
              const nextRecord = { ...cancelRecord, refundState: nextState, refundUpdatedAt: now, refundEvents: [...cancellation.refundEvents(cancelRecord), { state: nextState, time: now }] };
              try {
                cancellation.save(nextRecord);
              } catch (error) {
                console.error("保存退款演示状态失败", error);
                feedback.textContent = "无法保存本地退款演示状态，请检查浏览器存储。";
                return;
              }
              cancelRecord = nextRecord;
            }
            refundState = nextState;
            feedback.textContent = "仅切换本地演示状态，不代表实际退款结果。";
            renderOrderState();
          });
        });
      }
      const renderOrderState = () => {
        const current = orderStates[state];
        const statusSymbol = root.querySelector(".order-status-symbol");
        statusSymbol.dataset.state = state;
        statusSymbol.querySelector("vitamin-icon").setAttribute("name", statusIcons[state]);
        setText("#order-status-tag", current.tag);
        const storeCancelled = state === "cancelled" && (cancelRecord ? cancelRecord.actor === "store" : previewCancelSource === "store");
        setText("#order-status-heading", storeCancelled ? "门店已取消订单" : current.heading);
        const noTransaction = params.get("context") === "benefit";
        setText("#order-transaction-status", state === "cancelled" ? cancelledPaid ? "已支付" : noTransaction ? "无支付交易" : "未支付" : current.payment);
        setText("#order-payment-method", params.get("context") === "benefit"
          ? "权益兑换"
          : state === "payment-unknown" ? "待确认"
            : state === "unpaid" || (state === "cancelled" && !cancelledPaid) ? "未支付"
              : "微信支付");
        const unpaid = state === "unpaid" || (state === "cancelled" && !cancelledPaid);
        const amount = state === "cancelled" && cancelRecord?.paid ? cancelRecord.amount : Number(params.get("price") || 199.9);
        setText("#order-amount-label", state === "cancelled" && !cancelledPaid || isCurrentDetail && noTransaction ? "支付说明" : unpaid ? "待付金额" : state === "payment-unknown" ? "订单金额" : isCurrentDetail ? "已支付" : "实付金额");
        const orderAmount = state === "cancelled" && !cancelledPaid ? noTransaction ? "无支付交易" : "未支付，无需退款" :
          params.get("context") === "benefit" ? "权益兑换，无需支付" :
          Number.isFinite(amount) && amount >= 0 && amount < 1e21 ? amount : "金额异常，请核对订单";
        if (file === "10-service-order-detail.html") {
          window.PrototypePrice.render(root.querySelector("#order-amount"), orderAmount, {size: "large"});
          const serviceTotal = noTransaction ? "权益兑换" : Number.isFinite(amount) && amount >= 0 && amount < 1e21 ? amount : "金额异常，请核对订单";
          window.PrototypePrice.render(root.querySelector("#order-service-total"), serviceTotal, {size: "medium"});
        } else {
          setText("#order-amount", typeof orderAmount === "number" ? `¥${orderAmount.toFixed(2)}` : orderAmount);
        }
        setText("#order-source", params.get("context") === "benefit" ? "装备权益兑换" : "线上购买");
        const hasServiceEquipment = isCurrentDetail && ["active", "completed"].includes(state);
        setText("#order-equipment", params.get("equipment") || (hasServiceEquipment ? "Rockrider ST 530 山地自行车（示例）" : "未指定，到店时确认"));
        if (isCurrentDetail) root.querySelector("#order-equipment-rfid-row").hidden = !hasServiceEquipment;
        setText("#order-appointment-status", state === "cancelled" && cancelledBooking === "created" ? "已取消" : current.appointment);
        setText("#order-appointment-location", current.location);
        setText("#order-store-name", store);
        setText("#order-store-address", storeLocation.address);
        setText("#order-store-distance", storeLocation.distance || "");
        const storeDistance = root.querySelector("#order-store-distance");
        if (storeDistance) storeDistance.hidden = !storeLocation.distance;
        setText("#order-store-hours", `营业时间 ${storeLocation.hours}`);
        setText("#order-store-appointment-time", appointment);
        const isCurrentOrderDetail = file === "10-service-order-detail.html";
        const hasPrimaryAction = isCurrentOrderDetail
          ? !["queued", "active"].includes(state)
          : !["queued", "completed"].includes(state);
        primaryAction.hidden = !hasPrimaryAction;
        if (hasPrimaryAction) {
          const action = isCurrentOrderDetail && state === "pending" ? "去预约" : isCurrentOrderDetail && state === "completed" ? "查看更多服务" : current.action;
          const href = isCurrentOrderDetail && state === "completed" ? "01-service-entry.html?scenario=all" : current.href;
          primaryAction.setAttribute("label", action);
          primaryAction.dataset.destination = current.outline ? new URL(href, location.href).href : withContext(href).href;
          primaryAction.classList.toggle("brand-outline", Boolean(current.outline));
          primaryAction.toggleAttribute("data-fresh-start", Boolean(current.outline));
        }
        const canCancelOrder = isCurrentDetail ? state !== "booked" && cancellation.canCancel(state) : state === "unpaid";
        const canContact = isCurrentDetail && (["queued", "active"].includes(state) || (state === "cancelled" && cancelledPaid && refundState === "failed"));
        root.querySelector("#order-cancel-action").hidden = !canCancelOrder;
        root.querySelector("#order-cancel-action").setAttribute("label", "取消订单");
        if (isCurrentDetail) {
          root.querySelector("#order-contact-action").hidden = !canContact;
          const refundEntryRow = root.querySelector("#refund-entry-row");
          refundEntryRow.hidden = state !== "cancelled";
          const refundPopup = root.querySelector("#refund-history-popup");
          if (state !== "cancelled" && refundPopup.querySelector("dialog")?.open) refundPopup.close();
          refundEntryRow.dataset.status = refundPopup.dataset.status = cancelledPaid ? refundState : "none";
          const refundLabel = cancelledPaid ? cancellation.refundLabels[refundState] : "无需退款";
          const refundEntry = root.querySelector("#refund-entry");
          refundEntry.setAttribute("label", refundLabel);
          refundEntry.setAttribute("aria-label", `查看退款记录，${refundLabel}`);
          const events = cancelRecord ? cancellation.refundEvents(cancelRecord) : [];
          const recordedTimes = Object.fromEntries(["initiated", "processing", "succeeded", "failed"].map(eventState => [
            eventState, [...events].reverse().find(event => event.state === eventState)?.time,
          ]));
          recordedTimes.cancelled = cancelRecord?.time;
          const timelineStates = ["cancelled", "initiated", "processing", ...(["succeeded", "failed"].includes(refundState) ? [refundState] : [])];
          const eventTime = eventState => {
            if (recordedTimes[eventState]) return recordedTimes[eventState];
            if (!cancelRecord) return previewTimes[eventState] || "记录未提供";
            const index = timelineStates.indexOf(eventState);
            const adjacent = index < 0 ? [] : [...timelineStates.slice(0, index).reverse(), ...timelineStates.slice(index + 1)];
            const anchor = adjacent.map(key => recordedTimes[key]).find(Boolean);
            return anchor ? `${anchor}（示例）` : previewTimes[eventState] || "记录未提供";
          };
          setText("#cancel-actor", cancelRecord ? cancelRecord.actor === "store" ? "门店" : "用户" : storeCancelled ? "门店" : "演示状态，未指定");
          setText("#cancel-time", eventTime("cancelled"));
          setText("#cancel-reason", cancelRecord?.reason || "演示状态，未指定");
          setText("#refund-cancel-event", storeCancelled ? "门店已取消订单" : cancelRecord ? "用户已取消订单" : "订单已取消");
          setText("#refund-status", cancelledPaid && refundState === "failed" ? "退款异常，请联系门店" : refundLabel);
          setText("#refund-time", eventTime(refundState));
          root.querySelector("#refund-time-row").hidden = !cancelledPaid;
          root.querySelector("#refund-processing-event").hidden = !cancelledPaid || !["succeeded", "failed"].includes(refundState);
          root.querySelector("#refund-initiation-event").hidden = !cancelledPaid;
          setText("#refund-processing-time", eventTime("processing"));
          setText("#refund-initiation-time", eventTime("initiated"));
          root.querySelector("#refund-amount-row").hidden = !cancelledPaid;
          root.querySelector("#refund-channel-row").hidden = !cancelledPaid;
          setText("#refund-amount", typeof orderAmount === "number" ? `¥${orderAmount.toFixed(2)}` : orderAmount);
          const refundNote = root.querySelector("#refund-note");
          refundNote.hidden = cancelledPaid && refundState === "succeeded";
          setText("#refund-note", !cancelledPaid ? noTransaction ? "本单无支付交易。" : "订单未支付，无需退款。" :
            refundState === "succeeded" ? "" :
              refundState === "failed" ? "退款尚未完成，请联系门店或客服核实。" :
                "全额原路退回，实际处理及到账时间待确认。");
          document.querySelectorAll("[data-refund-state]").forEach(button => button.setAttribute("aria-pressed", String(state === "cancelled" && cancelledPaid && button.dataset.refundState === refundState)));
        }
        const footActions = root.querySelector("#order-foot-actions");
        footActions.hidden = !hasPrimaryAction && !canCancelOrder && !canContact;
        footActions.classList.toggle("single-action", Number(hasPrimaryAction) + Number(canCancelOrder) + Number(canContact) + Number(state === "booked") === 1);
        const showHistoryBooking = isCurrentOrderDetail && (["active", "completed"].includes(state) || (state === "cancelled" && cancelledBooking === "created"));
        if (!isCurrentOrderDetail) root.querySelector("#service-record").hidden = state !== "completed";
        root.querySelector("#store-queue-result").hidden = state !== "queued";
        const hasAppointment = ["booked", "queued", "active", "completed", "booking-cancelled"].includes(state) || (state === "cancelled" && cancelledBooking === "created");
        const appointmentDetails = root.querySelector("#order-store-details");
        const bookingSummary = root.querySelector("#booking-summary");
        const serviceDetails = root.querySelector("#order-service-details");
        const fulfillment = root.querySelector("#order-fulfillment");
        const bookingCancelled = state === "booking-cancelled" || (state === "cancelled" && cancelledBooking === "created");
        setText("#order-booking-title", bookingCancelled ? "已取消预约" : "预约信息");
        appointmentDetails.classList.toggle("is-cancelled", bookingCancelled);
        appointmentDetails.hidden = !hasAppointment;
        if (isCurrentOrderDetail) {
          const bookingList = root.querySelector("#order-booking-list");
          const storeCard = appointmentDetails.querySelector(".order-store-card");
          setText("#history-booking-time", appointment);
          setText("#history-booking-contact", root.querySelector("#order-booking-contact").textContent);
          setText("#history-booking-store", store);
          bookingList.hidden = !showHistoryBooking;
          storeCard.hidden = showHistoryBooking;
        }
        const orderCancelled = state === "cancelled";
        const bookingCancelledNote = root.querySelector("#booking-cancelled-note");
        bookingCancelledNote.hidden = state !== "booking-cancelled";
        bookingCancelledNote.textContent = state === "booking-cancelled" ? current.feedback : "";
        bookingSummary.hidden = hasAppointment;
        if (bookingCancelled) {
          if (isCurrentOrderDetail) root.querySelector("#order-information").before(appointmentDetails);
          else fulfillment.after(appointmentDetails);
        } else if (showHistoryBooking) {
          root.querySelector("#order-information").after(appointmentDetails);
        } else if (state === "completed") {
          serviceDetails.after(appointmentDetails);
        } else {
          serviceDetails.before(appointmentDetails);
        }
        if (!isCurrentOrderDetail) {
          if (state === "cancelled") fulfillment.after(bookingSummary);
          else fulfillment.before(bookingSummary);
        }
        const checkinSection = root.querySelector(isCurrentOrderDetail ? "#appointment-checkin" : "#appointment-qr");
        checkinSection.hidden = state !== "booked";
        const cancelFeedback = root.querySelector("#cancel-feedback");
        const statusMessage = root.querySelector("#order-status-message");
        const inlinePaymentFeedback = isCurrentOrderDetail && state === "payment-unknown";
        const message = inlinePaymentFeedback ? current.feedback : current.statusMessage ||
          (!isCurrentOrderDetail && ["queued", "active"].includes(state) ? "签到后不能自助取消订单，如需取消请联系门店处理。" : "");
        statusMessage.hidden = !message;
        statusMessage.textContent = message || "";
        const hasCancelFeedback = Boolean(current.feedback) && !bookingCancelled && !orderCancelled && !inlinePaymentFeedback;
        cancelFeedback.hidden = !hasCancelFeedback;
        cancelFeedback.textContent = hasCancelFeedback ? current.feedback : "";
        root.querySelector("#cancel-appointment-action").hidden = state !== "booked";
        const storeContactName = document.querySelector("#store-contact-name");
        if (storeContactName) storeContactName.textContent = store;
        const navigationUrl = new URL("https://apis.map.qq.com/uri/v1/search");
        navigationUrl.searchParams.set("keyword", `${store} ${storeLocation.address}`);
        navigationUrl.searchParams.set("region", cities[city].replace("门店", ""));
        navigationUrl.searchParams.set("referer", "service-as-offer");
        document.querySelector("#store-navigation-address").textContent = `${store} · ${storeLocation.address}`;
        document.querySelector("#wechat-navigation-link").href = navigationUrl.href;
        const storeMapLink = root.querySelector("#order-store-map-link");
        if (storeMapLink) {
          storeMapLink.href = navigationUrl.href;
          storeMapLink.setAttribute("aria-label", `在微信地图中查看${store}`);
        }
        const storeNavigationLink = root.querySelector("#order-store-navigation-link");
        storeNavigationLink.href = navigationUrl.href;
        storeNavigationLink.setAttribute("aria-label", `导航到${store}`);
        if (isCurrentOrderDetail && state === "booked") {
          current.navigationHref = navigationUrl.href;
          primaryAction.dataset.destination = current.navigationHref;
          primaryAction.dataset.external = "true";
        } else {
          delete primaryAction.dataset.external;
        }
        const timeline = root.querySelector("#order-timeline");
        const progress = state === "completed" ? 4 : current.progress;
        fulfillment.hidden = unpaid || state === "cancelled" || progress < 0;
        Array.from(timeline.children).forEach((item, index) => {
          item.classList.toggle("current", index === progress);
          item.classList.toggle("complete", index < progress);
          if (index === progress) item.setAttribute("aria-current", "step");
          else item.removeAttribute("aria-current");
        });
        document.querySelectorAll("[data-order-state]").forEach(button => button.setAttribute("aria-pressed", String(button.dataset.orderState === state)));
        document.querySelector("#order-state-feedback").textContent = `当前预览：${current.tag}。切换状态仅用于原型演示，不会变更真实订单。`;
        const next = new URL(location.href);
        next.searchParams.set("demoState", state);
        next.searchParams.set("paymentState", state === "payment-unknown" ? "unknown" : unpaid ? "unpaid" : "paid");
        if (state === "cancelled" && cancelRecord) next.searchParams.set("order", cancelRecord.order);
        if (state === "cancelled" && cancelledPaid) next.searchParams.set("refundState", refundState);
        else next.searchParams.delete("refundState");
        next.searchParams.set("booking", state === "booking-unknown" ? "unknown" : ["booked", "queued", "active", "completed"].includes(state) ? "created" : ["booking-cancelled", "booking-expired"].includes(state) ? "cancelled" : "none");
        if (state === "cancelled" && cancelledBooking === "created") next.searchParams.set("cancelledBooking", "created");
        else next.searchParams.delete("cancelledBooking");
        if (isCurrentDetail) next.searchParams.delete("actor");
        if (state === "cancelled" && !cancelRecord && previewCancelSource === "store") next.searchParams.set("cancelSource", "store");
        else next.searchParams.delete("cancelSource");
        ["bookingResult", "result", "reschedule", "oldDate", "oldTime", "oldCity", "oldStore", "notice"].forEach(key => next.searchParams.delete(key));
        if (state === "queued") next.searchParams.set("checkin", "done");
        else next.searchParams.delete("checkin");
        if (state === "active" || state === "completed") next.searchParams.set("serviceState", state);
        else next.searchParams.delete("serviceState");
        history.replaceState(null, "", next);
        window.ServiceJourneyMap.updatePanelCurrent();
        if (hasPrimaryAction) {
          const href = isCurrentOrderDetail && state === "completed" ? "01-service-entry.html?scenario=all" : current.href;
          primaryAction.dataset.destination = current.navigationHref || (current.outline || href.startsWith("#") ? href : withContext(href).href);
        }
      };
      document.querySelectorAll("[data-order-state]").forEach(button => {
        button.addEventListener("click", () => {
          if (button.dataset.orderState === "cancelled" && state !== "cancelled") {
            cancelledPaid = state !== "unpaid" && state !== "payment-unknown";
            cancelledBooking = ["booked", "queued", "active"].includes(state) ? "created" : "none";
            cancelRecord = null;
            refundState = "processing";
          }
          if (button.dataset.orderState !== state) previewCancelSource = null;
          state = button.dataset.orderState;
          renderOrderState();
        });
      });
      document.querySelectorAll("[data-booking-preview]").forEach(button => {
        button.addEventListener("click", () => {
          document.querySelectorAll("[data-booking-preview]").forEach(option => option.setAttribute("aria-pressed", String(option === button)));
          window.StoreTimePicker?.setDemoState(button.dataset.bookingPreview);
          document.querySelector("#booking-preview-feedback").textContent = `当前预约演示：${button.textContent}。仅影响预约选择与提交结果，不调用真实接口。`;
        });
      });
      document.querySelectorAll("[data-expiry-preview]").forEach(button => {
        button.addEventListener("click", () => {
          const feedback = document.querySelector("#expiry-preview-feedback");
          if (state !== "booked") {
            feedback.textContent = "请先切换为待到店状态，再模拟预约当天 23:59 检查；已签到或服务中的订单不执行此演示。";
            return;
          }
          const hasRecordUpdate = button.dataset.expiryPreview === "updated";
          if (hasRecordUpdate) {
            feedback.textContent = "本地演示：该次预约当天已有记录更新，不命中“无记录更新自动取消”规则，预约保持有效。";
            return;
          }
          state = "booking-expired";
          renderOrderState();
          feedback.textContent = "本地演示：预约当晚 23:59，无任何记录更新；已取消本次预约，服务订单回退待预约。未执行真实后台任务。";
        });
      });
      renderOrderState();
      if (state !== "cancelled" && bookingResult && params.get("selectBooking") !== "1") showBookingResult(bookingResult);
      if (state !== "cancelled" && params.get("selectBooking") === "1") {
        const current = new URL(location.href);
        current.searchParams.delete("selectBooking");
        history.replaceState(null, "", current);
        const context = new URLSearchParams(params);
        context.delete("selectBooking");
        openOrderBooking(context, primaryAction);
      }
      else if (params.get("notice") === "reschedule-unavailable") {
        document.querySelector("#booking-unavailable-dialog").showModal();
      }
    }
  }
  if (["07-appointment-detail-cancel.html", "09-appointment-detail-cancel.html"].includes(file) && booking === "cancelled") {
    setText(".page-intro .page-tag", "预约已取消");
    const action = root.querySelector(".page-foot a");
    action.href = "10-service-order-detail.html?selectBooking=1";
    action.textContent = "重新预约";
  }
  if (params.get("context") === "benefit" && ["06-appointment-result.html", "08-appointment-result.html"].includes(file)) {
    setText("#result-payment-pill, #transaction-status", "权益兑换");
    setText(".service-name", params.get("name") || "权益服务");
    setText(".service-hint", "无需再次支付");
  }
  if (file === "01-service-entry.html" && params.has("order")) {
    const card = document.createElement("section");
    card.className = "page-section";
    const heading = document.createElement("h2");
    heading.className = "page-section-title";
    heading.textContent = "继续这笔服务";
    const link = document.createElement("a");
    link.className = "page-button secondary";
    link.style.display = "block";
    link.href = withContext("10-service-order-detail.html").href;
    link.textContent = params.get("name") || "查看服务单";
    card.append(heading, link);
    root.querySelector(".app")?.prepend(card);
  }
})();
