export function filterCourses(courses, { query = "", category = "", level = "" } = {}) {
  const term = query.trim().toLocaleLowerCase();
  return courses.filter((course) =>
    (!term || `${course.courseTitle} ${course.shortDescription}`.toLocaleLowerCase().includes(term)) &&
    (!category || course.category === category) &&
    (!level || course.level === level));
}
