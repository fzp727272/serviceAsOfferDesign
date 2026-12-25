(() => {
  const scriptURL = document.currentScript.src;

  class VitaminTabBar extends HTMLElement {
    static get observedAttributes() {
      return ["selected", "aria-label"];
    }

    connectedCallback() {
      this.style.display = "contents";
      const nav = this.querySelector(".vitamin-tab-bar");
      if (nav) {
        Array.from(this.children)
          .filter((child) => child.getAttribute("slot") === "item")
          .forEach((item) => {
            item.removeAttribute("slot");
            item.classList.add("vitamin-tab-bar__item");
            nav.append(item);
          });
      }
      this.querySelectorAll('img[src^="icons/tabbar-"]').forEach((image) => {
        image.src = new URL(image.getAttribute("src"), scriptURL).href;
      });
      this.update();
    }

    attributeChangedCallback() {
      if (this.isConnected) this.update();
    }

    update() {
      const nav = this.querySelector(".vitamin-tab-bar");
      if (!nav) return;
      if (this.hasAttribute("aria-label")) nav.setAttribute("aria-label", this.getAttribute("aria-label"));
      const selected = Number(this.getAttribute("selected"));
      nav.querySelectorAll(".vitamin-tab-bar__item").forEach((item, index) => {
        if (index === selected) item.setAttribute("aria-current", "page");
        else item.removeAttribute("aria-current");
      });
    }
  }

  if (!customElements.get("vitamin-tab-bar")) customElements.define("vitamin-tab-bar", VitaminTabBar);
})();
