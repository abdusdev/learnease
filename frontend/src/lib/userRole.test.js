import test from 'node:test';
import assert from 'node:assert/strict';
import { saveUserRole, userRole } from './userRole.js';

test('roles are explicit preferences and updates preserve other metadata', async () => {
  assert.equal(userRole(null), null);
  assert.equal(userRole({ unsafeMetadata: { role: 'admin' } }), null);
  const user = { unsafeMetadata: { role: 'student', other: true }, update: async value => value };
  assert.equal(userRole(user), 'student');
  assert.deepEqual(await saveUserRole(user, 'teacher'), { unsafeMetadata: { role: 'teacher', other: true } });
  await assert.rejects(saveUserRole(user, 'admin'));
  user.update = async () => { throw new Error('offline'); };
  await assert.rejects(saveUserRole(user, 'teacher'));
});
