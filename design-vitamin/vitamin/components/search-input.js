(() => {
  const elementName = "vitamin-search-bar";
  if (customElements.get(elementName)) return;

  class VitaminSearchInput extends HTMLElement {
    static get observedAttributes() {
      return ["placeholder", "aria-label", "value", "disabled", "mode", "round", "icon-perfix", "height", "embedded"];
    }

    connectedCallback() {
      if (this._content) return;
      const root = document.createElement("div");
      root.className = "vitamin-search-input";
      root.setAttribute("role", "search");
      const icon = document.createElement("span");
      icon.className = "vitamin-search-input__icon";
      icon.setAttribute("aria-hidden", "true");
      const input = document.createElement("input");
      input.className = "vitamin-search-input__text";
      input.type = "search";
      root.append(icon, input);
      this.replaceChildren(root);
      this._content = { root, input };
      this._update();
    }

    attributeChangedCallback(name) {
      this._update(name);
    }

    _update(changedAttribute) {
      if (!this._content) return;
      const { input } = this._content;
      const mode = this.getAttribute("mode") || "Light";
      if (!["Light", "Dark"].includes(mode)) throw new TypeError("Invalid search bar mode");
      this._content.root.dataset.mode = mode;
      this._content.root.style.height = this.getAttribute("height") || "";
      input.placeholder = this.getAttribute("placeholder") ?? "将会获取焦点";
      input.setAttribute("aria-label", this.getAttribute("aria-label") ?? "搜索");
      input.disabled = this.hasAttribute("disabled");
      input.autofocus = !this.hasAttribute("embedded");
      if (this.hasAttribute("embedded")) this._content.root.removeAttribute("role");
      else this._content.root.setAttribute("role", "search");
      if ((!changedAttribute || changedAttribute === "value") && this.hasAttribute("value")) input.value = this.getAttribute("value");
      else if (changedAttribute === "value") input.value = "";
    }

    get mode() { return this.getAttribute("mode") || "Light"; }
    set mode(value) { this.setAttribute("mode", value); }
    get round() { return this.hasAttribute("round"); }
    set round(value) { this.toggleAttribute("round", Boolean(value)); }
    get iconPerfix() { return this.getAttribute("icon-perfix") || ""; }
    set iconPerfix(value) { this.setAttribute("icon-perfix", value); }
    get height() { return this.getAttribute("height") || ""; }
    set height(value) { this.setAttribute("height", value); }
    get value() { return this._content ? this._content.input.value : this.getAttribute("value") ?? ""; }
    set value(value) { this.setAttribute("value", value); }
    get disabled() { return this.hasAttribute("disabled"); }
    set disabled(value) { this.toggleAttribute("disabled", Boolean(value)); }
  }

  customElements.define(elementName, VitaminSearchInput);
})();
