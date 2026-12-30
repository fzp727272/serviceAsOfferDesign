const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const source = fs.readFileSync(path.join(__dirname, '../service-journey.js'), 'utf8');
const mapSource = fs.readFileSync(path.join(__dirname, '../journey-map.js'), 'utf8');
const priceSource = fs.readFileSync(path.join(__dirname, '../components/price-display.js'), 'utf8');
const cancellationSource = fs.readFileSync(path.join(__dirname, '../order-cancellation.js'), 'utf8');

function setup(page, query = '', selection = null, rows = [], savedCancellation = null) {
  const listeners = {};
  const opened = [];
  const navigations = [];
  const elements = new Map();
  function element(key = '') {
    if (!elements.has(key)) {
      const node = {
        dataset: {}, hidden: false, href: '', textContent: '', innerHTML: '',
        attributes: {},
        classList: {add() {}, toggle() {}},
        setAttribute(name, value) { this.attributes[name] = value; }, toggleAttribute() {}, removeAttribute() {},
        addEventListener(type, callback) { this.listeners ||= {}; this.listeners[type] = callback; },
        append() {}, prepend() {}, after() {}, before() {}, replaceChildren(...children) { this.children = children; },
        insertAdjacentElement() {}, closest() { return this; },
        querySelector(selector) { return element(`${key} ${selector}`); },
        querySelectorAll(selector) {
          if (selector === '.page-row, .rows > .row') return rows;
          return ['#order-payment-method', '#order-status-heading', '#cancel-actor', '#cancel-time', '#refund-status', '#refund-cancel-event', '#refund-time', '#refund-processing-time', '#refund-initiation-time', '#refund-note'].includes(selector)
            ? [element(`${key} ${selector}`)] : [];
        },
        showModal() { this.open = true; }, close() { this.open = false; },
        focus() { this.focused = true; },
      };
      if (key.endsWith(' #refund-history-popup')) {
        node.open = function () { this.isOpen = true; };
        node.close = function () { this.isOpen = false; };
      }
      if (key.endsWith(' #order-timeline')) {
        node.children = Array.from({ length: 5 }, (_, index) => element(`${key} > ${index}`));
      }
      elements.set(key, node);
    }
    return elements.get(key);
  }
  let current = new URL(`http://localhost/prototype/${page}${query}`);
  const location = {
    get href() { return current.href; },
    get pathname() { return current.pathname; },
    get search() { return current.search; },
    get origin() { return current.origin; },
    assign(value) { navigations.push({method: 'assign', url: new URL(value)}); },
    replace(value) { navigations.push({method: 'replace', url: new URL(value)}); },
  };
  const document = {
    body: element('body'), head: element('head'), activeElement: element('active'),
    createElement(tag) { return element(`created-${tag}-${elements.size}`); },
    addEventListener(type, callback) { (listeners[type] ||= []).push(callback); },
    querySelector(selector) {
      if (selector.startsWith('aside.annotation')) return null;
      if (selector.startsWith('[data-booking-preview]')) return null;
      return element(selector);
    },
    querySelectorAll() { return []; },
  };
  const StoreTimePicker = {async open(options) { opened.push(options); return selection; }};
  const window = {StoreTimePicker, clearTimeout() {}, setTimeout() {}};
  const history = {replaceState(_state, _title, url) { current = new URL(url, current); }};
  const localStorage = {
    getItem(key) {
      return key === 'service-order-cancellations-v1' && savedCancellation
        ? JSON.stringify({[savedCancellation.order]: savedCancellation}) : null;
    },
    setItem() {},
  };
  const context = {document, location, window, history, localStorage, StoreTimePicker, URL, URLSearchParams, console, setTimeout() {}, navigator: {}};
  // The fake document has no index board; only the shared data is needed here.
  const querySelector = document.querySelector;
  document.querySelector = selector => selector === '[data-journey-board]' || selector === '[data-entry-paths]' ? null : querySelector(selector);
  vm.runInNewContext(mapSource, context);
  vm.runInNewContext(priceSource, context);
  vm.runInNewContext(cancellationSource, context);
  vm.runInNewContext(source, context);
  return {
    opened, navigations, location, element, window,
    click(href, inJourney = false) {
      const link = {href: new URL(href, location.href).href, closest(selector) { return inJourney && selector === '.journey-navigation' ? {} : null; }};
      let prevented = false;
      let stopped = false;
      const event = {target: {closest() { return link; }}, preventDefault() { prevented = true; }, stopImmediatePropagation() { stopped = true; }};
      for (const listener of listeners.click || []) {
        listener(event);
        if (stopped) break;
      }
      return {prevented, stopped, link};
    },
  };
}

