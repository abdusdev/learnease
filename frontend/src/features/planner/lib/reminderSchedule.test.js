import test from 'node:test';
import assert from 'node:assert/strict';
import { claimReminder, readReminderSetting, reminderSlots } from './reminderSchedule.js';
test('reminders use each real weekly slot and ten-minute local deadlines', () => {
  const now = new Date(2026, 11, 14, 11, 40);
  const slots = reminderSlots([{ _id: 'a', day: 'Monday', time: '12:00', subject: 'One' }, { _id: 'b', day: 'Monday', time: '12:00', subject: 'Two' }, { _id: 'bad', day: 'Monday', time: '25:00' }], now);
  assert.equal(slots.length, 2); assert.equal(slots[0].due, new Date(2026, 11, 14, 11, 50).getTime());
  assert.notEqual(slots[0].key, slots[1].key);
  assert.ok(reminderSlots([{ _id: 'a', day: 'Monday', time: '12:00' }], new Date(2026, 11, 14, 12, 1))[0].date > now);
});
test('reminders are opt-in and deduplicate across refreshes with unavailable-storage fallback', () => {
  const data = new Map(); const storage = { getItem: key => data.get(key), setItem: (key, value) => data.set(key, value) };
  assert.equal(readReminderSetting('a', storage), false);
  data.set('learnease:a:reminders', 'on'); assert.equal(readReminderSetting('a', storage), true); assert.equal(readReminderSetting('b', storage), false);
  assert.equal(claimReminder('a', 'slot:date', new Set(), storage), true);
  assert.equal(claimReminder('a', 'slot:date', new Set(), storage), false);
  const blocked = { getItem: () => { throw Error(); }, setItem: () => { throw Error(); } }; const memory = new Set();
  assert.equal(claimReminder('a', 'slot', memory, blocked), true); assert.equal(claimReminder('a', 'slot', memory, blocked), false);
});
