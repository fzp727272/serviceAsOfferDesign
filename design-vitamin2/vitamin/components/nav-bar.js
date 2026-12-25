(() => {
  const scriptUrl = document.currentScript.src;
  const iconUrl = (name) => new URL(`./icons/${name}.svg`, scriptUrl).href;

  function element(tag, className, text) {
    const node = document.createElement(tag);
    node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function icon(name, className = '', alt = '') {
    const image = element('img', className);
    image.src = iconUrl(name);
    image.alt = alt;
    if (!alt) image.setAttribute('aria-hidden', 'true');
    return image;
  }

  class VitaminNavBar extends HTMLElement {
    static observedAttributes = ['variant', 'theme', 'type', 'mode', 'title', 'placeholder', 'time', 'home-href', 'can-back'];

    get canBack() {
      if (this.hasAttribute('can-back')) return this.getAttribute('can-back') !== 'false';
      const variant = this.getAttribute('variant') ?? this.getAttribute('type')?.toLowerCase() ?? 'title';
      return variant === 'title' || variant === 'search-back' || (!this.hasAttribute('variant') && variant === 'search');
    }
    set canBack(value) { this.setAttribute('can-back', String(Boolean(value))); }

    connectedCallback() {
      this.render();
    }

    attributeChangedCallback() {
      if (this.isConnected) this.render();
    }

    render() {
      const active = document.activeElement;
      const focusedAction = active === this.querySelector('.vitamin-navbar__back') ? '.vitamin-navbar__back'
        : active === this.querySelector('.vitamin-navbar__home') ? '.vitamin-navbar__home' : null;
      const variant = this.getAttribute('variant') ?? this.getAttribute('type')?.toLowerCase() ?? 'title';
      const theme = this.getAttribute('theme') ?? this.getAttribute('mode')?.toLowerCase() ?? 'light';
      if (!['title', 'search', 'search-back', 'logo'].includes(variant) ||
          !['light', 'dark'].includes(theme)) {
        console.error('vitamin-nav-bar: invalid variant or theme', { variant, theme });
        this.replaceChildren();
        return;
      }

      const dark = theme === 'dark';
      const header = element('header', `vitamin-navbar${dark ? ' vitamin-navbar--dark' : ''}`);
      const labels = {
        title: dark ? '页面导航（深色）' : '页面导航',
        search: `页面导航，搜索，${dark ? '深色' : '浅色'}`,
        'search-back': `页面导航，返回并搜索，${dark ? '深色' : '浅色'}`,
        logo: `页面导航，品牌标识，${dark ? '深色' : '浅色'}`,
      };
      header.setAttribute('aria-label', labels[variant]);

      const status = element('div', 'vitamin-navbar__status');
      status.append(
        element('span', 'vitamin-navbar__time', this.getAttribute('time') ?? '9:41'),
        icon(`status-icons-${dark ? 'light' : 'dark'}-text`, 'vitamin-navbar__status-icons'),
      );
      header.append(status);

      const search = variant === 'search' || variant === 'search-back';
      if (search && !customElements.get('vitamin-search-bar')) {
        throw new Error('vitamin-nav-bar search requires search-input.js to be loaded first');
      }
      const previousField = search ? this.querySelector('vitamin-search-bar') : null;
      const previousInput = previousField?.querySelector('input');
      const focused = previousInput && document.activeElement === previousInput;
      const selection = focused ? [previousInput.selectionStart, previousInput.selectionEnd, previousInput.selectionDirection] : null;
      const homeHref = this.getAttribute('home-href')?.trim();
      const showHome = Boolean(homeHref) && variant !== 'logo';
      const main = element('div', `vitamin-navbar__main${search ? ' vitamin-navbar__main--search' : variant === 'logo' ? ' vitamin-navbar__main--logo' : ''}${showHome ? ' vitamin-navbar__main--with-home' : ''}`);

      const showBack = variant !== 'logo' && this.canBack;
      if (showBack || showHome) {
        const actions = element('div', 'vitamin-navbar__actions');
        if (showBack) {
          const back = element('button', 'vitamin-navbar__back');
          back.type = 'button';
          back.setAttribute('aria-label', '返回');
          back.append(icon(`navbar-back-${theme}`));
          back.addEventListener('click', () => {
            const proceed = this.dispatchEvent(new CustomEvent('navbar-back', {
              bubbles: true,
              composed: true,
              cancelable: true,
            }));
            if (proceed && variant === 'title') history.back();
          });
          actions.append(back);
        }
        if (showHome) {
          if (showBack) {
            const divider = element('span', 'vitamin-navbar__divider');
            divider.setAttribute('aria-hidden', 'true');
            actions.append(divider);
          }
          const home = element('a', 'vitamin-navbar__home');
          home.href = homeHref;
          home.setAttribute('aria-label', '返回首页');
          home.addEventListener('click', event => {
            if (!this.dispatchEvent(new CustomEvent('navbar-home', {
              bubbles: true,
              composed: true,
              cancelable: true,
            }))) event.preventDefault();
          });
          actions.append(home);
        }
        main.append(actions);
      }

      if (variant === 'title') {
        main.append(element('span', 'vitamin-navbar__title', this.getAttribute('title') ?? '标题'));
        const wechat = icon(`navbar-right-${theme}`, 'vitamin-navbar__wechat', '微信小程序菜单');
        wechat.setAttribute('aria-hidden', 'true');
        main.append(wechat);
      } else if (search) {
        const searchBox = element('div', 'vitamin-navbar__search');
        searchBox.setAttribute('role', 'search');
        const field = previousField || document.createElement('vitamin-search-bar');
        field.setAttribute('embedded', '');
        field.setAttribute('mode', dark ? 'Dark' : 'Light');
        field.setAttribute('placeholder', this.getAttribute('placeholder') ?? '请输入');
        searchBox.append(field);
        main.append(searchBox, icon(`navbar-right-${theme}`, 'vitamin-navbar__wechat'));
      } else {
        main.append(icon(`navbar-logo-${dark ? 'white' : 'brand'}-140-verified`, 'vitamin-navbar__logo', '迪卡侬'));
        main.append(icon(`navbar-right-${theme}`, 'vitamin-navbar__wechat'));
      }

      header.append(main);
      this.replaceChildren(header);
      if (focused) {
        previousInput.focus({ preventScroll: true });
        previousInput.setSelectionRange(...selection);
      } else if (focusedAction) header.querySelector(focusedAction)?.focus({ preventScroll: true });
    }
  }

  customElements.define('vitamin-nav-bar', VitaminNavBar);
})();
