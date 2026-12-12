import test from 'node:test';
import assert from 'node:assert/strict';
import { lessonShortcut, shortcutsEnabled } from './lessonShortcuts.js';
test('player shortcuts ignore typing, controls, modifiers, repeats and dialogs', () => {
  for (const [key, action] of [['n', 'next'], ['p', 'previous'], ['c', 'complete']]) assert.equal(lessonShortcut({ key }), action);
  for (const flag of ['defaultPrevented', 'repeat', 'isComposing', 'ctrlKey', 'altKey', 'metaKey', 'shiftKey']) assert.equal(lessonShortcut({ key: 'n', [flag]: true }), null);
  assert.equal(lessonShortcut({ key: 'n', target: { closest: () => ({}) } }), null);
  assert.equal(lessonShortcut({ key: 'n' }, true), null);
  assert.equal(shortcutsEnabled('a', { getItem: () => 'off' }), false);
  assert.equal(shortcutsEnabled('a', { getItem: () => { throw Error(); } }), true);
});
