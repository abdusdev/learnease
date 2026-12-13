import test from 'node:test';
import assert from 'node:assert/strict';
import { courses } from '../../../testFixtures/courses.js';
import { draftToCourse, moveLesson, newCourseDraft, validateCourseDraft } from './courseDraft.js';

test('course drafts reject broken lessons and unsafe images before preview', () => {
  const draft = newCourseDraft();
  assert.ok(validateCourseDraft(draft).title);
  Object.assign(draft, { title: 'Learn JS', description: 'A coding course.', image: 'javascript:alert(1)' });
  Object.assign(draft.lessons[0], { chapter: 'Start', title: 'Basics', url: 'https://example.com/watch?v=PkZNo7MFNFg', minutes: '-2' });
  assert.ok(validateCourseDraft(draft)['0.url']);
  assert.ok(validateCourseDraft(draft)['0.minutes']);
  assert.ok(validateCourseDraft(draft).image);
  draft.quiz = structuredClone(courses[0].quiz); draft.image = 'https://example.com/course.jpg'; draft.lessons[0].url = 'https://youtu.be/PkZNo7MFNFg'; draft.lessons[0].minutes = '2.5';
  assert.deepEqual(validateCourseDraft(draft), {});
  const course = draftToCourse(draft, { id: 'teacher-1', fullName: 'Teacher' });
  assert.equal(course.courseContent[0].chapterContent[0].durationSeconds, 150);
  assert.equal(course.createdBy, 'teacher-1');
  assert.equal(course.courseContent[0].chapterContent[0].lectureId, draft.lessons[0].id);
  draft.lessons = []; assert.ok(validateCourseDraft(draft).lessons);
});

test('reordering keeps lesson identities and explicit chapter order', () => {
  const lessons = [{ id: 'a', chapter: 'One' }, { id: 'b', chapter: 'Two' }];
  assert.deepEqual(moveLesson(lessons, 1, -1).map(item => item.id), ['b', 'a']);
  assert.equal(moveLesson(lessons, 0, -1), lessons);
  assert.deepEqual(lessons.map(item => item.id), ['a', 'b']);
});
