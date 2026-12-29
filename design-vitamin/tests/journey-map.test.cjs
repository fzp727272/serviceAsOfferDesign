const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const base = path.join(__dirname, '..');
const window = {};
vm.runInNewContext(fs.readFileSync(path.join(base, 'journey-map.js'), 'utf8'), {
  window, document: {querySelector() { return null; }},
});
const {groups, entryPaths, repairVersions} = window.ServiceJourneyMap;
assert.deepEqual(Array.from(groups, group => group.title), ['发现与购买', '预约服务', '到店与完成', '取消订单与退款', '权益、维修与其他入口']);
assert.equal(entryPaths.length, 5);
const nodes = groups.flatMap(group => group.pages);
assert.equal(new Set(nodes.map(node => node.id)).size, nodes.length);
for (const node of nodes) {
  assert.ok(node.title && node.description && node.href && node.page, node.id);
  assert.ok(fs.existsSync(path.join(base, node.page)), `${node.id} page exists`);
  assert.equal(node.href.split('?')[0], node.page, `${node.id} destination matches page`);
}
assert.equal(repairVersions.ai.href, '04-repair-request2.html');
assert.equal(repairVersions.form.href, '04-repair-request.html');
for (const file of ['index.html', ...new Set(nodes.map(node => node.page))]) {
  const html = fs.readFileSync(path.join(base, file), 'utf8');
  const map = html.indexOf('src="journey-map.js?');
  const journey = Math.max(html.indexOf('src="service-journey.js?'), html.indexOf('src="journey-panel-init.js?'));
  assert.ok(map >= 0 && journey > map, `${file} loads map before journey logic`);
  assert.match(html, /href="journey-panel\.css\?/);
}
const links = ['select-booking', 'booking-created', 'queued', 'active', 'completed', 'cancel-appointment', 'cancel-order', 'refund-progress', 'unpaid-order'].map(id => ({
  dataset: {journeyId: id},
  attributes: {},
  parent: {open: false},
  setAttribute(name, value) { this.attributes[name] = value; },
  removeAttribute(name) { delete this.attributes[name]; },
  closest() { return this.parent; },
}));
const title = {}, description = {};
const location = {pathname: '/10-service-order-detail.html', search: ''};
const panelWindow = {};
vm.runInNewContext(fs.readFileSync(path.join(base, 'journey-map.js'), 'utf8'), {
  window: panelWindow, location, URLSearchParams,
  document: {
    querySelector(selector) {
      if (selector.includes('current-title')) return title;
      if (selector.includes('current-description')) return description;
      return null;
    },
    querySelectorAll() { return links; },
  },
});
for (const [query, expected] of [
  ['?selectBooking=1', 'select-booking'],
  ['?demoState=unpaid&booking=created', 'unpaid-order'],
  ['?booking=created', 'booking-created'],
  ['?demoState=queued', 'queued'],
  ['?demoState=active&checkin=done', 'active'],
  ['?serviceState=active', 'active'],
  ['?serviceState=active&checkin=done', 'queued'],
  ['?demoState=completed&checkin=done', 'completed'],
  ['?booking=cancelled', 'cancel-appointment'],
  ['?demoState=cancelled&paymentState=paid&refundState=pending', 'refund-progress'],
  ['?demoState=cancelled&paymentState=paid&refundState=processing', 'refund-progress'],
  ['?demoState=cancelled&paymentState=paid', 'cancel-order'],
  ['?demoState=pending', null],
]) {
  location.search = query;
  panelWindow.ServiceJourneyMap.updatePanelCurrent();
  assert.deepEqual(links.filter(link => link.attributes['aria-current']).map(link => link.dataset.journeyId), expected ? [expected] : [], query);
}
assert.equal(title.textContent, '服务单详情');
assert.equal(links.find(link => link.dataset.journeyId === 'unpaid-order').parent.open, true);
console.log('Journey map: groups, destinations and page integration passed.');