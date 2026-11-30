(() => {
  class VitaminSwitch extends HTMLElement {
    static get observedAttributes() {
      return ["size", "checked", "value", "disabled", "aria-label"];
    }

    connectedCallback() {
      this.style.display = "contents";
      let label = this.querySelector(".vitamin-switch");
      if (!label) {
        label = document.createElement("label");
        label.className = "vitamin-switch";
        const input = document.createElement("input");
        input.className = "vitamin-switch__control";
        input.type = "checkbox";
        input.setAttribute("role", "switch");
        label.append(input);
        this.append(label);
      }
      const input = this.querySelector(".vitamin-switch__control");
      if (input && !this._onChange) {
        this._initialLabel = input.getAttribute("aria-label");
        this._onChange = (event) => {
          event.stopPropagation();
          this.value = input.checked;
          this.dispatchEvent(new CustomEvent("change", {
            bubbles: true,
            detail: { value: this.value }
          }));
        };
        input.addEventListener("change", this._onChange);
      }
      this.update();
    }

    get value() { return this.hasAttribute("value"); }
    set value(value) {
      if (typeof value !== "boolean") throw new TypeError("Switch value must be a boolean");
      this.toggleAttribute("value", value);
      this.toggleAttribute("checked", value);
    }

    get checked() { return this.value; }
    set checked(value) { this.value = value; }
    get disabled() { return this.hasAttribute("disabled"); }
    set disabled(value) { this.toggleAttribute("disabled", Boolean(value)); }
    get size() { return this.getAttribute("size") || "normal"; }
    set size(value) { this.setAttribute("size", value); }

    attributeChangedCallback(name, oldValue, newValue) {
      if (oldValue === newValue) return;
      if ((name === "checked" || name === "value") && !this._syncing) {
        this._syncing = true;
        this.toggleAttribute(name === "checked" ? "value" : "checked", newValue !== null);
        this._syncing = false;
      }
      if (this.isConnected) this.update();
    }

    update() {
      const label = this.querySelector(".vitamin-switch");
      const input = this.querySelector(".vitamin-switch__control");
      if (!label || !input) return;
      const sizes = { large: "32", normal: "28", small: "24", "32": "32", "28": "28", "24": "24" };
      const size = sizes[this.size];
      if (!size) throw new RangeError(`Invalid switch size: ${this.size}`);
      label.classList.remove("vitamin-switch--size-24", "vitamin-switch--size-28", "vitamin-switch--size-32");
      label.classList.add(`vitamin-switch--size-${size}`);
      input.checked = this.value;
      input.disabled = this.hasAttribute("disabled");
      const name = this.getAttribute("aria-label") ?? this._initialLabel;
      if (name != null) input.setAttribute("aria-label", name);
      else input.removeAttribute("aria-label");
    }
  }

  if (!customElements.get("vitamin-switch")) customElements.define("vitamin-switch", VitaminSwitch);
})();
