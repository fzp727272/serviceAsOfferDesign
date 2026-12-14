    const filters = [
      { id: "all", label: "全部" },
      { id: "bike", label: "自行车" },
      { id: "racket", label: "球拍" },
      { id: "ski", label: "雪板" },
      { id: "other", label: "大器械" }
    ];
    const escapeHtml = value => String(value).replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char]));
    const tabs = document.getElementById("equipment-tabs");
    const tabsControl = document.getElementById("equipment-tabs-control");
    const list = document.getElementById("equipment-list");
    const scrollArea = document.getElementById("scroll-area");
    const live = document.getElementById("live");
    const params = new URLSearchParams(location.search);
    const navigation = document.querySelector("prototype-nav");
    const availableItems = params.get("equipmentState") === "none" ? [] : equipmentItems;
    let selectedId = availableItems.find(item => item.id === params.get("selectedEquipment"))?.id || availableItems[0]?.id;
    let toastTimer;

    function render() {
      const grouped = filters.slice(1).map(filter => ({
        ...filter,
        items: availableItems.filter(item => item.category === filter.id)
      }));
      tabs.innerHTML = filters.map(filter => {
        const target = filter.id === "all" ? "equipment-list" : `equipment-group-${filter.id}`;
        return `<button type="button" id="equipment-tab-${filter.id}" role="tab" aria-controls="${target}" data-equipment-category="${filter.id}">${filter.label}</button>`;
      }).join("");
      list.innerHTML = !availableItems.length ? '<div class="equipment-selection-empty"><strong>还没有关联装备</strong><p>添加装备后，可以查看适合的服务与权益</p></div>' : grouped.map(group => `<section class="equipment-group" id="equipment-group-${group.id}" data-equipment-group="${group.id}" aria-labelledby="equipment-group-title-${group.id}">
        <div class="equipment-group-heading"><h2 id="equipment-group-title-${group.id}">${group.label}</h2><span>${group.items.length} 件</span></div>
        <div class="equipment-group-items">
        ${group.items.map(item => `<article class="equipment-card equipment-card-selectable">
          <label class="equipment-select"><input type="radio" name="selected-equipment" value="${escapeHtml(item.id)}" aria-label="选择${escapeHtml(item.name)}" ${item.id === selectedId ? "checked" : ""}><span class="equipment-select-indicator" aria-hidden="true"></span>
          <div class="equipment-card-main">
            <img src="assets/figma/${item.image}" alt="" width="58" height="58">
            <div class="equipment-card-copy">
              <h3>${escapeHtml(item.name)}</h3>
              <p>${escapeHtml(item.detail)} · ${item.synced ? "已同步" : "手动添加"}</p>
            </div>
          </div>
          </label>
          <div class="equipment-rights" id="equipment-rights-${item.id}"></div>
          <section class="equipment-recommendations" aria-label="${escapeHtml(item.name)}的推荐服务">
            <div class="equipment-rights-heading">推荐服务</div>
            <div class="equipment-recommendation-list" id="equipment-recommendations-${item.id}"></div>
          </section>
        </article>`).join("")}
        </div>
      </section>`).join("");
      availableItems.forEach(item => {
        const entries = equipmentBenefits(item.id);
        const container = document.getElementById(`equipment-rights-${item.id}`);
        if (entries.length) {
          renderBenefitRows(container, entries, { preview: true, includeExpiry: true, showTag: false });
          const heading = document.createElement("div");
          heading.className = "equipment-rights-heading";
          heading.textContent = "装备权益";
          container.prepend(heading);
        } else container.hidden = true;
        renderRecommendedServices(document.getElementById(`equipment-recommendations-${item.id}`), item.category);
      });
    }
    document.getElementById("equipment-total").textContent = `共 ${availableItems.length} 件装备`;
    document.getElementById("equipment-selection-footer").hidden = false;
    updateSelectionSummary();
    if (!availableItems.length) tabsControl.hidden = true;
    list.addEventListener("change", event => {
      if (event.target.name === "selected-equipment") {
        selectedId = event.target.value;
        updateSelectionSummary();
      }
    });
    list.addEventListener("click", event => {
      const card = event.target.closest(".equipment-card-selectable");
      if (!card || event.target.closest(".equipment-select, vitamin-link, a, button")) return;
      card.querySelector('input[name="selected-equipment"]').click();
    });
    list.addEventListener("click", event => {
      const button = event.target.closest(".equipment-recommendation-list [data-service]");
      if (!button) return;
      const service = serviceCatalog.find(item => item.id === button.dataset.service);
      if (!service) throw new Error(`未知推荐服务：${button.dataset.service}`);
      const equipmentId = button.closest(".equipment-card").querySelector('input[name="selected-equipment"]').value;
      const equipment = availableItems.find(item => item.id === equipmentId);
      const destination = new URL("02-service-detail.html", location.href);
      destination.search = new URLSearchParams({
        entry: "service", category: service.category, name: service.title, group: service.id,
        description: service.detail, price: Math.min(...service.options.map(option => option.price)),
        equipment: equipment.name
      });
      location.assign(destination);
    });
    document.getElementById("confirm-equipment").addEventListener("click", () => {
      if (!selectedId) return;
      const destination = returnDestination();
      destination.searchParams.set("selectedEquipment", selectedId);
      destination.searchParams.delete("equipmentState");
      location.assign(destination);
    });
    function updateSelectionSummary() {
      const selected = availableItems.find(item => item.id === selectedId);
      document.getElementById("selected-equipment-name").textContent = selected ? selected.name : "未选择";
      document.getElementById("confirm-equipment").toggleAttribute("disabled", !selected);
    }
    function returnDestination() {
      const fallback = new URL("01-service-entry.html", location.href);
      try {
        const candidate = new URL(params.get("return") || fallback.href, location.href);
        return candidate.origin === location.origin ? candidate : fallback;
      } catch {
        return fallback;
      }
    }
    navigation.setAttribute("back-href", returnDestination().href);
    function selectCategory(id) {
      const tab = tabs.querySelector(`#equipment-tab-${id}`);
      if (!tab) throw new Error(`未知装备分类：${id}`);
      tabsControl.setAttribute("selected-index", String(filters.findIndex(filter => filter.id === id)));
      const target = id === "all" ? document.getElementById("equipment-list") : document.getElementById(`equipment-group-${id}`);
      const stickyHeight = navigation.offsetHeight + tabs.offsetHeight;
      const top = scrollArea.scrollTop + target.getBoundingClientRect().top - scrollArea.getBoundingClientRect().top - stickyHeight;
      scrollArea.scrollTo({ top: Math.max(0, top), behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
      live.textContent = id === "all" ? "已定位到全部装备。" : `已定位到${filters.find(filter => filter.id === id).label}装备。`;
    }
    function showToast(message) {
      let toast = document.querySelector(".toast");
      if (!toast) {
        toast = document.createElement("div");
        toast.className = "toast";
        toast.setAttribute("role", "status");
        document.body.append(toast);
      }
      toast.textContent = message;
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => toast.remove(), 2400);
    }
    tabs.addEventListener("click", event => {
      const tab = event.target.closest("[data-equipment-category]");
      if (tab) selectCategory(tab.dataset.equipmentCategory);
    });
    document.addEventListener("click", event => {
      const action = event.target.closest("[data-action]");
      if (action?.dataset.action === "equipment-add") showToast("添加装备流程尚未连接。");
    });
    navigation.setAttribute("back-label", "返回上一页");
    navigation.setAttribute("back-mode", "history");
    render();
