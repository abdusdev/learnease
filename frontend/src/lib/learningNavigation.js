import { nextLecture, progressSummary } from "./learningStore.js";
import { courseLessons } from "../features/courses/lib/courseOverview.js";
import { getCourseQuiz } from './courseQuiz.js';

export const lessonPlayerPath = (courseId, lectureId) => `/learn/${encodeURIComponent(courseId)}/${encodeURIComponent(lectureId)}`;
export const courseQuizPath = (courseId) => `/quiz/${encodeURIComponent(courseId)}`;
export const certificatePath = (courseId) => `/certificate/${encodeURIComponent(courseId)}`;
export const hasCourseQuiz = (course) => getCourseQuiz(course).length > 0;

export function continueCoursePath(course, record) {
  const { completed, total } = progressSummary(course, record);
  if (total > 0 && completed === total && hasCourseQuiz(course)) return courseQuizPath(course.id);
  const lessons = courseLessons(course);
  const lesson = lessons.find((item) => item.lectureId === record?.lastLectureId) || nextLecture(course, record) || lessons[0];
  return lesson ? lessonPlayerPath(course.id, lesson.lectureId) : `/course-page/${encodeURIComponent(course.id)}#course-chapters`;
}

export function adjacentLessons(course, lectureId) {
  const lessons = courseLessons(course);
  const index = lessons.findIndex((lesson) => lesson.lectureId === lectureId);
  return index < 0 ? { previous: null, next: null } : { previous: lessons[index - 1] || null, next: lessons[index + 1] || null };
}
