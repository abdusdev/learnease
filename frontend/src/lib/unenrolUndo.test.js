import test from 'node:test';
import assert from 'node:assert/strict';
import { createDeletionQueue } from './deletionQueue.js';
import { courses } from '../testFixtures/courses.js';
import { enrol, getState, markComplete, saveQuiz, unenrol } from './learningStore.js';

test('leaving retains exact learning until expiry and Undo cancels its write', async () => {
  const data = new Map(); const storage = { getItem: key => data.get(key) || null, setItem: (key, value) => data.set(key, value) };
  const course = courses[0]; const options = { storage, course };
  enrol('undo-owner', course.id, options); markComplete('undo-owner', course.id, course.courseContent[0].chapterContent[0].lectureId, options); saveQuiz('undo-owner', course.id, 80, options);
  const before = getState('undo-owner', storage); let callback; let clock = 0;
  const queue = createDeletionQueue({ getOwner: () => 'undo-owner', now: () => clock, schedule: fn => { callback = fn; return 1; }, cancel: () => {}, remove: () => { assert.equal(unenrol('undo-owner', course.id, options).ok, true); } });
  const stage = () => queue.stage({ ownerId: 'undo-owner', resource: 'learning', record: { _id: course.id }, label: course.courseTitle });
  assert.equal(stage(), true); const entry = queue.getSnapshot()[0];
  assert.deepEqual(getState('undo-owner', storage), before);
  clock = 4999; assert.equal(queue.undo(entry.key, entry.toastId), true); await callback();
  assert.deepEqual(getState('undo-owner', storage), before);
  assert.equal(stage(), true); clock = 10000; await callback(); await Promise.resolve();
  assert.equal(getState('undo-owner', storage)[course.id], undefined);
});
