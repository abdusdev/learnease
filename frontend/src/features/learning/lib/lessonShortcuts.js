export const shortcutKey = userId => `learnease:${userId}:lesson-shortcuts`;
export function shortcutsEnabled(userId, storage) { try { return (storage || globalThis.localStorage).getItem(shortcutKey(userId)) !== 'off'; } catch { return true; } }
export function lessonShortcut(event, modalOpen = false) {
  if (modalOpen || event.defaultPrevented || event.repeat || event.isComposing || event.ctrlKey || event.altKey || event.metaKey || event.shiftKey) return null;
  if (event.target?.closest?.('input, textarea, select, button, a, summary, [contenteditable]:not([contenteditable="false"]), [role="textbox"], [role="menu"], [role="dialog"]')) return null;
  return ({ n: 'next', p: 'previous', c: 'complete' })[event.key.toLowerCase()] || null;
}
