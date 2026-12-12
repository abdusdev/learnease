export const TEXT_SIZE_KEY = 'learnease:text-size';
export const textSizes = { small: '87.5%', normal: '100%', large: '112.5%' };
export function readTextSize(storage) {
  try { const value = (storage || globalThis.localStorage).getItem(TEXT_SIZE_KEY); return Object.hasOwn(textSizes, value) ? value : 'normal'; } catch { return 'normal'; }
}
export function applyTextSize(value, root) { root.style.fontSize = textSizes[value] || textSizes.normal; }
