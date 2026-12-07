(() => {
  class VitaminBottomBar extends HTMLElement {
    static observedAttributes = ['prospect', 'transparent'];

    connectedCallback() {
      if (!this._initialized) {
        this._children = Array.from(this.childNodes);
        this._initialized = true;
      }
      this.render();
    }

    attributeChangedCallback() {
      if (this._initialized) this.render();
    }

    render() {
      this.style.display = 'contents';
      const prospect = this.getAttribute('prospect') === 'white' ? 'white' : 'black';
      const bar = document.createElement('div');
      bar.className = `vitamin-bottom-bar vitamin-bottom-bar--prospect-${prospect}`;
      if (!this.hasAttribute('transparent')) {
        bar.classList.add(prospect === 'white' ? 'vitamin-bottom-bar--opaque-dark' : 'vitamin-bottom-bar--opaque-light');
      }
      const content = this._children?.filter((node) => !(node.nodeType === Node.ELEMENT_NODE && node.classList.contains('vitamin-bottom-bar__indicator')));
      const indicator = document.createElement('span');
      indicator.className = 'vitamin-bottom-bar__indicator';
      indicator.setAttribute('aria-hidden', 'true');
      bar.append(indicator, ...(content || []));
      this._bar = bar;
      this.replaceChildren(bar);
    }
  }

  if (!customElements.get('vitamin-bottom-bar')) customElements.define('vitamin-bottom-bar', VitaminBottomBar);
})();
