(() => {
  const elementName = "vitamin-status-bar";
  const scriptUrl = document.currentScript.src;
  const darkIcons = new URL("icons/status-bar-dark-icons.svg", scriptUrl).href;
  const lightIcons = new URL("icons/status-bar-light-icons.svg", scriptUrl).href;

  if (customElements.get(elementName)) return;

  class VitaminStatusBar extends HTMLElement {
    static get observedAttributes() {
      return ["prospect", "transparent", "time"];
    }

    connectedCallback() {
      if (this._content) return;
      this.classList.add("vitamin-status-bar");
      const time = document.createElement("span");
      time.className = "vitamin-status-bar__time";
      time.setAttribute("aria-hidden", "true");
      const icons = document.createElement("img");
      icons.className = "vitamin-status-bar__icons";
      icons.alt = "";
      icons.setAttribute("aria-hidden", "true");
      this.replaceChildren(time, icons);
      this._content = { time, icons };
      this._update();
    }

    attributeChangedCallback() {
      this._update();
    }

    _update() {
      if (!this._content) return;
      const prospect = (this.getAttribute("prospect") ?? "black").toLowerCase();
      const isLight = prospect === "white";
      this.classList.toggle("vitamin-status-bar--light", isLight);
      this.classList.toggle("vitamin-status-bar--dark", !isLight);
      this.dataset.transparent = String(this.hasAttribute("transparent"));
      this._content.time.textContent = this.getAttribute("time") ?? "9:41";
      this._content.icons.src = isLight ? lightIcons : darkIcons;
      this.setAttribute("role", "img");
      this.setAttribute("aria-label", `移动端状态栏示意，${this._content.time.textContent}，${isLight ? "浅色" : "深色"}图标`);
    }
  }

  customElements.define(elementName, VitaminStatusBar);
})();
