import test from 'node:test';
import assert from 'node:assert/strict';
import DOMPurify from 'dompurify';
import { courses } from '../testFixtures/courses.js';

test('server catalogue, direct links and publishing preserve database ids and quizzes', async t => {
  // Stub the browser-only sanitizer to isolate transport in Node.
  const original = DOMPurify.sanitize;
  DOMPurify.sanitize = value => String(value);
  t.after(() => { if (original) DOMPurify.sanitize = original; else delete DOMPurify.sanitize; });
  const service = await import('./course.service.js?transport-test');
  let published = { ...courses[0], _id: 'aaaaaaaaaaaaaaaaaaaaaaaa', id: 'ignored-client-id' };
  let mode = 'empty';
  t.mock.method(globalThis, 'fetch', async (url, options) => {
    if (mode === 'offline') throw new Error('Private network detail');
    if (options.method === 'POST') return Response.json(published, { status: 201 });
    if (new URL(url).pathname === '/courses') return Response.json(mode === 'empty' ? [] : [published, { id: 'legacy-seed' }]);
    return mode === 'missing' ? Response.json({ message: 'Missing' }, { status: 404 }) : Response.json(published);
  });
  await service.refreshCourses(true);
  assert.deepEqual(service.getCourses(), []);
  mode = 'loaded'; await service.refreshCourses(true);
  assert.equal(service.getCourses().length, 1);
  const saved = service.getCourse(published._id);
  assert.equal(saved.id, published._id);
  assert.deepEqual(saved.quiz, published.quiz);
  mode = 'offline'; await service.refreshCourses(true);
  assert.match(service.getCourseSnapshot().error, /could not be loaded/);
  assert.equal(service.getCourses().length, 1);
  mode = 'empty'; await service.refreshCourses(true);
  assert.deepEqual(service.getCourses(), []);
  mode = 'loaded'; await service.loadCourse(published._id);
  assert.equal(service.getCourse(published._id).quiz.length, 5);
  mode = 'missing'; await service.loadCourse('missing');
  assert.equal(service.getCourseSnapshot().courseErrors.missing, 'Course not found.');
  published = { ...published, quiz: undefined }; mode = 'loaded';
  await service.loadCourse(published._id, true);
  assert.deepEqual(service.getCourse(published._id).quiz, []);
  published = { ...published, quiz: courses[0].quiz };
  const result = await service.publishCourse(courses[0]);
  assert.equal(result.id, published._id);
  assert.deepEqual(result.quiz, published.quiz);
  assert.equal(service.getCourses().length, 1);
});
