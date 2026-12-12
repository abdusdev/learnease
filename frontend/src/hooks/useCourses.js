import { useEffect, useSyncExternalStore } from "react";
import { getCourseSnapshot, loadCourse, refreshCourses, subscribeCourses } from "../services/course.service.js";

export function useCourses() {
  const state = useSyncExternalStore(subscribeCourses, getCourseSnapshot);
  useEffect(() => { refreshCourses(); }, []);
  return { ...state, retry: () => refreshCourses(true) };
}

export function useCourse(id) {
  const state = useCourses();
  const course = state.courses.find((item) => item.id === id);
  useEffect(() => { if (!course) loadCourse(id); }, [id, course]);
  return {
    course,
    loading: !course && !state.courseErrors[id],
    error: state.courseErrors[id] || "",
    retry: () => loadCourse(id, true),
  };
}
