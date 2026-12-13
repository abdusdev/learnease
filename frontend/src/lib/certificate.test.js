import assert from "node:assert/strict";
import test from "node:test";
import { certificateStatus, enrol, getLearningSnapshot, getState, issueCertificate, markComplete, saveQuiz, unmark } from "./learningStore.js";
import { courses } from "../testFixtures/courses.js";

test("certificate eligibility requires enrolment, every actual lesson and a saved passing score", () => {
  const course = courses[0];
  const ids = course.courseContent.flatMap((chapter) => chapter.chapterContent.map((lesson) => lesson.lectureId));
  const record = { enrolledAt: "2026-12-12T12:00:00Z", completedLectureIds: ids, quizBest: 60 };
  assert.equal(certificateStatus(course, undefined).eligible, false);
  assert.equal(certificateStatus(course, record).eligible, true);
  assert.equal(certificateStatus(course, { ...record, quizBest: 59 }).quizPassed, false);
  assert.equal(certificateStatus(course, { ...record, quizBest: null }).eligible, false);
  assert.equal(certificateStatus(course, { ...record, completedLectureIds: ids.slice(0, 3) }).remaining, 3);
  assert.equal(certificateStatus(course, { ...record, completedLectureIds: [...ids.slice(0, 5), "unrelated"] }).eligible, false);
  assert.equal(certificateStatus({ ...course, courseContent: [] }, record).eligible, false);
  assert.equal(certificateStatus(course, { ...record, enrolledAt: null }).eligible, false);
});

function eligibleStorage(userId, course = courses[0]) {
  const values = new Map();
  const storage = { getItem: (key) => values.get(key) || null, setItem: (key, value) => values.set(key, value) };
  const options = { storage, course, locks: null };
  enrol(userId, course.id, options);
  for (const chapter of course.courseContent) for (const lesson of chapter.chapterContent) markComplete(userId, course.id, lesson.lectureId, options);
  saveQuiz(userId, course.id, 60, options);
  return { storage, options };
}

test("certificate first-view date persists, repeats are no-ops and revoked eligibility never re-dates it", async () => {
  const course = courses[0];
  const { storage, options } = eligibleStorage("certificate-a");
  const first = await issueCertificate("certificate-a", course.id, { ...options, now: "2026-12-12T21:30:00Z" });
  assert.equal(first.ok, true);
  assert.equal(first.issued, true);
  const date = first.state[course.id].certificateIssuedAt;
  assert.equal(new Date(date).getTime(), Date.parse("2026-12-12T21:30:00Z"));
  assert.match(date, /[+-]\d{2}:\d{2}$/);
  const snapshot = getLearningSnapshot("certificate-a", storage);
  const repeated = await issueCertificate("certificate-a", course.id, { ...options, now: "2026-12-15T00:00:00Z" });
  assert.equal(repeated.issued, false);
  assert.equal(repeated.state[course.id].certificateIssuedAt, date);
  assert.equal(getLearningSnapshot("certificate-a", storage), snapshot);
  const lesson = course.courseContent[0].chapterContent[0].lectureId;
  unmark("certificate-a", course.id, lesson, options);
  assert.equal((await issueCertificate("certificate-a", course.id, options)).ok, false);
  markComplete("certificate-a", course.id, lesson, options);
  assert.equal((await issueCertificate("certificate-a", course.id, options)).state[course.id].certificateIssuedAt, date);
  const fresh = await import("./learningStore.js?certificate-refresh");
  assert.equal(fresh.getState("certificate-a", storage)[course.id].certificateIssuedAt, date);
  assert.deepEqual(getState("other-certificate-user", storage), {});
});

test("ineligible, blocked, failed-write and invalid-date requests never report issuance", async () => {
  const course = courses[0];
  const { storage, options } = eligibleStorage("certificate-failure");
  assert.equal((await issueCertificate("unenrolled", course.id, options)).ok, false);
  assert.equal((await issueCertificate("certificate-failure", "missing-course", options)).ok, false);
  const blocked = { getItem() { throw new Error("Blocked"); } };
  assert.equal((await issueCertificate("certificate-failure", course.id, { storage: blocked, locks: null })).issued, false);
  const write = storage.setItem;
  storage.setItem = () => { throw new Error("Quota"); };
  const failed = await issueCertificate("certificate-failure", course.id, options);
  assert.equal(failed.ok, false);
  assert.equal(failed.issued, false);
  assert.equal(getState("certificate-failure", storage)[course.id].certificateIssuedAt, null);
  storage.setItem = write;
  assert.equal((await issueCertificate("certificate-failure", course.id, { ...options, now: "invalid" })).ok, false);
  assert.equal(getState("certificate-failure", storage)[course.id].certificateIssuedAt, null);
  assert.equal((await issueCertificate("certificate-failure", course.id, options)).issued, true);
});

test("concurrent first-view requests serialize and teacher course options remain supported", async () => {
  const course = { ...courses[0], id: "teacher-certificate" };
  const { options } = eligibleStorage("concurrent-certificate", course);
  let queue = Promise.resolve();
  const keys = [];
  const locks = { request(key, action) { keys.push(key); const task = queue.then(action); queue = task.catch(() => {}); return task; } };
  const outcomes = await Promise.all([issueCertificate("concurrent-certificate", course.id, { ...options, locks, now: "2026-12-12T20:00:00Z" }), issueCertificate("concurrent-certificate", course.id, { ...options, locks, now: "2026-12-13T20:00:00Z" })]);
  assert.equal(outcomes.filter((outcome) => outcome.issued).length, 1);
  assert.equal(outcomes[0].state[course.id].certificateIssuedAt, outcomes[1].state[course.id].certificateIssuedAt);
  assert.deepEqual(keys, ["learnease:concurrent-certificate:learning", "learnease:concurrent-certificate:learning"]);
});

test("a rounded 100 percent is not enough if an actual lesson remains", () => {
  const lessons = Array.from({ length: 300 }, (_, index) => ({ lectureId: `lesson-${index}` }));
  const course = { courseContent: [{ chapterContent: lessons }] };
  const status = certificateStatus(course, { enrolledAt: "2026-12-12T12:00:00Z", completedLectureIds: lessons.slice(1).map((lesson) => lesson.lectureId), quizBest: 100 });
  assert.equal(status.percent, 100);
  assert.equal(status.remaining, 1);
  assert.equal(status.eligible, false);
});
