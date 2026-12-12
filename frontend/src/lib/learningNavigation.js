import { nextLecture } from "./learningStore.js";
import { courseLessons } from "../features/courses/lib/courseOverview.js";

export const lessonPlayerPath = (courseId, lectureId) => `/learn/${encodeURIComponent(courseId)}/${encodeURIComponent(lectureId)}`;

// #29 will supply the completed-course quiz; until then completed courses can be reviewed.
export function continueCoursePath(course, record) {
  const lessons = courseLessons(course);
  const lesson = lessons.find((item) => item.lectureId === record?.lastLectureId) || nextLecture(course, record) || lessons[0];
  return lesson ? lessonPlayerPath(course.id, lesson.lectureId) : `/course-page/${encodeURIComponent(course.id)}#course-chapters`;
}

export function adjacentLessons(course, lectureId) {
  const lessons = courseLessons(course);
  const index = lessons.findIndex((lesson) => lesson.lectureId === lectureId);
  return index < 0 ? { previous: null, next: null } : { previous: lessons[index - 1] || null, next: lessons[index + 1] || null };
}
