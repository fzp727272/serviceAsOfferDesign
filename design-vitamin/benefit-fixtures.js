const serviceBenefits = {
  inspection: { equipmentId: "rockrider", title: "新车安全检查", service: "安全检查", description: "检查主要部件、紧固件并润滑链条", price: 69.9, equipment: "Rockrider ST 530 山地自行车" },
  installation: { equipmentId: "riverside", title: "新车安装权益", service: "自行车新车安装", description: "到店安装并检查自行车", price: "以服务说明为准", equipment: "Riverside Touring 自行车" },
  "ski-wax": { equipmentId: "wedze", category: "ski", title: "雪板打蜡养护", service: "雪板打蜡", description: "雪季前的板底清洁与打蜡养护", price: "以服务说明为准", equipment: "WEDZE 单板滑雪板" },
  "six-month": { equipmentId: "rockrider", title: "6 个月免费安全检查", service: "6 个月免费安全检查", description: "购车关联检查服务，具体范围以正式说明为准", price: "待确认", equipment: "Rockrider ST 530 山地自行车" },
};

function benefitBookingUrl(id, { equipment, order = "SO-2601024", sourceOrder = "810263", entry = "service" } = {}) {
  if (!Object.hasOwn(serviceBenefits, id)) throw new RangeError(`Unknown prototype benefit: ${id}`);
  const benefit = serviceBenefits[id];
  const params = new URLSearchParams({
    context: "benefit", benefit: id, name: benefit.service, description: benefit.description,
    category: benefit.category || "bike", equipment: equipment || benefit.equipment, order, sourceOrder, entry, selectBooking: "1",
  });
  return `10-service-order-detail.html?${params}`;
}
