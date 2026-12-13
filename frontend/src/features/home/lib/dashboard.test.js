import test from 'node:test';
import assert from 'node:assert/strict';
import { dashboardCourses } from './dashboard.js';
import { courses } from '../../../testFixtures/courses.js';
test('dashboard uses saved activity for resume order and excludes unavailable outlines without inventing totals', () => {
  const record = { enrolledAt: '2026-12-12T00:00:00Z', completedLectureIds: [], lastLectureId: null, quizBest: null, certificateIssuedAt: null, activityDates: [] };
  const state = { [courses[0].id]: record, [courses[1].id]: { ...record, lastActivity: { lectureId: courses[1].courseContent[0].chapterContent[0].lectureId, at: '2026-12-13T00:00:00Z' } }, missing: record };
  const result = dashboardCourses(state, courses);
  assert.equal(result.length, 2); assert.equal(result[0].course.id, courses[1].id);
  assert.equal(result[0].progress.completed, 0); assert.equal(result[0].progress.percent, 0);
  assert.ok(result[0].path.startsWith(`/learn/${courses[1].id}/`));
  assert.deepEqual(dashboardCourses({}, courses), []);
});
