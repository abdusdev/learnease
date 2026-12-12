export function isTeacherCourse(course) {
  return typeof course?.createdBy === "string" && course.createdBy.trim().length > 0;
}

// Inputs use canonical ids from the course service. Built-in paths always win.
export function mergeTeacherCourses(localCourses, previousCourses, incomingCourses) {
  const localIds = new Set(localCourses.map((course) => course.id));
  const merged = new Map(localCourses.map((course) => [course.id, course]));
  for (const course of [...previousCourses, ...incomingCourses]) {
    if (course?.id && isTeacherCourse(course) && !localIds.has(course.id)) {
      merged.set(course.id, course);
    }
  }
  return [...merged.values()];
}
