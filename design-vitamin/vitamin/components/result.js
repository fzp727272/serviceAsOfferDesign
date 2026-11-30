(() => {
  const elementName = "vitamin-result";
  const scriptUrl = document.currentScript.src;
  const successIcon = new URL("icons/result-success.svg", scriptUrl).href;

  if (customElements.get(elementName)) return;

  class VitaminResult extends HTMLElement {
    static get observedAttributes() {
      return ["text", "status"];
    }

    connectedCallback() {
      if (this._content) return;
      const root = document.createElement("div");
      root.className = "vitamin-result";
      root.setAttribute("role", "status");
      const icon = document.createElement("img");
      icon.className = "vitamin-result__icon";
      icon.src = successIcon;
      icon.alt = "";
      const text = document.createElement("p");
      text.className = "vitamin-result__text";
      const content = Array.from(this.childNodes);
      if (content.length) text.append(...content);
      root.append(icon, text);
      this.replaceChildren(root);
      this._content = { root, text, content };
      this._update();
    }

    attributeChangedCallback() {
      this._update();
    }

    _update() {
      if (!this._content) return;
      const { root, text, content } = this._content;
      if (this.hasAttribute("text")) text.textContent = this.getAttribute("text");
      else if (content.length) text.replaceChildren(...content);
      else text.textContent = "结果反馈文案";
      root.dataset.status = "success";
      root.setAttribute("aria-label", text.textContent);
    }
  }

  customElements.define(elementName, VitaminResult);
})();
