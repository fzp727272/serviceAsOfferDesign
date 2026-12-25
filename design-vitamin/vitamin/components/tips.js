(() => {
  const scriptURL = document.currentScript.src;
  const asset = (name) => new URL(`icons/${name}`, scriptURL).href;

  class VitaminTips extends HTMLElement {
    static get observedAttributes() {
      return ["text", "show-del", "show-close", "no-show-arrow", "arrow-direction", "position",
        "color", "aria-label", "max-line", "max-width", "z-index"];
    }

    connectedCallback() {
      if (!this.querySelector(".vitamin-tips")) {
        const root = document.createElement("div");
        root.className = "vitamin-tips";
        root.setAttribute("role", "note");
        const bubble = document.createElement("div");
        bubble.className = "vitamin-tips__bubble";
        const message = document.createElement("p");
        message.textContent = this.getAttribute("text") || "";
        bubble.append(message);
        const arrow = document.createElement("img");
        arrow.className = "vitamin-tips__arrow";
        arrow.src = asset("tips-arrow-lower-right.svg");
        arrow.alt = "";
        root.append(bubble, arrow);
        this.append(root);
      }
      this.querySelectorAll(".vitamin-tips__arrow[src], .vitamin-tips__close img[src]").forEach((image) => {
        image.src = asset(image.getAttribute("src").split("/").pop());
      });
      const message = this.querySelector(".vitamin-tips__bubble p");
      if (!this._initialized) {
        this._initialized = true;
        this._slottedContent = Array.from(this.children).filter((child) => child.getAttribute("slot") === "content");
        this.toggleAttribute("data-anchored", Array.from(this.childNodes).some(node =>
          node.nodeType === Node.TEXT_NODE ? node.textContent.trim() :
            node.nodeType === Node.ELEMENT_NODE && !node.matches('.vitamin-tips, [slot="content"]')));
        this._visible ??= false;
      }
      if (message && this._slottedContent.length) message.replaceChildren(...this._slottedContent);
      this.update();
    }

    disconnectedCallback() { this.finishTimer(); }

    attributeChangedCallback() {
      if (this.isConnected && this._initialized) this.update();
    }

    update() {
      const root = this.querySelector(".vitamin-tips");
      const message = this.querySelector(".vitamin-tips__bubble p");
      const bubble = this.querySelector(".vitamin-tips__bubble");
      if (!root || !bubble || !message) return;
      if (message && this.hasAttribute("text")) message.textContent = this.getAttribute("text");
      else if (message && this._slottedContent?.length) message.replaceChildren(...this._slottedContent);
      else message.textContent = "";
      const position = this.position.replace(/-(left|right|middle)$/, (_, side) => side[0].toUpperCase() + side.slice(1));
      if (!/^(none|left|right|(lower|upper)(Left|Middle|Right))$/.test(position)) throw new RangeError(`Invalid tips position: ${position}`);
      if (!["black", "blue"].includes(this.color)) throw new RangeError(`Invalid tips color: ${this.color}`);
      root.dataset.position = position;
      root.dataset.color = this.color;
      root.toggleAttribute("data-no-arrow", !this.showArrow);
      const maxLine = Number(this.getAttribute("max-line") || 1);
      if (!Number.isInteger(maxLine) || maxLine < 1) throw new RangeError("Tips max-line must be a positive integer");
      const width = this.getAttribute("max-width") || "200px";
      if (!CSS.supports("max-width", width)) throw new TypeError(`Invalid tips max-width: ${width}`);
      const zIndex = Number(this.getAttribute("z-index") || 99);
      if (!Number.isInteger(zIndex)) throw new TypeError("Tips z-index must be an integer");
      bubble.style.maxWidth = width;
      message.style.webkitLineClamp = String(maxLine);
      root.style.zIndex = String(zIndex);
      root.hidden = !this._visible;
      if (this.hasAttribute("aria-label")) root.setAttribute("aria-label", this.getAttribute("aria-label"));
      else root.removeAttribute("aria-label");
      const arrow = root.querySelector(".vitamin-tips__arrow");
      if (arrow) arrow.hidden = !this.showArrow || position === "none";
      let close = bubble.querySelector(".vitamin-tips__close");
      if (close && close.tagName !== "BUTTON") { close.remove(); close = null; }
      if (!close) {
        close = document.createElement("button");
        close.type = "button";
        close.className = "vitamin-tips__close";
        close.setAttribute("aria-label", "关闭提示");
        const image = document.createElement("img");
        image.src = asset("tips-close.svg");
        image.alt = "";
        close.append(image);
        close.addEventListener("click", () => this.hide());
        bubble.append(close);
      }
      close.hidden = !(this.hasAttribute("show-close") || (this.hasAttribute("show-del") && this.getAttribute("show-del") !== "false"));
    }

    finishTimer() {
      if (this._timer) clearTimeout(this._timer);
      this._timer = null;
      if (this._resolveTimer) this._resolveTimer({});
      this._resolveTimer = null;
    }

    show(duration = 0) {
      if (!Number.isFinite(duration) || duration < 0) throw new RangeError("Tips duration must be a non-negative number");
      this.finishTimer();
      this._visible = true;
      if (this.isConnected) this.update();
      if (!duration) return Promise.resolve({});
      return new Promise((resolve) => {
        this._resolveTimer = resolve;
        this._timer = setTimeout(() => this.hide(), duration);
      });
    }

    hide() {
      this.finishTimer();
      this._visible = false;
      if (this.isConnected) this.update();
      this.dispatchEvent(new CustomEvent("close", { bubbles: true }));
    }

    get text() { return this.getAttribute("text") || ""; }
    set text(value) { this.setAttribute("text", value); }
    get showClose() { return this.hasAttribute("show-close"); }
    set showClose(value) { this.toggleAttribute("show-close", Boolean(value)); }
    get showArrow() { return !this.hasAttribute("no-show-arrow"); }
    set showArrow(value) { this.toggleAttribute("no-show-arrow", !value); }
    get maxLine() { return Number(this.getAttribute("max-line") || 1); }
    set maxLine(value) { this.setAttribute("max-line", String(value)); }
    get maxWidth() { return this.getAttribute("max-width") || "200px"; }
    set maxWidth(value) { this.setAttribute("max-width", value); }
    get zIndex() { return Number(this.getAttribute("z-index") || 99); }
    set zIndex(value) { this.setAttribute("z-index", String(value)); }
    get position() { return this.getAttribute("position") || this.getAttribute("arrow-direction") || "lowerLeft"; }
    set position(value) { this.setAttribute("position", value); }
    get color() { return this.getAttribute("color") || "black"; }
    set color(value) { this.setAttribute("color", value); }
  }

  if (!customElements.get("vitamin-tips")) customElements.define("vitamin-tips", VitaminTips);
})();
