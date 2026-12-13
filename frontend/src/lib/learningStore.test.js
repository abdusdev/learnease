import assert from "node:assert/strict";
import test from "node:test";
import { readRecentCourse, rememberCourse } from "./learningStore.js";
import { enrol, getLearningSnapshot, getState, learningKey, markComplete, nextLecture, progressPercent, progressSummary, saveQuiz, setLast, unmark } from "./learningStore.js";
import { courses } from "../testFixtures/courses.js";
import { unenrol } from './learningStore.js';

function memoryStorage() {
  const values = new Map();
  return { values, getItem: (key) => values.get(key) ?? null, setItem: (key, value) => values.set(key, String(value)) };
}

test('unenrol removes only the chosen course and failed saves retain exact progress', () => {
  const storage = memoryStorage(); const options = { storage, course: courses[0] };
  enrol('leave-owner', courses[0].id, options); enrol('leave-owner', courses[1].id, { ...options, course: courses[1] });
  markComplete('leave-owner', courses[0].id, courses[0].courseContent[0].chapterContent[0].lectureId, options);
  saveQuiz('leave-owner', courses[0].id, 80, options);
  const before = getState('leave-owner', storage);
  const blocked = { getItem: storage.getItem, setItem: () => { throw Error(); } };
  assert.equal(unenrol('leave-owner', courses[0].id, { storage: blocked }).ok, false);
  assert.deepEqual(getState('leave-owner', storage), before);
  assert.equal(unenrol('leave-owner', courses[0].id, options).ok, true);
  assert.equal(getState('leave-owner', storage)[courses[0].id], undefined);
  assert.deepEqual(getState('leave-owner', storage)[courses[1].id], before[courses[1].id]);
  assert.equal(unenrol('leave-owner', '__proto__', options).ok, false);
});

test("recent course history is isolated by user and preserves existing record fields", () => {
  const data = new Map([["learnease.learning.v1.student", JSON.stringify({ existingField: true })]]);
  const storage = { getItem: (key) => data.get(key), setItem: (key, value) => data.set(key, value) };
  assert.equal(rememberCourse("student", "java-basics", storage), true);
  assert.equal(readRecentCourse("student", storage).courseId, "java-basics");
  assert.equal(readRecentCourse("another-student", storage).courseId, null);
  assert.equal(JSON.parse(data.get("learnease.learning.v1.student")).existingField, true);
});

test("blocked storage and malformed history have recoverable outcomes", () => {
  const storage = { getItem: () => { throw new Error("Storage blocked"); } };
  assert.ok(readRecentCourse("student", storage).error);
  assert.equal(rememberCourse("student", "java-basics", storage), false);
  assert.ok(readRecentCourse("student", { getItem: () => "invalid-json" }).error);
});

test("enrolment uses the required per-user key, survives a new module load, and is idempotent", async () => {
  const storage = memoryStorage();
  const course = courses[0];
  const options = { storage, course, now: "2026-12-12T10:00:00.000Z" };
  assert.equal(enrol("student-a", course.id, options).ok, true);
  const record = getState("student-a", storage)[course.id];
  assert.deepEqual(record, { enrolledAt: options.now, completedLectureIds: [], lastLectureId: null, quizBest: null, certificateIssuedAt: null, activityDates: [] });
  assert.equal(learningKey("student-a"), "learnease:student-a:learning");
  assert.ok(storage.values.has(learningKey("student-a")));
  assert.deepEqual(getState("student-b", storage), {});
  assert.equal(enrol("student-a", course.id, { storage, course, now: "2026-12-13T10:00:00.000Z" }).ok, true);
  assert.equal(getState("student-a", storage)[course.id].enrolledAt, options.now);
  const reloaded = await import("./learningStore.js?fresh-instance");
  assert.deepEqual(reloaded.getState("student-a", storage)[course.id], record);
});

