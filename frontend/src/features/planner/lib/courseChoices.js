export const OTHER_SUBJECT = "__other__";

export function enrolledCourseOptions(courses, state) {
  return courses.filter((course) => Object.hasOwn(state, course.id) && typeof course.courseTitle === "string" && course.courseTitle.trim())
    .map((course) => ({ id: course.id, title: course.courseTitle.trim() }));
}
