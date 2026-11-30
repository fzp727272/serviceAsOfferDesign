(() => {
  const elementName = "vitamin-product-card-sample";

  if (customElements.get(elementName)) return;

  class VitaminProductCardSample extends HTMLElement {
    static get observedAttributes() {
      return ["title", "badge", "currency", "current", "decimal", "price-label", "image-label", "href"];
    }

    connectedCallback() {
      if (this._content) return;

      const article = document.createElement("article");
      article.className = "vitamin-product-card";
      article.setAttribute("aria-label", "商品卡片静态参考样例");
      const media = document.createElement("div");
      media.className = "vitamin-product-card__media";
      media.setAttribute("role", "img");
      const placeholder = document.createElement("span");
      placeholder.textContent = "商品图片";
      const assignedMedia = Array.from(this.children).filter((child) => child.getAttribute("slot") === "media");
      if (assignedMedia.length) {
        assignedMedia.forEach((child) => {
          child.removeAttribute("slot");
          media.append(child);
        });
      } else {
        media.append(placeholder);
      }

      const badge = document.createElement("span");
      badge.className = "vitamin-product-card__badge";
      const title = document.createElement("p");
      title.className = "vitamin-product-card__title";
      const price = document.createElement("p");
      price.className = "vitamin-product-card__price";
      const currency = document.createElement("span");
      currency.className = "vitamin-product-card__currency";
      const integer = document.createElement("strong");
      const decimal = document.createElement("span");
      decimal.className = "vitamin-product-card__decimal";
      price.append(currency, integer, decimal);
      article.append(media, badge, title, price);
      this.replaceChildren(article);
      this._content = { article, media, badge, title, price, currency, integer, decimal };
      this._update();
    }

    attributeChangedCallback() {
      this._update();
    }

    _update() {
      if (!this._content) return;
      const { article, media, badge, title, price, currency, integer, decimal } = this._content;
      badge.textContent = this.getAttribute("badge") ?? "新品";
      title.textContent = this.getAttribute("title") ?? "MT500 山地徒步灵活弹性手套 - 黑色";
      currency.textContent = this.getAttribute("currency") ?? "¥";
      integer.textContent = this.getAttribute("current") ?? "79";
      decimal.textContent = this.getAttribute("decimal") ?? ".9";
      price.setAttribute("aria-label", this.getAttribute("price-label") ?? `${integer.textContent}${decimal.textContent}元`);
      media.setAttribute("aria-label", this.getAttribute("image-label") ?? "商品照片未本地化，使用占位区代替");
      const href = this.getAttribute("href")?.trim();
      let url;
      if (href) {
        try { url = new URL(href, this.baseURI); } catch { /* Invalid destinations stay static. */ }
      }
      const localFile = location.protocol === "file:" && url?.protocol === "file:";
      if (url && (["https:", "http:"].includes(url.protocol) || localFile)) {
        const link = this._link ||= document.createElement("a");
        link.className = "vitamin-product-card__link";
        link.href = href;
        link.setAttribute("aria-label", title.textContent.trim() || "商品详情");
        if (!link.parentNode) article.append(link);
        article.setAttribute("aria-label", "商品卡片");
      } else {
        this._link?.remove();
        article.setAttribute("aria-label", "商品卡片静态参考样例");
      }
    }
  }

  customElements.define(elementName, VitaminProductCardSample);
})();