test("completion, undo, last-lesson and activity helpers validate lessons and calculate progress", () => {
  const storage = memoryStorage();
  const course = courses[0];
  const lessons = course.courseContent.flatMap((chapter) => chapter.chapterContent);
  const options = { storage, course, now: new Date(2026, 11, 12, 12) };
  assert.equal(markComplete("student", course.id, lessons[0].lectureId, options).ok, false);
  enrol("student", course.id, options);
  assert.equal(markComplete("student", course.id, "unknown-lesson", options).ok, false);
  markComplete("student", course.id, lessons[0].lectureId, options);
  markComplete("student", course.id, lessons[0].lectureId, options);
  setLast("student", course.id, lessons[1].lectureId, options);
  const savedCursor = getLearningSnapshot("student", storage);
  assert.equal(setLast("student", course.id, lessons[1].lectureId, options).ok, true);
  assert.equal(getLearningSnapshot("student", storage), savedCursor);
  let record = getState("student", storage)[course.id];
  assert.deepEqual(record.completedLectureIds, [lessons[0].lectureId]);
  assert.equal(record.lastLectureId, lessons[1].lectureId);
  assert.deepEqual(record.activityDates, ["2026-12-12"]);
  assert.deepEqual(progressSummary(course, record), { completed: 1, total: 6, percent: 17 });
  assert.equal(progressPercent(course, record), 17);
  assert.equal(nextLecture(course, record).lectureId, lessons[1].lectureId);
  unmark("student", course.id, lessons[0].lectureId, options);
  record = getState("student", storage)[course.id];
  assert.equal(progressPercent(course, record), 0);
  assert.deepEqual(record.activityDates, ["2026-12-12"]);
  for (const lesson of lessons) markComplete("student", course.id, lesson.lectureId, options);
  assert.equal(progressPercent(course, getState("student", storage)[course.id]), 100);
  assert.equal(nextLecture(course, getState("student", storage)[course.id]), null);
  assert.equal(progressPercent({}, record), 0);
});

test("quiz scores retain the best result and reject invalid or unenrolled writes", () => {
  const storage = memoryStorage();
  const course = courses[0];
  const options = { storage, course: courses[0] };
  assert.equal(saveQuiz("student", course.id, 90, options).ok, false);
  enrol("student", course.id, options);
  for (const score of [0, 80, 30]) assert.equal(saveQuiz("student", course.id, score, options).ok, true);
  for (const score of [-1, 101, "100", NaN, Infinity]) assert.equal(saveQuiz("student", course.id, score, options).ok, false);
  assert.equal(getState("student", storage)[course.id].quizBest, 80);
});

test("corrupted state recovers valid records and backs up the original before a save", () => {
  const storage = memoryStorage();
  const key = learningKey("student");
  storage.setItem(key, "broken-json");
  assert.deepEqual(getState("student", storage), {});
  assert.ok(getLearningSnapshot("student", storage).warning);
  assert.equal(storage.getItem(key), "broken-json");
  assert.equal(enrol("student", courses[0].id, { storage, course: courses[0] }).ok, true);
  assert.equal(storage.getItem(`${key}:recovery`), "broken-json");
  const record = getState("student", storage)[courses[0].id];
  storage.setItem(key, JSON.stringify({ [courses[0].id]: { ...record, completedLectureIds: ["one", "one", null], activityDates: ["2026-02-30", "2026-12-12"] }, broken: { enrolledAt: "invalid" } }));
  const snapshot = getLearningSnapshot("student", storage);
  assert.deepEqual(Object.keys(snapshot.state), [courses[0].id]);
  assert.deepEqual(snapshot.state[courses[0].id].completedLectureIds, ["one"]);
  assert.deepEqual(snapshot.state[courses[0].id].activityDates, ["2026-12-12"]);
  assert.equal(snapshot, getLearningSnapshot("student", storage));
  assert.ok(snapshot.warning);
});

test("blocked reads and failed writes never report successful enrolment", () => {
  const blocked = { getItem: () => { throw new Error("Blocked"); } };
  assert.ok(getLearningSnapshot("student", blocked).error);
  assert.equal(enrol("student", courses[0].id, { storage: blocked }).ok, false);
  const full = { getItem: () => null, setItem: () => { throw new Error("Quota"); } };
  assert.equal(enrol("student", courses[0].id, { storage: full }).ok, false);
  assert.deepEqual(getState("student", full), {});
  assert.equal(enrol("", courses[0].id, { storage: memoryStorage() }).ok, false);
  assert.equal(enrol("student", "unknown-course", { storage: memoryStorage() }).ok, false);
  assert.equal(enrol("student", "empty-course", { storage: memoryStorage(), course: { id: "empty-course", courseContent: [] } }).ok, false);
});

test("teacher course data from the loader can be supplied without coupling the store to fetch", () => {
  const storage = memoryStorage();
  const teacherCourse = { ...courses[0], id: "teacher-course" };
  const options = { storage, course: teacherCourse };
  assert.equal(enrol("student", teacherCourse.id, options).ok, true);
  assert.equal(markComplete("student", teacherCourse.id, teacherCourse.courseContent[0].chapterContent[0].lectureId, options).ok, true);
  assert.equal(progressPercent(teacherCourse, getState("student", storage)[teacherCourse.id]), 17);
});
