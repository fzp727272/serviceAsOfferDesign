(() => {
  const pad = (value) => String(value).padStart(2, '0');
  const format = (date) => `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
  function parse(value) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) throw new TypeError('Date must use YYYY-MM-DD');
    const [year, month, day] = value.split('-').map(Number);
    const result = new Date(0);
    result.setHours(0, 0, 0, 0);
    result.setFullYear(year, month - 1, day);
    if (format(result) !== value) throw new TypeError('Invalid calendar date');
    return result;
  }
  function addDays(date, days) {
    const result = new Date(date);
    result.setDate(result.getDate() + days);
    return result;
  }
  class VitaminTimeRangePicker extends HTMLElement {
    static observedAttributes = ['title', 'start-date', 'end-date', 'limit-mode', 'allow-start-end-same-day', 'max-range-days'];
    connectedCallback() {
      if (!customElements.get('vitamin-popup')) throw new Error('time-range-picker requires popup.js');
      if (!this._popup) {
        this._popup = document.createElement('vitamin-popup');
        this._popup.setAttribute('direction', 'up');
        this._popup.setAttribute('position-mode', 'fixed');
        this._popup.setAttribute('show-close-btn', '');
        this._popup.innerHTML = '<div class="vitamin-time-range-picker"></div>';
        this._popup.addEventListener('cancel', (event) => {
          event.stopPropagation();
          this.close();
          this.dispatchEvent(new CustomEvent('cancel', { bubbles: true }));
        });
        this.replaceChildren(this._popup);
        const closeButton = this._popup.querySelector('.vitamin-popup__close');
        closeButton.addEventListener('click', () => this.close());
      }
      this.resetSelection();
    }
    attributeChangedCallback(name) {
      if (!this._popup) return;
      if (name === 'start-date' || name === 'end-date') this.resetSelection();
      else this.render();
    }
    get maxRangeDays() {
      const raw = this.getAttribute('max-range-days') ?? '0';
      const number = Number(raw);
      if (!raw.trim() || !Number.isInteger(number) || number < 0) throw new TypeError('max-range-days must be a non-negative integer');
      return number;
    }
    set maxRangeDays(value) { this.setAttribute('max-range-days', value); }
    get title() { return this.getAttribute('title') ?? '选择日期'; }
    set title(value) { this.setAttribute('title', value); }
    resetSelection() {
      const start = this.getAttribute('start-date') || '';
      const end = this.getAttribute('end-date') || '';
      if (start) parse(start);
      if (end) parse(end);
      this._start = start;
      this._end = end;
      const base = start || end;
      const date = base ? parse(base) : new Date();
      this._month = new Date(date.getFullYear(), date.getMonth(), 1);
      this.render();
    }
    open() { this.resetSelection(); this._popup.open(); }
    close() {
      this.resetSelection();
      this._popup.close();
      this.dispatchEvent(new CustomEvent('close', { bubbles: true }));
    }
    showPrevMonth() { this.switchMonth(-1); }
    showNextMonth() { this.switchMonth(1); }
    switchMonth(step) {
      this._month = new Date(this._month.getFullYear(), this._month.getMonth() + step, 1);
      this.render();
    }
    clearSelection() { this._start = ''; this._end = ''; this.render(); }
    selectDay(value) {
      const date = parse(value);
      if (this.isDisabled(date) || (value === this._start && !this.hasAttribute('allow-start-end-same-day'))) return;
      if (!this._start || this._end || value < this._start) { this._start = value; this._end = ''; }
      else this._end = value;
      this.render();
    }
    confirmSelection() {
      if (Boolean(this._start) !== Boolean(this._end)) return;
      this.dispatchEvent(new CustomEvent('confirm', {
        bubbles: true, detail: { startDate: this._start, endDate: this._end },
      }));
      this._popup.close();
      this.dispatchEvent(new CustomEvent('close', { bubbles: true }));
    }
    isDisabled(date) {
      const value = format(date);
      const today = format(new Date());
      const mode = this.getAttribute('limit-mode') || 'none';
      if (!['none', 'past', 'future'].includes(mode)) throw new TypeError('Invalid limit-mode');
      if ((mode === 'past' && value > today) || (mode === 'future' && value < today)) return true;
      if (this._start && !this._end && this.maxRangeDays > 0) {
        const last = format(addDays(parse(this._start), this.maxRangeDays - 1));
        if (value > last) return true;
      }
      return false;
    }
    render() {
      if (!this._popup || !this._month) return;
      this.maxRangeDays;
      this._popup.setAttribute('title', this.getAttribute('title') ?? '选择日期');
      const root = this._popup.querySelector('.vitamin-time-range-picker');
      if (!root) return;
      const active = root.contains(document.activeElement) ? document.activeElement : null;
      const activeLabel = active?.getAttribute('aria-label');
      const activeFooter = active?.parentElement?.classList.contains('vitamin-time-range-picker__footer')
        ? Array.from(active.parentElement.children).indexOf(active) : -1;
      root.replaceChildren();
      const nav = document.createElement('div');
      nav.className = 'vitamin-time-range-picker__nav';
      const prev = document.createElement('button');
      prev.type = 'button'; prev.textContent = '‹'; prev.setAttribute('aria-label', '上个月');
      prev.addEventListener('click', () => this.showPrevMonth());
      const month = document.createElement('strong');
      month.textContent = `${this._month.getFullYear()}年${this._month.getMonth() + 1}月`;
      const next = document.createElement('button');
      next.type = 'button'; next.textContent = '›'; next.setAttribute('aria-label', '下个月');
      next.addEventListener('click', () => this.showNextMonth());
      nav.append(prev, month, next);
      const grid = document.createElement('div');
      grid.className = 'vitamin-time-range-picker__grid';
      for (const label of ['周一', '周二', '周三', '周四', '周五', '周六', '周日']) {
        const day = document.createElement('span'); day.textContent = label; grid.append(day);
      }
      const first = addDays(this._month, -((this._month.getDay() + 6) % 7));
      const today = format(new Date());
      for (let i = 0; i < 42; i++) {
        const date = addDays(first, i);
        const value = format(date);
        const day = document.createElement('button');
        day.type = 'button';
        day.textContent = String(date.getDate());
        const start = value === this._start, end = value === this._end;
        const marker = start && end ? '起 止' : start ? (value === today ? '今天起' : '起') : end ? '止' : value === today ? '今天' : '';
        if (marker) {
          const label = document.createElement('small');
          label.textContent = marker;
          if (start || end) day.append(label); else day.prepend(label);
          day.setAttribute('aria-description', marker);
        }
        if (value === today) day.setAttribute('aria-current', 'date');
        day.setAttribute('aria-label', value);
        day.setAttribute('aria-pressed', String(value === this._start || value === this._end));
        day.disabled = this.isDisabled(date) || (value === this._start && !this.hasAttribute('allow-start-end-same-day'));
        if (this._start && this._end && value > this._start && value < this._end) day.classList.add('in-range');
        day.addEventListener('click', () => this.selectDay(value));
        grid.append(day);
      }
      const footer = document.createElement('div');
      footer.className = 'vitamin-time-range-picker__footer';
      const clear = document.createElement('button');
      clear.type = 'button'; clear.textContent = '清空选择';
      clear.addEventListener('click', () => this.clearSelection());
      const confirm = document.createElement('button');
      confirm.type = 'button'; confirm.textContent = '确定';
      confirm.disabled = Boolean(this._start) !== Boolean(this._end);
      confirm.addEventListener('click', () => this.confirmSelection());
      footer.append(clear, confirm);
      root.append(nav, grid, footer);
      if (active) {
        let nextFocus = activeLabel
          ? Array.from(root.querySelectorAll('button')).find((button) => button.getAttribute('aria-label') === activeLabel)
          : footer.children[activeFooter];
        if (!nextFocus || nextFocus.disabled) nextFocus = grid.querySelector('button:not(:disabled)') || clear;
        nextFocus.focus();
      }
    }
  }
  for (const [property, attribute] of Object.entries({
    startDate: 'start-date', endDate: 'end-date', limitMode: 'limit-mode',
  })) {
    Object.defineProperty(VitaminTimeRangePicker.prototype, property, {
      get() { return this.getAttribute(attribute) ?? (property === 'limitMode' ? 'none' : ''); },
      set(value) { this.setAttribute(attribute, value); },
    });
  }
  Object.defineProperty(VitaminTimeRangePicker.prototype, 'allowStartEndSameDay', {
    get() { return this.hasAttribute('allow-start-end-same-day'); },
    set(value) { this.toggleAttribute('allow-start-end-same-day', Boolean(value)); },
  });
  if (!customElements.get('vitamin-time-range-picker')) customElements.define('vitamin-time-range-picker', VitaminTimeRangePicker);
})();
