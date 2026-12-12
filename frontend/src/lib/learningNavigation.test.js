import assert from "node:assert/strict";
import test from "node:test";
import { courses } from "../data/courses.js";
import { continueCoursePath, lessonPlayerPath } from "./learningNavigation.js";

test("Continue targets the new player with a safe course-page fallback for empty courses", () => {
  const course = courses[0];
  const lessons = course.courseContent.flatMap((chapter) => chapter.chapterContent);
  assert.equal(continueCoursePath(course, { completedLectureIds: [lessons[0].lectureId] }), `/learn/${course.id}/${lessons[1].lectureId}`);
  assert.equal(continueCoursePath(course, { completedLectureIds: lessons.map((lesson) => lesson.lectureId) }), `/learn/${course.id}/${lessons[0].lectureId}`);
  assert.equal(continueCoursePath({ id: "empty", courseContent: [] }), "/course-page/empty#course-chapters");
  assert.equal(lessonPlayerPath("a/b", "c?d"), "/learn/a%2Fb/c%3Fd");
});