async function flush() { await new Promise(resolve => setImmediate(resolve)); }

async function main() {
  const sidebar = setup('10-service-order-detail.html', '?demoState=booked&booking=created');
  const sidebarClick = sidebar.click('10-service-order-detail.html?selectBooking=1', true);
  assert.equal(sidebarClick.prevented, false, 'journey links navigate to their own example state');
  assert.equal(sidebar.opened.length, 0, 'journey links do not open a picker using the current order state');
  for (const [state, icon] of Object.entries({
    unpaid: 'payment', pending: 'pending', booked: 'map-pin', queued: 'time',
    'booking-cancelled': 'cancel', 'booking-expired': 'overdue', active: 'refresh',
    completed: 'completed', cancelled: 'cancel', 'payment-unknown': 'attention', 'booking-unknown': 'attention',
    invalid: 'pending',
  })) {
    const app = setup('10-service-order-detail.html', `?demoState=${state}`);
    assert.equal(app.element('.artboard, .page-artboard, .device, .phone .order-status-symbol vitamin-icon').attributes.name, icon, `${state}: status icon`);
  }
  const root = '.artboard, .page-artboard, .device, .phone';
  for (const [query, visible] of [
    ['demoState=unpaid', true],
    ['demoState=pending', true],
    ['demoState=booked&paymentState=paid&booking=created', false],
    ['demoState=booked&context=benefit', false],
    ['demoState=booking-cancelled', true],
    ['demoState=booking-expired', true],
    ['demoState=queued', false],
    ['demoState=active', false],
    ['demoState=queued&actor=store', false],
    ['demoState=active&actor=store', false],
    ['demoState=completed&actor=store', false],
    ['demoState=pending&checkin=done', false],
    ['demoState=payment-unknown', false],
  ]) {
    const app = setup('10-service-order-detail.html', `?${query}`);
    assert.equal(app.element(`${root} #order-cancel-action`).hidden, !visible, `${query}: cancellation visibility`);
  }
  for (const state of ['queued', 'active']) {
    const app = setup('10-service-order-detail.html', `?demoState=${state}`);
    const message = app.element(`${root} #order-status-message`);
    assert.equal(message.hidden, true, `${state}: no cancellation notice`);
    assert.equal(message.textContent, '', `${state}: cancellation notice removed`);
  }
  const bookingUnknown = setup('10-service-order-detail.html', '?demoState=booking-unknown');
  assert.match(bookingUnknown.element(`${root} #order-status-message`).textContent, /预约结果/);
  const storeCancelled = setup('10-service-order-detail.html', '?demoState=cancelled&paymentState=paid&cancelSource=store');
  assert.equal(storeCancelled.element(`${root} #order-status-heading`).textContent, '门店已取消订单');
  assert.equal(storeCancelled.element(`${root} #cancel-actor`).textContent, '门店');
  assert.equal(storeCancelled.element(`${root} #order-cancel-action`).hidden, true);
  assert.equal(storeCancelled.element(`${root} #refund-cancel-event`).textContent, '门店已取消订单');
  for (const [query, label, visible, paid, status] of [
    ['demoState=pending', '无需退款', false, false, 'none'],
    ['demoState=cancelled&paymentState=paid&refundState=pending', '退款处理中', true, true, 'processing'],
    ['demoState=cancelled&paymentState=paid&refundState=processing', '退款处理中', true, true, 'processing'],
    ['demoState=cancelled&paymentState=paid&refundState=succeeded', '退款成功', true, true, 'succeeded'],
    ['demoState=cancelled&paymentState=paid&refundState=failed', '退款异常', true, true, 'failed'],
    ['demoState=cancelled', '无需退款', true, false, 'none'],
    ['demoState=cancelled&context=benefit', '无需退款', true, false, 'none'],
  ]) {
    const app = setup('10-service-order-detail.html', `?${query}`);
    const entry = app.element(`${root} #refund-entry`);
    assert.equal(app.element(`${root} #refund-entry-row`).hidden, !visible, `${query}: refund entry visibility`);
    assert.equal(entry.attributes.label, label, `${query}: entry status`);
    assert.equal(entry.attributes['aria-label'], `查看退款记录，${label}`, `${query}: accessible entry`);
    assert.equal(app.element(`${root} #refund-entry-row`).dataset.status, status, `${query}: entry color state`);
    assert.equal(app.element(`${root} #refund-history-popup`).dataset.status, status, `${query}: popup color state`);
    const timelineLabel = status === 'failed' ? '退款异常，请联系门店' : label;
    assert.equal(app.element(`${root} #refund-status`).textContent, timelineLabel, `${query}: popup status`);
    assert.equal(app.element(`${root} #refund-time-row`).hidden, !paid, `${query}: refund time visibility`);
    assert.equal(app.element(`${root} #refund-processing-event`).hidden, !['succeeded', 'failed'].includes(status), `${query}: processing history`);
    assert.equal(app.element(`${root} #refund-initiation-event`).hidden, !paid, `${query}: initiation history`);
    assert.equal(app.element(`${root} #refund-note`).hidden, status === 'succeeded', `${query}: success note hidden`);
    if (paid) {
      assert.match(app.element(`${root} #refund-time`).textContent, /示例/, `${query}: mock timestamp`);
      assert.match(app.element(`${root} #refund-processing-time`).textContent, /示例/);
      assert.match(app.element(`${root} #refund-initiation-time`).textContent, /示例/);
      assert.match(app.element(`${root} #cancel-time`).textContent, /示例/);
    }
    assert.equal(app.element(`${root} #refund-amount-row`).hidden, !paid, `${query}: refund amount visibility`);
    assert.equal(app.element(`${root} #refund-channel-row`).hidden, !paid, `${query}: refund channel visibility`);
    if (visible) {
      const popup = app.element(`${root} #refund-history-popup`);
      entry.listeners.click();
      assert.equal(popup.isOpen, true, `${query}: opens popup`);
      assert.equal(app.element(`${root} #refund-history-popup .vitamin-popup__close`).focused, true);
      app.element(`${root} #refund-history-close`).listeners.click();
      assert.equal(popup.isOpen, false, `${query}: closes popup`);
    }
  }
  const saved = setup('10-service-order-detail.html', '?order=saved-order', null, [], {
    order: 'saved-order', paid: true, amount: 199, actor: 'customer',
    time: '2026-12-01 10:00:00', refundState: 'succeeded', refundUpdatedAt: '2026-12-01 11:00:00',
  });
  assert.equal(saved.element(`${root} #cancel-time`).textContent, '2026-12-01 10:00:00');
  assert.equal(saved.element(`${root} #refund-time`).textContent, '2026-12-01 11:00:00');
  assert.equal(saved.element(`${root} #refund-processing-time`).textContent, '2026-12-01 10:00:00（示例）');
  assert.equal(saved.element(`${root} #refund-initiation-time`).textContent, '2026-12-01 10:00:00（示例）');
  const partial = setup('10-service-order-detail.html', '?order=partial-order', null, [], {
    order: 'partial-order', paid: true, amount: 199, actor: 'customer',
    time: '2026-12-01 10:00:00', refundState: 'succeeded',
    refundEvents: [
      {state: 'pending', time: '2026-12-01 10:10:00'},
      {state: 'succeeded', time: '2026-12-01 11:00:00'},
    ],
  });
  assert.equal(partial.element(`${root} #refund-initiation-time`).textContent, '2026-12-01 10:10:00');
  assert.equal(partial.element(`${root} #refund-processing-time`).textContent, '2026-12-01 10:10:00（示例）');
  const legacyRefund = setup('10-service-order-detail.html', '?order=legacy-order', null, [], {
    order: 'legacy-order', paid: true, amount: 199, refundState: 'pending', refundUpdatedAt: '2026-12-01 10:10:00',
  });
  assert.equal(legacyRefund.element(`${root} #refund-entry`).attributes.label, '退款处理中');
  assert.equal(legacyRefund.element(`${root} #refund-time`).textContent, '2026-12-01 10:10:00');
  assert.equal(legacyRefund.element(`${root} #refund-initiation-time`).textContent, '2026-12-01 10:10:00');
  const pendingOrder = setup('10-service-order-detail.html', '?demoState=pending');
  assert.equal(pendingOrder.element(`${root} #order-primary-action`).attributes.label, '去预约');
  assert.equal(new URL(pendingOrder.element(`${root} #order-primary-action`).dataset.destination).searchParams.get('selectBooking'), '1');
  for (const state of ['booked', 'pending', 'queued', 'booking-unknown']) {
    const app = setup('10-service-order-detail.html', `?demoState=${state}`);
    assert.equal(app.element(`${root} #appointment-checkin`).hidden, state !== 'booked', `${state}: check-in visibility`);
  }
  const checkin = setup('10-service-order-detail.html', '?demoState=booked');
  const checkinButton = checkin.element(`${root} #order-checkin-action`);
  checkinButton.listeners.click();
  assert.equal(checkin.element('#scan-demo').open, true);
  checkin.element('#scan-demo-close').listeners.click();
  assert.equal(checkin.element('#scan-demo').open, false);
  assert.equal(new URL(checkin.location.href).searchParams.get('demoState'), 'booked');
  checkinButton.listeners.click();
  checkin.element('#scan-demo-complete').listeners.click();
  assert.equal(checkin.element('#scan-demo').open, false);
  assert.equal(new URL(checkin.location.href).searchParams.get('demoState'), 'queued');
  for (const payment of ['wechat', 'points']) {
    const amount = {id: 'payment-amount', textContent: 'already rendered'};
    const row = {querySelector(selector) { return selector === 'span' ? {textContent: '实付金额'} : amount; }};
    setup('05-payment-result.html', `?price=123.45&payment=${payment}`, null, [row]);
    assert.equal(amount.textContent, 'already rendered', `${payment}: shared journey must not overwrite the payment result`);
  }
  const legacyPoints = setup('10-service-order-detail.html', '?demoState=queued&payment=points&price=123.45');
  assert.equal(legacyPoints.element(`${root} #order-payment-method`).textContent, '微信支付');
  assert.equal(legacyPoints.element(`${root} #order-amount`).children[0].attributes.price, '123.45');
  const benefit = setup('10-service-order-detail.html', '?context=benefit&payment=points&price=123.45');
  assert.equal(benefit.element(`${root} #order-payment-method`).textContent, '权益兑换');
  for (const page of ['index.html', '03-benefit-detail.html', '10-service-order-detail.html']) {
    const app = setup(page, '?name=原服务&order=SO-1&paymentState=paid');
    const click = app.click('10-service-order-detail.html?selectBooking=1&name=目标服务&context=benefit&sourceOrder=810263');
    await flush();
    assert.equal(click.prevented, true, `${page}: booking link must be intercepted`);
    assert.equal(app.opened.length, 1, `${page}: opens on the current page`);
    assert.equal(app.opened[0].value.name, '目标服务');
    assert.equal(app.opened[0].value.order, 'SO-1');
    assert.equal(app.opened[0].value.sourceOrder, '810263');
    assert.equal(app.opened[0].trigger, click.link);
  }
  for (const page of ['06-store-selection.html', '07-date-time-selection.html']) {
    const app = setup('index.html', '?order=SO-2');
    assert.equal(app.click(`${page}?context=repair`).prevented, true);
    await flush();
    assert.equal(app.opened[0].value.order, 'SO-2');
    assert.equal(app.opened[0].value.context, 'repair');
    const redirect = setup(page, '?order=SO-2&context=repair');
    assert.equal(redirect.navigations[0].url.pathname, '/prototype/10-service-order-detail.html');
    assert.equal(redirect.navigations[0].url.searchParams.get('selectBooking'), '1');
    assert.equal(redirect.navigations[0].url.searchParams.get('order'), 'SO-2');
  }
  for (const [page, expected] of [
    ['06-appointment-result.html', {booking: 'created'}],
    ['07-appointment-detail-cancel.html', {booking: 'created'}],
    ['08-reschedule-review.html', {notice: 'reschedule-unavailable', booking: 'created'}],
    ['11-service-cancel-review.html', {change: 'cancel', paymentState: 'unpaid'}],
  ]) {
    const app = setup(page, '?order=SO-2');
    const url = app.navigations[0].url;
    assert.equal(url.pathname, '/prototype/10-service-order-detail.html');
    assert.equal(url.searchParams.get('order'), 'SO-2');
    for (const [key, value] of Object.entries(expected)) assert.equal(url.searchParams.get(key), value);
  }
  const reschedule = setup('06-store-selection.html', '?reschedule=1&oldCity=beijing&oldStore=旧门店&oldDate=2026-11-04&oldTime=10:30');
  assert.equal(reschedule.navigations[0].url.searchParams.get('notice'), 'reschedule-unavailable');
  assert.equal(reschedule.navigations[0].url.searchParams.get('store'), '旧门店');
  assert.equal(reschedule.navigations[0].url.searchParams.has('selectBooking'), false);
  const blockedCases = ['paymentState=unpaid', 'paymentState=unknown', 'booking=created', 'booking=unknown', 'bookingResult=created', 'bookingResult=unknown', 'checkin=done', 'serviceState=active', 'reschedule=1', 'demoState=booked', 'demoState=cancelled'];
  for (const query of blockedCases) {
    const app = setup('index.html', `?${query}`);
    app.click('10-service-order-detail.html?selectBooking=1');
    await flush();
    assert.equal(app.opened.length, 0, `booking must be blocked for ${query}`);
  }
  const auto = setup('10-service-order-detail.html', '?selectBooking=1&context=benefit&order=SO-3&sourceOrder=810263');
  await flush();
  assert.equal(auto.opened.length, 1, 'direct order navigation opens picker');
  assert.equal(auto.opened[0].value.sourceOrder, '810263');
  assert.equal(new URL(auto.location.href).searchParams.has('selectBooking'), false);
  const blockedAuto = setup('10-service-order-detail.html', '?selectBooking=1&demoState=unpaid');
  await flush();
  assert.equal(blockedAuto.opened.length, 0, 'rendering must not override original eligibility');
  const repair = setup('04-repair-request.html', '', {city: 'shanghai', store: '测试门店', date: '2026-11-04', time: '10:30'});
  repair.click('10-service-order-detail.html?selectBooking=1&context=repair');
  await flush();
  assert.equal(repair.opened[0].mode, 'preview', 'repair only previews store availability');
  assert.equal(repair.navigations.length, 0, 'repair preview must not create an appointment');
  const submit = setup('index.html', '?order=SO-4&context=benefit', {city: 'shanghai', store: '测试门店', date: '2026-11-04', time: '10:30', bookingResult: 'created'});
  submit.click('10-service-order-detail.html?selectBooking=1&sourceOrder=810263');
  await flush();
  const destination = submit.navigations[0].url;
  assert.equal(destination.pathname, '/prototype/10-service-order-detail.html');
  assert.equal(destination.searchParams.get('order'), 'SO-4');
  assert.equal(destination.searchParams.get('sourceOrder'), '810263');
  assert.equal(destination.searchParams.get('booking'), 'created');
  assert.equal(destination.searchParams.has('selectBooking'), false);
  assert.equal(destination.searchParams.has('paymentState'), false);
  console.log('Service journey: booking routes, context, eligibility and automatic opening passed.');
}
main().catch(error => { console.error(error); process.exitCode = 1; });
