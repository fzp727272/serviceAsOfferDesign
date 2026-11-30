(() => {
  class VitaminGrid extends HTMLElement {
    constructor() {
      super();
      this._columns = [];
      // Replay assignments made by the caller before the deferred script loaded.
      if (Object.hasOwn(this, 'columns')) {
        const columns = this.columns;
        delete this.columns;
        this.columns = columns;
      }
    }

    set columns(value) {
      if (!Array.isArray(value) || value.some((column) =>
        !((typeof column === 'string' && column.trim()) ||
          (typeof column === 'number' && Number.isInteger(column) && column >= 0)))) {
        throw new TypeError('columns must be an array of non-empty strings or non-negative integers');
      }
      const columns = value.map((column) => {
        const text = String(column);
        return /^\d+$/.test(text) ? `${text}fr` : text;
      }).join(' ');
      if (columns && !CSS.supports('grid-template-columns', columns)) {
        throw new TypeError('columns must form a valid CSS grid template');
      }
      this._columns = value.slice();
      this.update();
    }

    get columns() {
      return this._columns.slice();
    }

    connectedCallback() {
      this.style.display = 'grid';
      this.update();
    }

    update() {
      const columns = this._columns.map((column) => {
        const text = String(column);
        return /^\d+$/.test(text) ? `${text}fr` : text;
      }).join(' ');
      this.style.gridTemplateColumns = columns;
    }
  }

  if (!customElements.get('vitamin-grid')) customElements.define('vitamin-grid', VitaminGrid);
})();
