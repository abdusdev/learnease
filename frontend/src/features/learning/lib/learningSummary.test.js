import assert from "node:assert/strict";
import test from "node:test";
import { learningSummary } from "./learningSummary.js";
import { courses } from "../../../testFixtures/courses.js";

test("summary counts current valid lessons/requirements and saved certificate issuance, including locked rechecks", () => {
  const first = courses[0], second = courses[1];
  const ids = first.courseContent.flatMap((chapter) => chapter.chapterContent.map((lesson) => lesson.lectureId));
  const record = { enrolledAt: "2026-12-12T10:00:00Z", completedLectureIds: ids, quizBest: 80, certificateIssuedAt: null };
  let state = { [first.id]: record, [second.id]: { ...record, completedLectureIds: [], quizBest: null } };
  assert.deepEqual(learningSummary(state, courses), { inProgress: 1, lessonsCompleted: 6, unavailable: 0, certificatesEarned: 0 });
  state = { ...state, [first.id]: { ...record, certificateIssuedAt: "2026-12-12T14:00:00+05:00", completedLectureIds: [...ids.slice(1), "stale-id", ids[1]] } };
  assert.deepEqual(learningSummary(state, courses), { inProgress: 2, lessonsCompleted: 5, unavailable: 0, certificatesEarned: 1 });
  assert.deepEqual(learningSummary(state, [second]), { inProgress: 1, lessonsCompleted: 0, unavailable: 1, certificatesEarned: 1 });
  assert.deepEqual(learningSummary({}, courses), { inProgress: 0, lessonsCompleted: 0, unavailable: 0, certificatesEarned: 0 });
});
