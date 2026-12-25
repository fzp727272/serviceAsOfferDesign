(() => {
  const scriptUrl = document.currentScript.src;
  const assetUrl = (path) => new URL(path, scriptUrl).href;

  class VitaminIllustration extends HTMLElement {
    static observedAttributes = ['src', 'alt'];

    connectedCallback() {
      this.style.display = 'contents';
      if (!this.querySelector('img')) {
        const image = document.createElement('img');
        image.className = 'vitamin-illustration';
        this.append(image);
      }
      this.update();
    }

    attributeChangedCallback() {
      if (this.isConnected) this.update();
    }

    update() {
      const image = this.querySelector('img');
      if (!image) return;
      image.src = assetUrl(this.getAttribute('src') || 'icons/illustration-one-shoe.svg');
      image.alt = this.getAttribute('alt') ?? '运动鞋与双腿的插画';
    }
  }

  if (!customElements.get('vitamin-illustration')) customElements.define('vitamin-illustration', VitaminIllustration);
})();
