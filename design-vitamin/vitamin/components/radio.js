(() => {
  const elementName = "vitamin-radio";

  if (customElements.get(elementName)) return;

  class VitaminRadio extends HTMLElement {
    static get observedAttributes() {
      return ["name", "value", "checked", "disabled", "label", "layout", "theme", "size", "type"];
    }

    connectedCallback() {
      if (this._content) return;

      const label = document.createElement("label");
      label.className = "vitamin-radio";
      const input = document.createElement("input");
      input.type = "radio";
      const text = document.createElement("span");
      const content = Array.from(this.childNodes);
      if (content.length) text.append(...content);
      label.append(input, text);
      this.replaceChildren(label);
      this._content = { input, text };
      const emitChange = () => {
        this.dispatchEvent(new CustomEvent("change", {
          bubbles: true,
          detail: { value: input.value, isChecked: input.checked },
        }));
        this.dispatchEvent(new CustomEvent("vitamin-radio-change", {
          bubbles: true,
          detail: { checked: input.checked, value: input.value },
        }));
        this._lastChecked = input.checked;
      };
      label.addEventListener("pointerdown", () => { this._beforeActivation = input.checked; });
      input.addEventListener("keydown", (event) => {
        if (event.key === " " || event.key === "Spacebar") this._beforeActivation = input.checked;
      });
      input.addEventListener("click", () => {
        const wasChecked = this._beforeActivation ?? this._lastChecked;
        this._beforeActivation = undefined;
        if (wasChecked && (!input.name || this.closest('vitamin-checkbox-group'))) {
          input.checked = false;
          emitChange();
        }
      });
      input.addEventListener("change", (event) => {
        event.stopPropagation();
        emitChange();
      });
      this._update();
      this._lastChecked = input.checked;
      this.closest('vitamin-checkbox-group')?.syncMembers?.();
    }

    attributeChangedCallback(name) {
      this._update(name);
      if (this.isConnected && this._content) this.closest('vitamin-checkbox-group')?.updateLimit();
    }

    _setCheckedFromGroup(value) {
      this._content.input.checked = value;
      this._lastChecked = value;
    }

    _update(changedAttribute) {
      if (!this._content) return;
      const { input, text } = this._content;
      const layout = this.getAttribute("layout") || "horizontal";
      const theme = this.getAttribute("theme") || "default";
      const size = this.getAttribute("size") || "l";
      const type = this.getAttribute("type") || "radio";
      if (!["horizontal", "vertical"].includes(layout) || !["default", "surface", "line", "displayBlue", "displayGray"].includes(theme) ||
          !["l", "m", "s"].includes(size) || type !== "radio") throw new TypeError("Invalid radio layout, theme, size or type");
      input.parentElement.dataset.layout = layout;
      input.parentElement.dataset.theme = theme;
      input.parentElement.dataset.size = size;
      input.name = this.getAttribute("name") ?? "";
      input.value = this.getAttribute("value") ?? "";
      if (!changedAttribute || changedAttribute === "checked") input.checked = this.hasAttribute("checked");
      if (!changedAttribute || changedAttribute === "checked") this._lastChecked = input.checked;
      input.disabled = this.hasAttribute("disabled");
      if (!text.childNodes.length || this.hasAttribute("label")) {
        text.textContent = this.getAttribute("label") ?? "Label";
      }
    }
  }

  for (const [property, fallback] of Object.entries({
    size: 'l', value: '', name: '', layout: 'horizontal', theme: 'default', type: 'radio', label: '',
  })) {
    Object.defineProperty(VitaminRadio.prototype, property, {
      get() { return this.getAttribute(property) ?? fallback; },
      set(value) { this.setAttribute(property, value); },
    });
  }
  Object.defineProperty(VitaminRadio.prototype, 'checked', {
    get() { return this._content?.input.checked ?? this.hasAttribute('checked'); },
    set(value) {
      this.toggleAttribute('checked', Boolean(value));
      if (this._content) this._setCheckedFromGroup(Boolean(value));
    },
  });
  Object.defineProperty(VitaminRadio.prototype, 'disabled', {
    get() { return this.hasAttribute('disabled'); },
    set(value) { this.toggleAttribute('disabled', Boolean(value)); },
  });
  customElements.define(elementName, VitaminRadio);
})();
