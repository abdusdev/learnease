export function isTeacherCourse(course) {
  return typeof course?.createdBy === 'string' && course.createdBy.trim().length > 0;
}

// The list endpoint is authoritative. Detail/publish results can extend that list.
export function mergeTeacherCourses(previousCourses, incomingCourses) {
  const merged = new Map();
  for (const course of [...previousCourses, ...incomingCourses]) {
    if (course?.id && isTeacherCourse(course)) merged.set(course.id, course);
  }
  return [...merged.values()];
}

export function availableLearningState(state, courses) {
  const available = new Set(courses.map(course => course.id));
  return Object.fromEntries(Object.entries(state).filter(([id]) => available.has(id)));
}