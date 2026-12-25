(() => {
  const scriptUrl = document.currentScript.src;
  const assetUrl = (path) => new URL(path, scriptUrl).href;

  class VitaminFooter extends HTMLElement {
    static observedAttributes = ['label', 'logo-alt'];

    connectedCallback() {
      this.style.display = 'contents';
      this.update();
    }

    attributeChangedCallback() {
      if (this.isConnected) this.update();
    }

    update() {
      const footer = this.querySelector('.vitamin-footer');
      if (!footer) return;
      footer.setAttribute('aria-label', this.getAttribute('label') || '页面页脚');
      const images = footer.querySelectorAll('img');
      images[0].src = assetUrl('icons/footer-divider.svg');
      images[0].alt = '';
      images[1].src = assetUrl('icons/footer-decathlon-logo.svg');
      images[1].alt = this.getAttribute('logo-alt') ?? 'Decathlon';
      images[2].src = assetUrl('icons/footer-divider.svg');
      images[2].alt = '';
    }
  }

  if (!customElements.get('vitamin-footer')) customElements.define('vitamin-footer', VitaminFooter);
})();
