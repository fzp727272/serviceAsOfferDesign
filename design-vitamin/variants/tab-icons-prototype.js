// Throwaway comparison of three paired tab glyphs on the existing routes.
(() => {
  const variants = [
    {
      key: "a",
      label: "A · 认证服务",
      service: '<path class="tab-icon-mass" d="M12 2.8c2.8 1.6 5.5 2.3 7.5 2.7v5.8c0 4.5-2.9 7.7-7.5 9.9-4.6-2.2-7.5-5.4-7.5-9.9V5.5c2-.4 4.7-1.1 7.5-2.7Z"/><path class="tab-icon-cut" d="m8.8 11.8 2.2 2.2 4.4-4.5"/>',
      orders: '<path class="tab-icon-mass" d="M9 5H6.5a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2H15"/><path class="tab-icon-cut" d="M9 11h6m-6 4h4"/><rect x="9" y="3" width="6" height="4" rx="1.2" fill="var(--vitamin-background-main)"/>',
    },
    {
      key: "b",
      label: "B · 养护工具",
      service: '<path class="tab-icon-mass" d="M20.6 7.6a5.6 5.6 0 0 1-7.2 5.4l-6.8 7a2.3 2.3 0 0 1-3.3-3.2l6.9-7a5.6 5.6 0 0 1 6.4-7L13.5 6l.9 2.7 2.7.8 3.2-3.2c.2.4.3.8.3 1.3Z"/><path class="tab-icon-cut" d="m5.3 18.1.5-.5"/>',
      orders: '<path class="tab-icon-mass" d="M6 3.5h12a1 1 0 0 1 1 1V21l-3.5-2-3.5 2-3.5-2L5 21V4.5a1 1 0 0 1 1-1Z"/><path class="tab-icon-cut" d="M8.8 8h6.4m-6.4 4h6.4m-6.4 4H11"/>',
    },
    {
      key: "c",
      label: "C · 服务门店",
      service: '<path class="tab-icon-wash" d="M5 11v8a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-8"/><path class="tab-icon-mass" d="M6 4h12l2.5 5v1a2 2 0 0 1-2 2 2.2 2.2 0 0 1-2.2-1.5A2.3 2.3 0 0 1 14 12a2.1 2.1 0 0 1-2-1.4A2.1 2.1 0 0 1 10 12a2.3 2.3 0 0 1-2.3-1.5A2.2 2.2 0 0 1 5.5 12a2 2 0 0 1-2-2V9Z"/><path d="M10 20v-4a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v4"/>',
      orders: '<rect class="tab-icon-wash" x="4" y="4.5" width="16" height="15" rx="3"/><path d="m7.4 9.3 1 1 1.8-2m2.3 1.4h4m-9.1 5 1 1 1.8-2m2.3 1.3h4"/>',
    },
    { key: "original", label: "原版 · 当前图标" },
  ];
  const param = new URL(location.href).searchParams.get("variant");
  let index = variants.findIndex(({ key }) => key === param);
  if (index < 0) return;

  const nav = document.querySelector(".tabbar");
  const [service, orders] = nav.querySelectorAll(".tab > svg");
  const original = [service.innerHTML, orders.innerHTML];
  const switcher = document.createElement("div");
  switcher.className = "tab-icon-switcher";
  switcher.setAttribute("role", "group");
  switcher.setAttribute("aria-label", "底部导航图标提案");
  switcher.innerHTML = `
    <button type="button" data-step="-1" aria-label="上一套图标">‹</button>
    <div><small>底部导航 · 图标提案</small><span aria-live="polite"></span></div>
    <button type="button" data-step="1" aria-label="下一套图标">›</button>`;
  nav.after(switcher);

  const alternate = nav.querySelector(".tab:not([aria-current])");
  const label = switcher.querySelector("[aria-live]");
  function render() {
    const variant = variants[index];
    nav.toggleAttribute("data-icon-preview", variant.key !== "original");
    service.innerHTML = variant.service ?? original[0];
    orders.innerHTML = variant.orders ?? original[1];
    label.textContent = variant.label;
    const destination = new URL(alternate.href);
    destination.searchParams.set("variant", variant.key);
    alternate.href = destination.href;
  }

  function cycle(step) {
    index = (index + step + variants.length) % variants.length;
    const url = new URL(location.href);
    url.searchParams.set("variant", variants[index].key);
    history.replaceState(history.state, "", url);
    render();
  }

  switcher.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-step]");
    if (button) cycle(Number(button.dataset.step));
  });
  switcher.addEventListener("keydown", (event) => {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    cycle(event.key === "ArrowLeft" ? -1 : 1);
  });
  render();
})();
