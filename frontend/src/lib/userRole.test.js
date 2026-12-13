import test from 'node:test';
import assert from 'node:assert/strict';
import { saveUserRole, userRole } from './userRole.js';
test('first role selection preserves other metadata and rejects unknown roles', async () => {
 assert.equal(userRole(null), null);
 assert.equal(userRole({ unsafeMetadata: { role: 'admin' } }), null);
 const user = { unsafeMetadata: { other: true }, update: async value => value };
 assert.deepEqual(await saveUserRole(user, 'teacher'), { unsafeMetadata: { other: true, role: 'teacher' } });
 await assert.rejects(saveUserRole(user, 'admin'));
 await assert.rejects(saveUserRole(null, 'student'));
 user.update = async () => { throw new Error('offline'); };
 await assert.rejects(saveUserRole(user, 'student'), /offline/);
});
test('existing student and teacher roles cannot be changed or overwritten', async () => {
 for (const role of ['student', 'teacher']) {
  let writes = 0;
  const user = { unsafeMetadata: { role, other: true }, update: async () => { writes++; } };
  assert.equal(userRole(user), role);
  for (const next of ['student', 'teacher']) await assert.rejects(saveUserRole(user, next), /cannot be changed/);
  assert.equal(writes, 0);
  assert.equal(user.unsafeMetadata.role, role);
 }
});
