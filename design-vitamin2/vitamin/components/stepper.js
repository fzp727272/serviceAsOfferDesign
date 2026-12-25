(() => {
  const scriptURL = document.currentScript.src;
  const asset = (name) => new URL(`icons/${name}`, scriptURL).href;

  class VitaminStepper extends HTMLElement {
    static get observedAttributes() {
      return ["value", "default-value", "min", "no-min", "max", "disabled", "no-can-input", "size", "aria-label"];
    }

    connectedCallback() {
      if (!this.querySelector(".vitamin-stepper")) this.renderDefault();
      const group = this.querySelector(".vitamin-stepper");
      this._decrease = group.querySelector(".vitamin-stepper__decrease");
      this._increase = group.querySelector(".vitamin-stepper__increase");
      this._field = group.querySelector(".vitamin-stepper__value");
      if (!this._decrease || !this._increase || !this._field) {
        throw new Error("Stepper requires decrease, value and increase elements");
      }
      if (!this._initialized) {
        this._initialized = true;
        this.querySelectorAll(':scope > [slot="value"]').forEach((node) => { node.hidden = true; });
        this._value = this.numberAttribute("value", this.numberAttribute("default-value", 1));
        this._onClick = (event) => {
          const button = event.target.closest("button");
          if (button === this._increase) this.step(1);
          if (button === this._decrease) this.step(-1);
        };
        this._onBlur = (event) => {
          if (event.target === this._field && this.canInput && !this._confirming) this.commitInput();
        };
        this._onKeyDown = (event) => {
          if (event.target === this._field && event.key === "Enter" && !event.isComposing) {
            event.preventDefault();
            this._confirming = true;
            try {
              this.commitInput();
              this._field.blur();
            } finally {
              this._confirming = false;
            }
          }
        };
        this.addEventListener("click", this._onClick);
        this.addEventListener("blur", this._onBlur, true);
        this.addEventListener("keydown", this._onKeyDown);
      }
      this.setValue(this._value, false);
    }

    renderDefault() {
      const group = document.createElement("div");
      group.className = "vitamin-stepper";
      group.setAttribute("role", "group");
      const button = (direction, label, icon) => {
        const element = document.createElement("button");
        element.className = `vitamin-stepper__${direction}`;
        element.type = "button";
        element.setAttribute("aria-label", label);
        const image = document.createElement("img");
        image.src = asset(icon);
        image.alt = "";
        element.append(image);
        return element;
      };
      const value = document.createElement("output");
      value.className = "vitamin-stepper__value";
      value.setAttribute("aria-label", "当前数量");
      group.append(button("decrease", "减少数量", "stepper-minus-16.svg"), value,
        button("increase", "增加数量", "stepper-plus-16.svg"));
      this.append(group);
    }

    attributeChangedCallback(name, oldValue, newValue) {
      if (!this.isConnected || !this._initialized || oldValue === newValue) return;
      if (name === "value" || name === "default-value") {
        this.setValue(this.numberAttribute(name, 1), false);
      } else {
        this.setValue(this._value, false);
      }
    }

    numberAttribute(name, fallback) {
      const raw = this.getAttribute(name);
      if (raw === null || raw === "") return fallback;
      const value = Number(raw);
      if (!Number.isFinite(value)) throw new TypeError(`Invalid stepper ${name}: ${raw}`);
      return value;
    }

    get value() { return this._value ?? this.numberAttribute("value", this.numberAttribute("default-value", 1)); }
    set value(value) {
      if (!Number.isFinite(value)) throw new TypeError("Stepper value must be a finite number");
      this.setAttribute("value", String(value));
      if (this.isConnected && this._initialized) this.setValue(value, false);
      else this._value = value;
    }
    get defaultValue() { return this.numberAttribute("default-value", 1); }
    set defaultValue(value) {
      if (!Number.isFinite(value)) throw new TypeError("Stepper defaultValue must be a finite number");
      this.setAttribute("default-value", String(value));
      if (this.isConnected && this._initialized) this.setValue(value, false);
    }
    get min() { return this.hasAttribute("no-min") ? null : this.numberAttribute("min", 1); }
    set min(value) {
      if (value === null) this.setAttribute("no-min", "");
      else {
        this.setAttribute("min", String(value));
        this.removeAttribute("no-min");
      }
    }
    get max() { return this.numberAttribute("max", null); }
    set max(value) { value === null ? this.removeAttribute("max") : this.setAttribute("max", String(value)); }
    get canInput() { return !this.hasAttribute("no-can-input"); }
    set canInput(value) {
      if (typeof value !== "boolean") throw new TypeError("Stepper canInput must be a boolean");
      this.toggleAttribute("no-can-input", !value);
    }
    get disabled() { return this.hasAttribute("disabled"); }
    set disabled(value) { this.toggleAttribute("disabled", Boolean(value)); }
    get name() { return this.getAttribute("name") || ""; }
    set name(value) { this.setAttribute("name", value); }
    get size() { return this.getAttribute("size") || "large"; }
    set size(value) { this.setAttribute("size", value); }

    setValue(value, notify) {
      const min = this.min;
      const max = this.max;
      if (min !== null && max !== null && min > max) throw new RangeError("Stepper min exceeds max");
      const next = Math.min(max ?? Infinity, Math.max(min ?? -Infinity, value));
      const changed = next !== this._value;
      this._value = next;
      this.update();
      if (notify && changed) this.dispatchEvent(new CustomEvent("change", {
        bubbles: true, detail: { value: next, name: this.getAttribute("name") || "" }
      }));
    }

    step(delta) {
      if (this.hasAttribute("disabled")) return;
      const limit = delta > 0 ? this.max : this.min;
      if (limit !== null && (delta > 0 ? this.value >= limit : this.value <= limit)) {
        this.dispatchEvent(new CustomEvent("limit", {
          bubbles: true,
          detail: { name: this.getAttribute("name") || "", value: this.value, limit,
            type: delta > 0 ? "max" : "min", action: delta > 0 ? "add" : "subtract" }
        }));
        return;
      }
      this.setValue(this.value + delta, true);
    }

    commitInput() {
      if (this.hasAttribute("disabled")) return;
      const raw = this._field.value.trim();
      if (!raw || !Number.isFinite(Number(raw))) {
        this._field.value = String(this.value);
        this._field.setCustomValidity("请输入有效数字");
        this._field.reportValidity();
        return;
      }
      this._field.setCustomValidity("");
      this.setValue(Number(raw), true);
    }

    update() {
      const size = this.getAttribute("size") || "large";
      if (!["large", "medium", "middle", "small"].includes(size)) throw new RangeError(`Invalid stepper size: ${size}`);
      const group = this.querySelector(".vitamin-stepper");
      group.setAttribute("aria-label", this.getAttribute("aria-label") || "数量步进器");
      const increaseIcon = this._increase.querySelector("img");
      if (increaseIcon && increaseIcon.getAttribute("src")?.includes("stepper-plus-disabled-16.svg")) {
        increaseIcon.src = asset("stepper-plus-16.svg");
      }
      if (this._increase.querySelector("vitamin-icon") && !customElements.get("vitamin-icon")) {
        console.warn("vitamin-stepper: add icon requires icon.js and icon.css");
      }
      const input = this.canInput;
      if ((this._field instanceof HTMLInputElement) !== input) {
        const field = document.createElement(input ? "input" : "output");
        field.className = "vitamin-stepper__value";
        field.setAttribute("aria-label", "当前数量");
        if (input) {
          field.type = "number";
          field.step = "any";
          field.addEventListener("change", (event) => event.stopPropagation());
        }
        this._field.replaceWith(field);
        this._field = field;
      }
      if (input) {
        this._field.setCustomValidity("");
        this._field.value = String(this.value);
        this._field.disabled = this.hasAttribute("disabled");
        if (this.min !== null) this._field.min = String(this.min);
        else this._field.removeAttribute("min");
        if (this.max !== null) this._field.max = String(this.max);
        else this._field.removeAttribute("max");
      } else this._field.textContent = String(this.value);
      for (const [button, atLimit] of [
        [this._decrease, this.min !== null && this.value <= this.min],
        [this._increase, this.max !== null && this.value >= this.max]
      ]) {
        button.disabled = this.hasAttribute("disabled");
        button.setAttribute("aria-disabled", String(button.disabled || atLimit));
      }
    }
  }

  if (!customElements.get("vitamin-stepper")) customElements.define("vitamin-stepper", VitaminStepper);
})();
