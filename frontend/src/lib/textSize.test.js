import test from 'node:test';
import assert from 'node:assert/strict';
import { applyTextSize, readTextSize } from './textSize.js';
test('text size handles missing, corrupt and unavailable storage', () => {
  assert.equal(readTextSize({ getItem: () => 'large' }), 'large');
  assert.equal(readTextSize({ getItem: () => '999px' }), 'normal');
  assert.equal(readTextSize({ getItem: () => { throw Error(); } }), 'normal');
  const root = { style: {} }; applyTextSize('large', root); assert.equal(root.style.fontSize, '112.5%');
});
