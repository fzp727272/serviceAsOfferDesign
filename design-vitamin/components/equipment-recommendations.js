function recommendedServiceIds(category) {
  return {
    bike: ["bike-inspection", "bike-maintenance"],
    other: ["bike-inspection", "bike-maintenance"],
    racket: ["badminton-stringing"],
    ski: ["ski-waxing", "ski-maintenance"],
  }[category] || [];
}

function renderRecommendedServices(list, category) {
  const ids = recommendedServiceIds(category);
  list.replaceChildren(...serviceCatalog.filter(service => ids.includes(service.id)).map(service => {
    const amount = Math.min(...service.options.map(option => option.price));
    const formatted = formatServicePrice(amount);
    const button = document.createElement("button");
    button.type = "button";
    button.className = "recommendation-item";
    button.dataset.service = service.id;
    button.setAttribute("aria-label", `${service.title}，参考价 ${formatted} 元起`);
    const title = document.createElement("span");
    title.textContent = service.title;
    const price = document.createElement("span");
    price.className = "recommendation-price";
    const value = document.createElement("vitamin-price");
    value.setAttribute("size", "medium");
    value.setAttribute("color", "primary");
    value.setAttribute("fixed", String(formatted.split(".")[1]?.length ?? 0));
    value.setAttribute("price", String(amount));
    const suffix = document.createElement("span");
    suffix.textContent = "起";
    price.append(value, suffix);
    button.append(title, price);
    return button;
  }));
}
