import { nextStudySlot } from '../../home/lib/upcoming.js';
export const reminderKey = userId => `learnease:${userId}:reminders`;
export function readReminderSetting(userId, storage) {
  try { return (storage || globalThis.localStorage).getItem(reminderKey(userId)) === 'on'; } catch { return false; }
}
export function reminderSlots(entries, now = new Date()) {
  return entries.flatMap(entry => {
    const slot = nextStudySlot([entry], now);
    if (!slot) return [];
    return [{ ...slot, due: slot.date.getTime() - 600000, key: `${slot._id}:${slot.date.getTime()}` }];
  }).sort((a, b) => a.due - b.due);
}
export function claimReminder(userId, key, memory, storage) {
  let sent = {};
  try { sent = JSON.parse((storage || globalThis.localStorage).getItem(`${reminderKey(userId)}:sent`) || '{}'); if (!sent || typeof sent !== 'object' || Array.isArray(sent)) sent = {}; } catch { /* In-memory dedup still applies. */ }
  if (memory.has(key) || Object.hasOwn(sent, key)) return false;
  memory.add(key); sent[key] = Date.now();
  try { (storage || globalThis.localStorage).setItem(`${reminderKey(userId)}:sent`, JSON.stringify(Object.fromEntries(Object.entries(sent).slice(-100)))); } catch { /* Current visit remains functional. */ }
  return true;
}
