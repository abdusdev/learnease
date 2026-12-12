import { nextLecture } from "./learningStore.js";
import { courseLessons } from "../features/courses/lib/courseOverview.js";

export const lessonPlayerPath = (courseId, lectureId) => `/learn/${encodeURIComponent(courseId)}/${encodeURIComponent(lectureId)}`;

// #29 will supply the completed-course quiz; until then completed courses can be reviewed.
export function continueCoursePath(course, record) {
  const lesson = nextLecture(course, record) || courseLessons(course)[0];
  return lesson ? lessonPlayerPath(course.id, lesson.lectureId) : `/course-page/${encodeURIComponent(course.id)}#course-chapters`;
}
