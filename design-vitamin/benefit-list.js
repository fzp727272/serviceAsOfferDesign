function equipmentBenefits(id) {
  return Object.entries(serviceBenefits).filter(([, benefit]) => benefit.equipmentId === id);
}

function renderBenefitRows(list, entries, { preview = false, includeExpiry = false, showTag = true } = {}) {
  list.replaceChildren(...entries.map(([id, benefit]) => {
    const row = document.createElement("article");
    row.className = "benefit-card";
    const action = document.createElement("vitamin-link");
    action.setAttribute("text", "去预约");
    action.setAttribute("label", `预约${benefit.equipment}的${benefit.title}`);
    action.setAttribute("custom-class", "benefits-link");
    action.setAttribute("href", benefitBookingUrl(id));
    if (preview) {
      const copy = document.createElement("div");
      copy.className = "benefit-copy";
      if (showTag) {
        const tag = document.createElement("vitamin-tag");
        tag.setAttribute("type", "displayBlue");
        tag.setAttribute("size", "s");
        tag.setAttribute("text", "装备权益");
        copy.append(tag);
      }
      const title = document.createElement("strong");
      title.textContent = benefit.title;
      if (includeExpiry) {
        const details = document.createElement("div");
        details.className = "benefit-details";
        const expiry = document.createElement("small");
        expiry.textContent = "有效期至 2026.12.30";
        details.append(title, expiry);
        copy.append(details);
      } else copy.append(title);
      row.append(copy, action);
      return row;
    }
    const copy = document.createElement("div");
    copy.className = "benefit-copy";
    const title = document.createElement("strong");
    title.textContent = benefit.title;
    const expiry = document.createElement("small");
    expiry.textContent = "有效期至 2026.12.30";
    copy.append(title, expiry);
    row.append(copy, action);
    return row;
  }));
}
