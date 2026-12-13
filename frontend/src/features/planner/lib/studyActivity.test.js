import assert from "node:assert/strict";
import test from "node:test";
import { studyActivity } from "./studyActivity.js";
import { enrol, getLearningSnapshot, getState, markComplete, setLast, unmark } from "../../../lib/learningStore.js";
import { courses } from "../../../testFixtures/courses.js";

const memory = () => { const values = new Map(); return { getItem: (key) => values.get(key) ?? null, setItem: (key, value) => values.set(key, value) }; };
test("opening the same lesson on a new local day records activity without completion; metadata and failures are scoped", () => {
  const storage = memory(), course = courses[0], lessonId = course.courseContent[0].chapterContent[0].lectureId;
  const first = { storage, course, now: new Date(2026, 11, 11, 23, 59) };
  enrol("activity-a", course.id, first);
  assert.equal(setLast("activity-a", course.id, lessonId, first).ok, true);
  const second = { storage, course, now: new Date(2026, 11, 12, 0, 1) };
  setLast("activity-a", course.id, lessonId, second);
  const record = getState("activity-a", storage)[course.id];
  assert.deepEqual(record.activityDates, ["2026-12-11", "2026-12-12"]);
  assert.deepEqual(record.completedLectureIds, []);
  assert.equal(record.lastActivity.lectureId, lessonId);
  assert.equal(record.lastActivity.at, second.now.toISOString());
  const snapshot = getLearningSnapshot("activity-a", storage);
  assert.equal(setLast("activity-a", course.id, lessonId, second).ok, true);
  assert.equal(getLearningSnapshot("activity-a", storage), snapshot);
  markComplete("activity-a", course.id, lessonId, second); unmark("activity-a", course.id, lessonId, second);
  assert.deepEqual(getState("activity-a", storage)[course.id].activityDates, record.activityDates);
  assert.deepEqual(getState("activity-b", storage), {});
  assert.equal(setLast("activity-a", course.id, "invalid", second).ok, false);
  const full = { getItem: storage.getItem, setItem: () => { throw new Error("Internal quota details"); } };
  assert.equal(setLast("activity-a", course.id, lessonId, { storage: full, course, now: new Date(2026, 11, 13) }).ok, false);
  assert.deepEqual(getState("activity-a", storage)[course.id].activityDates, record.activityDates);
});

test("seven-day totals deduplicate courses/days, streaks allow yesterday, and unavailable courses retain history", () => {
  const now = new Date(2026, 11, 12, 12);
  const state = { java: { activityDates: ["2026-12-10", "2026-12-11", "2026-12-11"], lastActivity: { lectureId: "missing", at: new Date(2026, 11, 11).toISOString() } }, python: { activityDates: ["2026-12-11", "2026-12-20"] } };
  const activity = studyActivity(state, [], now);
  assert.equal(activity.days[0].key, "2026-12-06");
  assert.equal(activity.days[6].key, "2026-12-12");
  assert.equal(activity.activeDays, 2); assert.equal(activity.streak, 2);
  assert.deepEqual(activity.summaries.map((item) => item.studyDays), [2, 1]);
  assert.equal(activity.lastLesson.lesson, undefined);
  assert.equal(studyActivity(state, [], new Date(2026, 11, 13, 12)).streak, 0);
  assert.equal(studyActivity({}, courses, now).lastLesson, null);
});
