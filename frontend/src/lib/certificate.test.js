import assert from "node:assert/strict";
import test from "node:test";
import { certificateStatus } from "./learningStore.js";
import { courses } from "../data/courses.js";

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

test("a rounded 100 percent is not enough if an actual lesson remains", () => {
  const lessons = Array.from({ length: 300 }, (_, index) => ({ lectureId: `lesson-${index}` }));
  const course = { courseContent: [{ chapterContent: lessons }] };
  const status = certificateStatus(course, { enrolledAt: "2026-12-12T12:00:00Z", completedLectureIds: lessons.slice(1).map((lesson) => lesson.lectureId), quizBest: 100 });
  assert.equal(status.percent, 100);
  assert.equal(status.remaining, 1);
  assert.equal(status.eligible, false);
});
