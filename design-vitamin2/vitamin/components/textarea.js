(() => {
  const scriptURL = document.currentScript.src;
  const asset = (name) => new URL(`icons/${name}`, scriptURL).href;
  const setFirstText = (element, value) => {
    if (!element) return;
    const textNode = Array.from(element.childNodes).find((node) => node.nodeType === Node.TEXT_NODE);
    if (textNode) textNode.textContent = value;
    else element.insertBefore(document.createTextNode(value), element.firstChild);
  };

  class VitaminTextarea extends HTMLElement {
    static get observedAttributes() {
      return ["status", "word-count", "label", "required", "disabled", "readonly", "placeholder", "value", "maxlength"];
    }

    connectedCallback() {
      if (!this.querySelector("textarea, .vitamin-textarea-row, .vitamin-textarea-independent, .vitamin-textarea-interactive")) {
        this.renderInteractive();
      }
      this.querySelectorAll("img[src]").forEach((image) => {
        image.src = asset(image.getAttribute("src").split("/").pop());
      });
      const textarea = this.querySelector("textarea");
      if (textarea && !this.defaults) {
        this.defaults = {
          placeholder: textarea.placeholder, maxlength: textarea.getAttribute("maxlength"),
          required: textarea.required, disabled: textarea.disabled, readonly: textarea.readOnly,
        };
      }
      if (textarea && !textarea.dataset.countBound) {
        textarea.addEventListener("input", () => this.updateCount(textarea));
        textarea.dataset.countBound = "true";
      }
      this.update(this._connectedOnce ? null : 'value');
      this._connectedOnce = true;
    }

    renderInteractive() {
      const root = document.createElement("div");
      root.className = "vitamin-textarea-interactive";
      if (this.getAttribute("type") === "Independent") {
        root.classList.add("vitamin-textarea-interactive--independent");
      }

      const label = document.createElement("label");
      label.className = "vitamin-textarea-interactive__label";
      label.textContent = this.getAttribute("label") || "评价";
      label.htmlFor = `vitamin-textarea-${Math.random().toString(36).slice(2)}`;

      const textarea = document.createElement("textarea");
      textarea.id = label.htmlFor;
      textarea.maxLength = 150;

      const counter = document.createElement("span");
      counter.className = "vitamin-textarea-interactive__count";
      counter.setAttribute("aria-live", "polite");
      root.append(label, textarea, counter);
      this.replaceChildren(root);
    }

    attributeChangedCallback(name) {
      if (name === "required") this._requiredTouched = true;
      if (this.isConnected) this.update(name);
    }

    updateCount(textarea) {
      const counter = this.querySelector(".vitamin-textarea-interactive__count");
      if (counter) counter.textContent = textarea.maxLength < 0 ? String(textarea.value.length) : `${textarea.value.length}/${textarea.maxLength}`;
    }

    get value() { return this.querySelector("textarea")?.value ?? this.getAttribute("value") ?? ""; }
    set value(text) { this.setAttribute("value", text); }

    update(changed) {
      const row = this.querySelector(".vitamin-textarea-row");
      const field = this.querySelector(".vitamin-textarea-row__field");
      const independent = this.querySelector(".vitamin-textarea-independent");
      const status = (this.getAttribute("status") || this.getAttribute("data-status") || "").toLowerCase();
      const wordCount = this.hasAttribute("word-count")
        ? this.getAttribute("word-count") !== "false"
        : this.getAttribute("data-word-count") === "Yes";
      const label = this.querySelector(".vitamin-textarea-row__label, .vitamin-textarea-interactive__label");
      const requiredMark = this.querySelector(".vitamin-textarea-row__required");
      const placeholder = this.getAttribute("placeholder");
      const value = this.getAttribute("value");

      if (this.hasAttribute("status")) this.setAttribute("data-status", this.getAttribute("status"));
      if (row && this.hasAttribute("status")) {
        row.classList.toggle("is-many-words", status.includes("many"));
        if (field) {
          field.classList.remove("is-active", "is-inputting-few", "is-inputting-many", "is-after-input");
          if (status === "active") field.classList.add("is-active");
          if (status.includes("few")) field.classList.add("is-inputting-few");
          if (status.includes("many")) field.classList.add("is-inputting-many");
          if (status === "after input") field.classList.add("is-after-input");
        }
      }
      if (independent && this.hasAttribute("status")) {
        independent.classList.toggle("is-many-words", status.includes("many"));
        const independentPlaceholder = this.querySelector(".vitamin-textarea-demo__placeholder");
        if (independentPlaceholder) independentPlaceholder.classList.toggle("is-caret", status === "active");
      }
      if (label && this.hasAttribute("label")) setFirstText(label, this.getAttribute("label"));
      if (requiredMark && this._requiredTouched) {
        requiredMark.hidden = !this.hasAttribute("required") || this.getAttribute("required") === "false";
      }
      this.querySelectorAll(".vitamin-textarea-row__count, .vitamin-textarea-independent__count").forEach((counter) => {
        counter.hidden = !wordCount;
      });
      if (placeholder !== null) {
        this.querySelectorAll(".vitamin-textarea-demo__placeholder").forEach((node) => {
          node.textContent = placeholder;
        });
      }
      if (value !== null) {
        this.querySelectorAll(".vitamin-textarea-demo__value").forEach((node) => {
          node.textContent = value;
        });
      }

      const textarea = this.querySelector("textarea");
      if (textarea && this.defaults) {
        textarea.placeholder = placeholder ?? this.defaults.placeholder;
        const max = this.getAttribute("maxlength") ?? this.defaults.maxlength;
        if (max === null) textarea.removeAttribute("maxlength");
        else textarea.setAttribute("maxlength", max);
        if (changed === "value") textarea.value = value ?? textarea.defaultValue;
        textarea.required = this.hasAttribute("required") ? this.getAttribute("required") !== "false" : this.defaults.required;
        textarea.disabled = this.hasAttribute("disabled") || this.defaults.disabled;
        textarea.readOnly = this.hasAttribute("readonly") || this.defaults.readonly;
        const counter = this.querySelector(".vitamin-textarea-interactive__count");
        if (counter) counter.hidden = this.getAttribute("word-count") === "false";
        this.updateCount(textarea);
      }
    }
  }

  if (!customElements.get("vitamin-textarea")) customElements.define("vitamin-textarea", VitaminTextarea);
})();
