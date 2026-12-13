import assert from 'node:assert/strict';
import test from 'node:test';
import { courses } from '../testFixtures/courses.js';
import { isTeacherCourse, mergeTeacherCourses, availableLearningState } from './courseCatalog.js';
test('catalogue accepts only attributed teacher records and deduplicates updates', () => {
 assert.deepEqual(mergeTeacherCourses([], [{id:'legacy',courseTitle:'Seed'}]), []);
 const updated = { ...courses[0], courseTitle:'Updated' };
 assert.deepEqual(mergeTeacherCourses(courses, [updated, updated]), [updated, courses[1]]);
 assert.deepEqual(mergeTeacherCourses([], []), []);
 for (const createdBy of [undefined, null, '', '  ', false, 42, {}]) assert.equal(isTeacherCourse({createdBy}),false);
 assert.equal(isTeacherCourse(courses[0]), true);
});
test('unavailable progress is omitted from the view without modifying saved records', () => {
 const state = { [courses[0].id]: {quizBest:80}, removed: {quizBest:100} };
 assert.deepEqual(availableLearningState(state,courses),{[courses[0].id]:state[courses[0].id]});
 assert.deepEqual(state.removed,{quizBest:100});
 assert.deepEqual(availableLearningState(state,[]),{});
});
