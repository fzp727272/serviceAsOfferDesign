const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const base = path.join(__dirname, '..');
const context = vm.createContext({URL, window: {}, document: {}});
vm.runInContext(fs.readFileSync(path.join(base, 'booking-fixtures.js'), 'utf8'), context);
vm.runInContext(fs.readFileSync(path.join(base, 'components/store-time-picker.js'), 'utf8'), context);
const row = vm.runInContext('bookingPreviewFixtures.shanghai["sh-yangpu"][0]', context);
const slotStatus = vm.runInContext('bookingSlotStatus', context);
const {normalize} = context.window.StoreTimePicker;

assert.equal(row.slots[0], '10:00');
assert.equal(row.slots[1], '10:30');
assert.equal(slotStatus(row, '10:30'), 'full');
assert.equal(slotStatus(row, '10:00'), 'insufficient');
assert.equal(slotStatus(row, '10:00', 30), 'available');
assert.equal(slotStatus(row, '11:00'), 'available');
assert.equal(slotStatus(row, '21:30'), 'insufficient');
assert.equal(slotStatus(row, '21:30', 30), 'available');
assert.equal(slotStatus(row, '11:00', 211), 'insufficient');
assert.equal(normalize({date: '2026-11-03', time: '10:30'}).time, '');
assert.equal(normalize({date: '2026-11-03', time: '10:00'}).time, '');
assert.equal(normalize({date: '2026-11-03', time: '11:00'}).time, '11:00');
assert.equal(normalize({date: '2026-11-03', time: '10:00'}, 30).time, '10:00');
