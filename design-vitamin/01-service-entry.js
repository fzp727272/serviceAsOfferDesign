(() => {
  const params = new URLSearchParams(location.search);
  const appScroll = document.querySelector(".app-scroll");
  const heroNav = document.querySelector(".hero-nav");
  const hero = document.querySelector(".hero");

  function syncHeroNav() {
    const fadeDistance = Math.max(1, (hero.offsetHeight - heroNav.offsetHeight) / 2);
    const opacity = Math.min(1, Math.max(0, appScroll.scrollTop / fadeDistance));
    heroNav.style.setProperty("--nav-background-opacity", opacity);
    const theme = opacity >= 0.5 ? "light" : "dark";
    if (heroNav.getAttribute("theme") !== theme) heroNav.setAttribute("theme", theme);
  }
  appScroll.addEventListener("scroll", syncHeroNav, { passive: true });
  heroNav.addEventListener("navbar-back", () => history.back());
  window.addEventListener("resize", syncHeroNav);
  syncHeroNav();

  document.querySelector("#service-groups").addEventListener("click", event => {
    const action = event.target.closest("vitamin-button.offer-arrow");
    if (action) location.assign(action.closest(".offer-card").querySelector(".offer-card-link").href);
  });

  document.querySelector("#home-design-notes-link").addEventListener("click", event => {
    event.preventDefault();
    document.querySelector("#home-design-notes").open = true;
    location.hash = "home-design-notes";
  });
  const legacyScenario = params.get("scenario");
  let presence = params.get("orderPresence") ?? (["all", "orders"].includes(legacyScenario) ? "has" : "none");
  const store = storeCities.find(city => city.key === "shanghai").stores.find(item => item.id === "sh-xuhui");
  const navigation = new URL("https://apis.map.qq.com/uri/v1/search");
  navigation.search = new URLSearchParams({ keyword: `${store.name} ${store.address}`, region: "上海", referer: "service-as-offer" });
  const states = {
    pending: { order: "SO-2601025", name: "自行车全面保养", status: "待预约", label: "去预约", path: "10-service-order-detail.html", params: { booking: "none", selectBooking: "1" } },
    booked: { order: "SO-2601024", name: "自行车基础保养", status: "待到店", label: "导航门店", path: "07-appointment-detail-cancel.html", params: { booking: "created", date: "2026-10-24", time: "14:00", store: store.name, storeId: store.id } },
    queued: { order: "SO-2601023", name: "自行车安全检查", status: "排队中", label: "查看订单", path: "10-service-order-detail.html", params: { booking: "created", checkin: "done", demoState: "queued", store: store.name, storeId: store.id } },
  };
  function orderRow(key) {
    const state = states[key];
    const url = new URL(state.path, document.baseURI);
    url.search = new URLSearchParams({ name: state.name, equipment: "Rockrider ST 530", order: state.order, category: "bike", ...state.params });
    const row = document.querySelector("#order-template").content.firstElementChild.cloneNode(true);
    row.dataset.state = key;
    row.querySelector(".order-status").textContent = state.status;
    const title = row.querySelector(".order-title");
    const detail = row.querySelector(".order-detail");
    if (key === "booked") {
      const link = document.createElement("vitamin-link");
      link.setAttribute("href", url.href);
      link.setAttribute("text", state.name);
      link.setAttribute("label", `${state.name}，查看预约`);
      link.setAttribute("suffix-icon", "chevron-right");
      title.append(link);
      detail.querySelector("strong").textContent = state.params.time;
      detail.querySelector("span").textContent = "10月24日 周六";
    } else {
      title.textContent = state.name;
      if (key === "queued") {
        detail.querySelector("strong").textContent = "A-023";
        detail.querySelector("span").textContent = "预计等候 20 分钟";
      } else {
        detail.remove();
      }
    }
    if (state.params.store) row.querySelector(".order-store").textContent = state.params.store.replace(/^迪卡侬/, "");
    const action = row.querySelector('vitamin-link[custom-class="order-cta"]');
    action.setAttribute("href", key === "booked" ? navigation.href : url.href);
    action.setAttribute("text", state.label);
    return row;
  }
  let stateKey = Object.hasOwn(states, params.get("orderState")) ? params.get("orderState") : "booked";
  function renderOrder() {
    document.querySelectorAll("[data-order-presence]").forEach(button => {
      button.setAttribute("aria-pressed", String(button.dataset.orderPresence === presence));
    });
    document.querySelectorAll("[data-order-state]").forEach(button => {
      button.setAttribute("aria-pressed", String(presence === "has" && button.dataset.orderState === stateKey));
    });
    document.querySelector("#current-order").hidden = presence === "none";
    if (presence === "none") return;
    const keys = presence === "multiple" ? ["queued", "booked", "pending"] : [stateKey];
    document.querySelector("#order-list").replaceChildren(...keys.map(orderRow));
  }
  document.querySelectorAll(".scenario-options button").forEach(button => {
    button.addEventListener("click", () => {
      presence = button.dataset.orderPresence ?? "has";
      stateKey = button.dataset.orderState ?? stateKey;
      const url = new URL(location.href);
      url.searchParams.delete("scenario");
      url.searchParams.set("orderPresence", presence);
      url.searchParams.set("orderState", stateKey);
      history.replaceState(null, "", url);
      renderOrder();
      appScroll.scrollTop = 0;
    });
  });
  renderOrder();
})();
