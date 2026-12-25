(() => {
  const scriptURL = document.currentScript.src;
  const asset = (name) => new URL(`icons/${name}`, scriptURL).href;

  class VitaminWechatMiniProgram extends HTMLElement {
    static get observedAttributes() {
      return ["alt"];
    }

    connectedCallback() {
      let image = this.querySelector(".vitamin-wechat-mini-program");
      if (!image) {
        image = document.createElement("img");
        image.className = "vitamin-wechat-mini-program";
        this.append(image);
      }
      if (image) image.src = asset("navbar-right-light.svg");
      this.update();
    }

    attributeChangedCallback() {
      if (this.isConnected) this.update();
    }

    update() {
      const image = this.querySelector(".vitamin-wechat-mini-program");
      if (image && this.hasAttribute("alt")) image.alt = this.getAttribute("alt");
    }
  }

  if (!customElements.get("vitamin-wechat-mini-program")) customElements.define("vitamin-wechat-mini-program", VitaminWechatMiniProgram);
})();
