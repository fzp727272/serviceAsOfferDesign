(() => {
  class VitaminTag extends HTMLElement {
    static get observedAttributes() {
      return ["text", "amount", "type", "size", "round", "selected", "disabled", "bold", "hot-zone-lr", "hot-zone-tb"];
    }

    connectedCallback() {
      this.style.display = "contents";
      if (!this.querySelector(".vitamin-tag__text")) {
        const content = Array.from(this.childNodes);
        const root = document.createElement("span");
        root.className = "vitamin-tag";
        const label = document.createElement("span");
        label.className = "vitamin-tag__text";
        label.append(...content);
        root.append(label);
        this.append(root);
      }
      const text = this.querySelector(".vitamin-tag__text");
      if (!this._initialized) {
        this._initialized = true;
        this._defaultText = text?.textContent || "";
        const named = Array.from(this.querySelectorAll('[slot="text"]'));
        this._slottedText = named.length ? named : Array.from(text.childNodes);
      }
      if (text && this._slottedText.length) text.replaceChildren(...this._slottedText);
      const root = this.querySelector(".vitamin-tag");
      if (!root.parentElement.matches(".vitamin-tag__hotzone")) {
        const hotzone = document.createElement("span");
        hotzone.className = "vitamin-tag__hotzone";
        root.replaceWith(hotzone);
        hotzone.append(root);
      }
      this.update();
    }

    attributeChangedCallback() {
      if (this.isConnected && this._initialized) this.update();
    }

    update() {
      const text = this.querySelector(".vitamin-tag__text");
      const root = this.querySelector(".vitamin-tag");
      if (!root || !text) return;
      const type = this.type;
      const size = this.size;
      const round = this.round;
      const selected = this.selected;
      const disabled = this.disabled;
      const displayOnly = type === "displayBlue" || type === "displayGray";
      if ((!displayOnly && type !== "surface" && type !== "line") || !["l", "m", "s"].includes(size)) {
        throw new RangeError(`Invalid tag type or size: ${type}/${size}`);
      }
      const length = (name) => {
        const value = this.getAttribute(name) || "4rpx";
        const match = value.match(/^(\d+(?:\.\d+)?)rpx$/);
        const result = match ? `${Number(match[1]) / 7.5}vw` : value;
        if (!CSS.supports("padding", result)) throw new TypeError(`Invalid tag ${name}: ${value}`);
        return result;
      };
      root.dataset.type = type;
      root.dataset.size = size;
      root.dataset.selected = String(!displayOnly && selected);
      root.dataset.disabled = String(!displayOnly && disabled);
      root.dataset.round = String(!displayOnly && round);
      root.dataset.bold = String(this.bold);
      root.dataset.amount = String(!displayOnly && this.hasAttribute("amount"));
      root.parentElement.style.padding = displayOnly ? "0" : `${length("hot-zone-tb")} ${length("hot-zone-lr")}`;
      if (!displayOnly && this.hasAttribute("amount")) text.textContent = this.getAttribute("amount");
      else if (text && this.hasAttribute("text")) text.textContent = this.getAttribute("text");
      else if (text && this._slottedText?.length) text.replaceChildren(...this._slottedText);
      else if (text && this._defaultText !== undefined) text.textContent = this._defaultText;
    }

    get type() { return this.getAttribute("type") || "surface"; }
    set type(value) { this.setAttribute("type", value); }
    get amount() { return this.getAttribute("amount"); }
    set amount(value) { if (value == null) this.removeAttribute("amount"); else this.setAttribute("amount", value); }
    get size() { return this.getAttribute("size") || "l"; }
    set size(value) { this.setAttribute("size", value); }
    get round() { return this.hasAttribute("round"); }
    set round(value) { this.toggleAttribute("round", Boolean(value)); }
    get selected() { return this.hasAttribute("selected"); }
    set selected(value) { this.toggleAttribute("selected", Boolean(value)); }
    get disabled() { return this.hasAttribute("disabled"); }
    set disabled(value) { this.toggleAttribute("disabled", Boolean(value)); }
    get bold() { return this.hasAttribute("bold"); }
    set bold(value) { this.toggleAttribute("bold", Boolean(value)); }
    get hotZoneLR() { return this.getAttribute("hot-zone-lr") || "4rpx"; }
    set hotZoneLR(value) { this.setAttribute("hot-zone-lr", value); }
    get hotZoneTB() { return this.getAttribute("hot-zone-tb") || "4rpx"; }
    set hotZoneTB(value) { this.setAttribute("hot-zone-tb", value); }
  }

  if (!customElements.get("vitamin-tag")) customElements.define("vitamin-tag", VitaminTag);
})();
