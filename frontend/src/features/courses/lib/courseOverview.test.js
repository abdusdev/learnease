import assert from "node:assert/strict";
import test from "node:test";
import { courseDuration, courseLessons, formatDuration, lessonSeconds, youtubeLessonUrl } from "./courseOverview.js";

test("course summaries use source seconds, handle missing durations and support legacy minutes", () => {
  const course = { courseContent: [{ chapterContent: [{ lectureId: "one", durationSeconds: 90, lectureDuration: 2 }, { lectureId: "two", lectureDuration: 60 }] }] };
  assert.equal(courseLessons(course).length, 2);
  assert.equal(lessonSeconds(courseLessons(course)[0]), 90);
  assert.equal(courseDuration(course), "About 1 hr 2 min");
  course.courseContent[0].chapterContent.push({ lectureId: "three" });
  assert.equal(courseDuration(course), "About 1 hr 2 min listed; some durations unavailable");
  assert.equal(courseDuration({}), "Duration not listed");
  assert.equal(formatDuration(-1), "Duration not listed");
});

test("lesson links accept real YouTube ids and reject placeholders and unsafe destinations", () => {
  assert.equal(youtubeLessonUrl("https://youtu.be/23HFxAPyJ9U?t=5"), "https://www.youtube.com/watch?v=23HFxAPyJ9U");
  for (const value of ["javascript:alert(1)", "https://example.com/watch?v=23HFxAPyJ9U", "https://youtu.be/samplelink", null]) assert.equal(youtubeLessonUrl(value), null);
});
