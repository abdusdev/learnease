import { nextLecture } from "./learningStore.js";

// #23 will switch this to the player; #29 will supply the completed-course quiz.
export function continueCoursePath(course, record) {
  const lesson = nextLecture(course, record);
  const search = lesson ? `?lesson=${encodeURIComponent(lesson.lectureId)}` : "";
  return `/course-page/${encodeURIComponent(course.id)}${search}#course-chapters`;
}
