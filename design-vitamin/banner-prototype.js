// Three temporary banner layouts on the existing homepage, selected by ?variant=A|B|C.
(() => {
  const url = new URL(location.href);
  const variants = [
    { key: "A", name: "运动线稿", title: "", subtitle: "" },
    { key: "B", name: "订单优先", title: "装备养护", subtitle: "官方服务 · 专业技师 · 透明收费" },
    { key: "C", name: "轻量目录", title: "装备养护", subtitle: "" },
  ];
  let index = variants.findIndex(item => item.key === url.searchParams.get("variant"));
  if (index < 0) return;

  const css = document.createElement("link");
  css.rel = "stylesheet";
  css.href = "banner-prototype.css";
  document.head.append(css);
  const hero = document.querySelector(".hero");
  const title = hero.querySelector("h1");
  const artwork = title.querySelector(".hero-cut");
  artwork.src = "assets/banner.png";
  const trust = document.querySelector(".trust-strip");
  const process = document.querySelector(".process");
  const subtitle = document.createElement("p");
  const guide = document.createElement("vitamin-link");
  guide.setAttribute("href", "#process-heading");
  guide.setAttribute("text", "服务流程 ↓");
  guide.addEventListener("click", event => {
    event.preventDefault();
    location.hash = "process-heading";
  });
  hero.append(subtitle, guide);
  const bar = document.createElement("div");
  bar.className = "banner-switcher";
  bar.innerHTML = `<vitamin-button variant="fourth" size="m" aria-label="上一个方案" label="←"></vitamin-button><output></output><vitamin-button variant="fourth" size="m" aria-label="下一个方案" label="→"></vitamin-button>`;
  document.body.append(bar);
  const [prev, next] = bar.querySelectorAll("vitamin-button");
  function render() {
    const { key, name, title: heading, subtitle: line } = variants[index];
    document.body.dataset.banner = key;
    title.replaceChildren(key === "A" ? artwork : heading);
    subtitle.textContent = line;
    trust.hidden = key === "B";
    if (key === "A") {
      document.querySelector(".page-body").prepend(trust);
    } else {
      process.before(trust);
    }
    bar.querySelector("output").textContent = `${key} · ${name}`;
    document.querySelector(".app-scroll").scrollTop = 0;
  }
  function cycle(step) {
    index = (index + step + variants.length) % variants.length;
    const current = new URL(location.href);
    current.searchParams.set("variant", variants[index].key);
    current.hash = "";
    history.replaceState(null, "", current);
    render();
  }
  prev.onclick = () => cycle(-1);
  next.onclick = () => cycle(1);
  document.addEventListener("keydown", event => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.target.closest("input, textarea, select, [contenteditable]")) return;
    if (event.key === "ArrowLeft") cycle(-1);
    if (event.key === "ArrowRight") cycle(1);
  });
  render();
})();
