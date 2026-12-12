import { apiFetch, readJson, readRecord } from "../lib/api.js";
import { courses as localCourses } from "../data/courses.js";
import { sanitizeDescription } from "../lib/courseDescription.js";
import { isTeacherCourse, mergeTeacherCourses } from "../lib/courseCatalog.js";

let state = { courses: localCourses, loading: false, error: "", courseErrors: {} };
const listeners = new Set();
let started = false;
let pending;
const detailRequests = new Map();
const publish = (changes) => {
  state = { ...state, ...changes };
  listeners.forEach((listener) => listener());
};

export const subscribeCourses = (listener) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};
export const getCourseSnapshot = () => state;
export const getCourses = () => state.courses;
export const getCourse = (id) => state.courses.find((course) => course.id === id);

export async function publishCourse(course) {
  const raw = await readRecord(await apiFetch('/courses', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(course) }), ['_id', 'createdBy', 'courseTitle']);
  const saved = normalizeCourse(raw);
  if (saved.createdBy !== course.createdBy) throw new Error('Unexpected course owner.');
  publish({ courses: mergeCourses([saved]) });
  return saved;
}

export function normalizeCourse(raw) {
  if (!raw || typeof raw !== "object" || !(raw.id || raw._id)) return null;
  const id = String(raw.id || raw._id);
  const title = String(raw.courseTitle || raw.title || "Untitled course");
  return {
    ...raw, id, title, courseTitle: title,
    courseDescription: sanitizeDescription(raw.courseDescription || raw.description || raw.shortDescription),
    shortDescription: String(raw.shortDescription || "Explore the chapters and lessons in this course."),
    img: raw.img || raw.image || "/web.jpg",
    category: String(raw.category || "Programming"),
    level: String(raw.level || "Beginner"),
    instructor: String(raw.instructor || "LearnEase Team"),
    courseContent: Array.isArray(raw.courseContent) ? raw.courseContent.filter(Boolean).map((chapter, index) => ({
      ...chapter,
      chapterId: chapter.chapterId || `${id}-chapter-${index + 1}`,
      chapterContent: Array.isArray(chapter.chapterContent) ? chapter.chapterContent.filter(Boolean) : [],
    })) : [],
  };
}

async function request(path) {
  return readJson(await apiFetch(path, { timeoutMs: 8000 }));
}

function mergeCourses(incoming) {
  // Legacy seed records have no creator; only teacher-published courses extend the catalogue.
  const teacherCourses = incoming.filter(isTeacherCourse).map(normalizeCourse).filter(Boolean);
  return mergeTeacherCourses(localCourses, state.courses, teacherCourses);
}

export function refreshCourses(force = false) {
  if (pending) return pending;
  if (started && !force) return Promise.resolve();
  started = true;
  publish({ loading: true, error: "" });
  pending = request("/courses")
    .then((data) => {
      const list = Array.isArray(data) ? data : data.courses;
      if (!Array.isArray(list)) throw new Error("Invalid course response");
      publish({ courses: mergeCourses(list), error: "" });
    })
    .catch(() => publish({ error: "Server courses are unavailable. You can still browse all built-in courses." }))
    .finally(() => { pending = null; publish({ loading: false }); });
  return pending;
}

export function loadCourse(id, force = false) {
  if (getCourse(id) && !force) return Promise.resolve();
  if (detailRequests.has(id)) return detailRequests.get(id);
  publish({ courseErrors: { ...state.courseErrors, [id]: "" } });
  const task = request(`/courses/${encodeURIComponent(id)}`)
    .then((raw) => {
      if (!isTeacherCourse(raw)) throw new Error("Course not found.");
      const course = normalizeCourse(raw);
      if (!course) throw new Error("Invalid course response");
      publish({ courses: mergeCourses([course]) });
    })
    .catch((error) => publish({ courseErrors: { ...state.courseErrors, [id]: error.status === 404 || error.message === "Course not found." ? "Course not found." : "This course could not be loaded. Try again or choose a built-in course." } }))
    .finally(() => detailRequests.delete(id));
  detailRequests.set(id, task);
  return task;
}
