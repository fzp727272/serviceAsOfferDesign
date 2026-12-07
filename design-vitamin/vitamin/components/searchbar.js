(() => {
  const elementName = "vitamin-searchbar";
  const scriptUrl = document.currentScript.src;
  const scanIcon = new URL("icons/search-qr.svg", scriptUrl).href;

  if (customElements.get(elementName)) return;

  class VitaminSearchbar extends HTMLElement {
    static get observedAttributes() {
      return ["placeholder", "aria-label", "scan-label", "value", "disabled"];
    }

    connectedCallback() {
      if (this._content) return;
      if (!customElements.get("vitamin-search-bar")) throw new Error("vitamin-searchbar requires search-input.js to be loaded first");
      const form = document.createElement("form");
      form.className = "vitamin-searchbar-demo";
      form.setAttribute("role", "search");
      const field = document.createElement("vitamin-search-bar");
      field.className = "vitamin-searchbar-demo__field";
      field.setAttribute("mode", "Dark");
      field.setAttribute("embedded", "");
      const scan = document.createElement("button");
      scan.className = "vitamin-searchbar-demo__scan";
      scan.type = "button";
      const scanImage = document.createElement("img");
      scanImage.src = scanIcon;
      scanImage.alt = "";
      scanImage.setAttribute("aria-hidden", "true");
      scan.append(scanImage);
      form.append(field, scan);
      this.replaceChildren(form);
      this._content = { form, field, scan };
      form.addEventListener("submit", (event) => {
        event.preventDefault();
        if (this.disabled) return;
        this.dispatchEvent(new CustomEvent("vitamin-searchbar-submit", {
          bubbles: true,
          detail: { query: field.value },
        }));
      });
      scan.addEventListener("click", () => {
        this.dispatchEvent(new CustomEvent("vitamin-searchbar-scan", { bubbles: true }));
      });
      this._update();
    }

    get value() { return this._content?.field.value ?? this.getAttribute("value") ?? ""; }
    set value(text) { this.setAttribute("value", text); }
    get disabled() { return this.hasAttribute("disabled"); }
    set disabled(value) { this.toggleAttribute("disabled", Boolean(value)); }

    attributeChangedCallback(name) {
      this._update(name);
    }

    _update(name) {
      if (!this._content) return;
      const { form, field, scan } = this._content;
      if (!name || name === "value") field.value = this.getAttribute("value") ?? "";
      field.disabled = scan.disabled = this.disabled;
      field.setAttribute("placeholder", this.getAttribute("placeholder") ?? "搜索商品/运动/款号");
      field.setAttribute("aria-label", this.getAttribute("aria-label") ?? "搜索商品、运动或款号");
      scan.setAttribute("aria-label", this.getAttribute("scan-label") ?? "扫码");
      form.setAttribute("aria-label", this.getAttribute("aria-label") ?? "搜索商品、运动或款号");
    }
  }

  customElements.define(elementName, VitaminSearchbar);
})();
