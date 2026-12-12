import assert from "node:assert/strict";
import test from "node:test";
import { courses } from "../data/courses.js";
import { continueCoursePath } from "./learningNavigation.js";

test("Continue targets the first unfinished lesson in the existing chapter list", () => {
  const course = courses[0];
  const lessons = course.courseContent.flatMap((chapter) => chapter.chapterContent);
  assert.equal(continueCoursePath(course, { completedLectureIds: [lessons[0].lectureId] }), `/course-page/${course.id}?lesson=${lessons[1].lectureId}#course-chapters`);
  assert.equal(continueCoursePath(course, { completedLectureIds: lessons.map((lesson) => lesson.lectureId) }), `/course-page/${course.id}#course-chapters`);
});
