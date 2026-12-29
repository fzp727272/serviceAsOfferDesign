const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const source = fs.readFileSync(path.join(__dirname, "../order-cancellation.js"), "utf8");
const storage = new Map();
const localStorage = {
  getItem(key) { return storage.get(key) ?? null; },
  setItem(key, value) { storage.set(key, value); },
};
const window = {};
vm.runInNewContext(source, { window, localStorage });
const cancellation = window.OrderCancellation;

for (const state of ["unpaid", "pending", "booked", "booking-cancelled", "booking-expired"]) {
  assert.equal(cancellation.canCancel(state), true, `${state}: customer can cancel`);
}
for (const state of ["queued", "active"]) {
  assert.equal(cancellation.canCancel(state), false, `${state}: customer cannot cancel after check-in`);
}
for (const state of ["completed", "cancelled", "payment-unknown", "booking-unknown"]) {
  assert.equal(cancellation.canCancel(state), false, `${state}: customer blocked`);
}
assert.throws(() => cancellation.save({ paid: true }), /订单编号/);
const record = { order: "test-order", paid: true, amount: 199, refundState: "processing" };
cancellation.save(record);
assert.deepEqual(JSON.parse(JSON.stringify(cancellation.get("test-order"))), record);
assert.deepEqual(JSON.parse(JSON.stringify(cancellation.refundEvents(record))), []);
assert.deepEqual(JSON.parse(JSON.stringify(cancellation.refundEvents({
  refundState: "processing", refundUpdatedAt: "2026-01-02 10:00",
}))), [{ state: "processing", time: "2026-01-02 10:00" }]);
const history = [{ state: "pending", time: "2026-01-01 10:00" }, { state: "processing", time: "2026-01-02 10:00" }];
cancellation.save({ ...record, refundState: "processing", refundEvents: history });
assert.deepEqual(JSON.parse(JSON.stringify(cancellation.refundEvents(cancellation.get("test-order")))), [
  { state: "initiated", time: "2026-01-01 10:00" }, { state: "processing", time: "2026-01-02 10:00" },
]);
const legacy = { order: "legacy", paid: true, refundState: "pending", refundUpdatedAt: "2026-01-01 10:00" };
storage.set("service-order-cancellations-v1", JSON.stringify({ legacy }));
assert.deepEqual(JSON.parse(JSON.stringify(cancellation.get("legacy"))), {
  ...legacy, refundState: "processing", refundEvents: [
    { state: "initiated", time: "2026-01-01 10:00" },
    { state: "processing", time: "2026-01-01 10:00" },
  ],
});
assert.equal(JSON.parse(storage.get("service-order-cancellations-v1")).legacy.refundState, "pending");
storage.set("service-order-cancellations-v1", JSON.stringify({ legacy: {
  ...legacy, refundUpdatedAt: "2026-01-03 10:00", refundEvents: [
    {state: "processing", time: "2026-01-02 10:00"},
    {state: "pending", time: "2026-01-03 10:00"},
  ],
} }));
assert.deepEqual(JSON.parse(JSON.stringify(cancellation.get("legacy").refundEvents)).at(-1), {
  state: "processing", time: "2026-01-03 10:00",
});
assert.equal(cancellation.normalizeRefundState("pending"), "processing");
assert.equal(cancellation.refundLabels.processing, "退款处理中");
assert.equal(cancellation.get("other-order"), null);
storage.set("service-order-cancellations-v1", "invalid");
assert.throws(() => cancellation.get("test-order"));
console.log("Order cancellation: eligibility and local record handling passed.");
