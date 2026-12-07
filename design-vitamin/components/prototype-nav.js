(() => {
  const componentBase = document.currentScript?.src || document.baseURI;
  const navStyles = new URL("../vitamin/components/nav-bar.css", componentBase).href;
  const hostStyles = new URL("prototype-nav.css", componentBase).href;

  class PrototypeNav extends HTMLElement {
    static get observedAttributes() { return ["title", "back-href", "back-label", "sticky"]; }

    constructor() {
      super();
      this.attachShadow({ mode: "open" });
    }

    connectedCallback() { this.render(); }
    attributeChangedCallback() { if (this.isConnected) this.render(); }

    render() {
      const focused = this.shadowRoot.activeElement?.closest("vitamin-nav-bar");
      const backHref = this.getAttribute("back-href") || "01-service-entry.html";
      const backLabel = this.getAttribute("back-label") || "返回上一页";
      const hostLink = document.createElement("link");
      hostLink.rel = "stylesheet";
      hostLink.href = hostStyles;
      const navLink = document.createElement("link");
      navLink.rel = "stylesheet";
      navLink.href = navStyles;
      const nav = document.createElement("vitamin-nav-bar");
      nav.setAttribute("variant", "title");
      nav.setAttribute("title", this.getAttribute("title") || "");
      this.shadowRoot.replaceChildren(hostLink, navLink, nav);
      nav.querySelector(".vitamin-navbar__back")?.setAttribute("aria-label", backLabel);
      let originalEvent;
      nav.addEventListener("click", event => { originalEvent = event; }, true);
      nav.addEventListener("navbar-back", event => {
        event.preventDefault();
        const navigationEvent = new CustomEvent("prototype-nav-back", {
          bubbles: true,
          composed: true,
          cancelable: true,
          detail: { href: backHref, originalEvent }
        });
        if (!this.dispatchEvent(navigationEvent) || originalEvent?.defaultPrevented) return;
        if (this.getAttribute("back-mode") === "history" && history.length > 1 &&
            document.referrer && new URL(document.referrer).origin === location.origin) {
          history.back();
        } else {
          location.assign(backHref);
        }
      });
      if (focused) nav.querySelector(".vitamin-navbar__back")?.focus({ preventScroll: true });
    }
  }

  if (!customElements.get("prototype-nav")) customElements.define("prototype-nav", PrototypeNav);
})();
