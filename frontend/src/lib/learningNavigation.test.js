import assert from "node:assert/strict";
import test from "node:test";
import { courses } from "../testFixtures/courses.js";
import { adjacentLessons, continueCoursePath, courseQuizPath, hasCourseQuiz, lessonPlayerPath } from "./learningNavigation.js";

test("Continue targets the new player with a safe course-page fallback for empty courses", () => {
  const course = courses[0];
  const lessons = course.courseContent.flatMap((chapter) => chapter.chapterContent);
  assert.equal(continueCoursePath(course, { completedLectureIds: [lessons[0].lectureId] }), `/learn/${course.id}/${lessons[1].lectureId}`);
  assert.equal(continueCoursePath(course, { completedLectureIds: lessons.map((lesson) => lesson.lectureId), lastLectureId: lessons[2].lectureId }), `/quiz/${course.id}`);
  assert.equal(continueCoursePath({ id: "empty", courseContent: [] }), "/course-page/empty#course-chapters");
  assert.equal(lessonPlayerPath("a/b", "c?d"), "/learn/a%2Fb/c%3Fd");
});

test("quiz destinations exist only for authored courses and require actual lesson completion", () => {
  const course = courses[0];
  const lessons = course.courseContent.flatMap((chapter) => chapter.chapterContent);
  assert.equal(hasCourseQuiz(course), true);
  assert.equal(hasCourseQuiz("toString"), false);
  assert.equal(courseQuizPath("a/b"), "/quiz/a%2Fb");
  const teacherCourse = { ...course, id: "teacher-course", quiz: [] };
  assert.equal(continueCoursePath(teacherCourse, { completedLectureIds: lessons.map((lesson) => lesson.lectureId) }), lessonPlayerPath(teacherCourse.id, lessons[0].lectureId));
  assert.equal(continueCoursePath(course, { completedLectureIds: ["not-a-real-lesson"] }), lessonPlayerPath(course.id, lessons[0].lectureId));
});

test("Continue resumes a saved lesson even if completed and falls back when its id is stale", () => {
  const course = courses[0];
  const lessons = course.courseContent.flatMap((chapter) => chapter.chapterContent);
  const record = { lastLectureId: lessons[3].lectureId, completedLectureIds: [lessons[0].lectureId, lessons[3].lectureId] };
  assert.equal(continueCoursePath(course, record), lessonPlayerPath(course.id, lessons[3].lectureId));
  assert.equal(continueCoursePath(course, { ...record, lastLectureId: "removed-lesson" }), lessonPlayerPath(course.id, lessons[1].lectureId));
});

test("Previous and Next cross chapter boundaries and stop at course ends", () => {
  const course = courses[0];
  const chapters = course.courseContent;
  const lastInFirstChapter = chapters[0].chapterContent.at(-1);
  const firstInSecondChapter = chapters[1].chapterContent[0];
  assert.equal(adjacentLessons(course, lastInFirstChapter.lectureId).next, firstInSecondChapter);
  assert.equal(adjacentLessons(course, firstInSecondChapter.lectureId).previous, lastInFirstChapter);
  assert.equal(adjacentLessons(course, chapters[0].chapterContent[0].lectureId).previous, null);
  assert.equal(adjacentLessons(course, chapters.at(-1).chapterContent.at(-1).lectureId).next, null);
  assert.deepEqual(adjacentLessons(course, "missing"), { previous: null, next: null });
});
