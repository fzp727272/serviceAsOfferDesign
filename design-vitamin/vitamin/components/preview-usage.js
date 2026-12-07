(() => {
  const heading = document.createElement('header');
  heading.className = 'vitamin-preview-page-heading';

  const eyebrow = document.createElement('span');
  eyebrow.textContent = 'VITAMIN C · COMPONENT';

  const size = document.createElement('span');
  size.className = 'vitamin-preview-page-heading__size';
  size.textContent = window.parent === window ? '移动预览 · 高度 812px' : '375 × 812';

  heading.append(eyebrow, size);

  let title;
  if (!document.querySelector('h1')) {
    title = document.createElement('h1');
    title.className = 'vitamin-preview-page-title';
    title.textContent = document.title
      .replace(/^Vitamin(?:\s+C)?(?:\s*[·—-]\s*|\s+)/i, '')
      .trim() || '组件预览';
  }

  document.body.prepend(heading);
  if (title) heading.after(title);
  const background = getComputedStyle(document.body).backgroundColor.match(/[\d.]+/g)?.map(Number);
  if (background?.[3] === 0) {
    document.body.classList.add('vitamin-preview-page--transparent');
  } else if (background?.length >= 3 && background.slice(0, 3).reduce((sum, channel) => sum + channel, 0) / 3 < 128) {
    document.body.classList.add('vitamin-preview-page--dark');
  }
  if (window.parent !== window) {
    document.body.classList.add('vitamin-preview-page--embedded');
    if (new URLSearchParams(window.location.search).get('preview') === 'overview') {
      document.body.classList.add('vitamin-preview-page--overview');
    }
  }
  document.querySelectorAll('template[data-preview-usage]').forEach((template) => {
    const source = template.innerHTML.trim();
    const example = document.createElement('div');
    example.className = 'vitamin-preview-code';
    const label = document.createElement('span');
    label.className = 'vitamin-preview-code__label';
    const pre = document.createElement('pre');
    const code = document.createElement('code');
    code.textContent = source;
    pre.append(code);
    example.append(label, pre);
    template.replaceWith(template.content.cloneNode(true), example);
  });
  const backToTop = document.querySelector('vitamin-back-to-top');
  if (backToTop) {
    document.body.classList.add('vitamin-preview-page--scroll');
    if (window.parent === window) {
      const spacer = document.createElement('div');
      spacer.className = 'vitamin-preview-scroll-spacer';
      spacer.setAttribute('aria-hidden', 'true');
      document.body.append(spacer, backToTop);
      backToTop.addEventListener('click', (event) => {
        event.stopPropagation();
        document.body.scrollTo({
          top: 0,
          behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
        });
      }, true);
    }
  }

  document.querySelectorAll('.vitamin-preview-code__label').forEach((label) => {
    if (!label.textContent.trim() || label.textContent.trim() === 'HTML') label.textContent = 'HTML 示例';
  });
  document.querySelectorAll('.vitamin-checkbox-demo__matrix .vitamin-preview-code pre, .vitamin-switch-demo__matrix .vitamin-preview-code pre').forEach((code) => {
    code.tabIndex = 0;
    code.setAttribute('aria-label', 'HTML 示例代码，可横向滚动');
    code.previousElementSibling.textContent = 'HTML · 横向滚动';
    code.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
        code.scrollLeft += event.key === 'ArrowLeft' ? -32 : 32;
        event.preventDefault();
      }
    });
  });
})();
