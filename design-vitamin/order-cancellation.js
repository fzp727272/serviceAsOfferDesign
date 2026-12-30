(() => {
  const key = "service-order-cancellations-v1";
  const refundLabels = {
    processing: "退款处理中",
    succeeded: "退款成功",
    failed: "退款异常",
  };
  const userStates = ["unpaid", "pending", "booked", "booking-cancelled", "booking-expired"];
  function canCancel(state) {
    return userStates.includes(state);
  }

  function normalizeRefundState(state) {
    return state === "pending" ? "processing" : state;
  }

  function refundEvents(record) {
    if (Array.isArray(record?.refundEvents)) {
      return record.refundEvents.map(event => event.state === "pending" ? { ...event, state: "initiated" } : event);
    }
    return record?.refundState && record.refundUpdatedAt
      ? [{ state: record.refundState === "pending" ? "initiated" : record.refundState, time: record.refundUpdatedAt }]
      : [];
  }

  function normalizeRecord(record) {
    if (record.refundState !== "pending") return record;
    const events = refundEvents(record);
    const time = record.refundUpdatedAt || [...events].reverse().find(event => event.state === "initiated")?.time;
    if (time && !events.some(event => event.state === "processing" && event.time === time)) events.push({ state: "processing", time });
    return { ...record, refundState: "processing", refundEvents: events };
  }

  function readAll() {
    const raw = localStorage.getItem(key);
    if (!raw) return {};
    const value = JSON.parse(raw);
    if (!value || Array.isArray(value) || typeof value !== "object") throw new Error("取消记录格式无效");
    return value;
  }

  function get(order) {
    const record = order ? readAll()[order] : null;
    return record ? normalizeRecord(record) : null;
  }

  function save(record) {
    if (!record.order) throw new Error("缺少订单编号，无法保存演示记录");
    const records = readAll();
    records[record.order] = normalizeRecord(record);
    localStorage.setItem(key, JSON.stringify(records));
  }

  window.OrderCancellation = { canCancel, get, save, refundLabels, refundEvents, normalizeRefundState };
})();
