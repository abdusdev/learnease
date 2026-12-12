import { courses as builtInCourses } from "../data/courses.js";
import { courseLessons } from "../features/courses/lib/courseOverview.js";
import { QUIZ_PASS_PERCENT } from "./learningRules.js";

// Keep Home's existing history key intact; course learning uses the key below.
const keyFor = (userId) => `learnease.learning.v1.${userId}`;
export const LEARNING_CHANGED = "learnease:learning-changed";

export function readRecentCourse(userId, storage) {
  if (!userId) return { courseId: null, error: "" };
  try {
    const record = JSON.parse((storage || globalThis.localStorage).getItem(keyFor(userId)) || "{}");
    return { courseId: typeof record?.lastCourseId === "string" ? record.lastCourseId : null, error: "" };
  } catch {
    return { courseId: null, error: "Recent course history is unavailable in this browser." };
  }
}

export function rememberCourse(userId, courseId, storage) {
  if (!userId || !courseId) return false;
  try {
    const target = storage || globalThis.localStorage;
    const existing = JSON.parse(target.getItem(keyFor(userId)) || "{}");
    const record = existing && typeof existing === "object" && !Array.isArray(existing) ? existing : {};
    target.setItem(keyFor(userId), JSON.stringify({ ...record, lastCourseId: courseId }));
    if (typeof window !== "undefined") window.dispatchEvent(new Event(LEARNING_CHANGED));
    return true;
  } catch {
    return false;
  }
}

export const learningKey = (userId) => `learnease:${userId}:learning`;
const snapshots = new Map();
const emptyState = Object.freeze({});
const signedOutSnapshot = Object.freeze({ state: emptyState, error: "", warning: "" });
const safeId = (value) => typeof value === "string" && /^[A-Za-z0-9][A-Za-z0-9_-]{0,127}$/.test(value) && !["__proto__", "constructor", "prototype"].includes(value);
const validTime = (value) => typeof value === "string" && Number.isFinite(Date.parse(value));
const uniqueIds = (value) => Array.isArray(value) ? [...new Set(value.filter(safeId))] : [];
const validDay = (value) => {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00Z`);
  return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value;
};

function normalizeState(raw) {
  if (raw === null || raw === undefined) return { state: emptyState, warning: "" };
  let input;
  try { input = JSON.parse(raw); } catch { input = null; }
  const warning = "Some saved learning data could not be read. Valid entries are shown; the original data will be backed up before your next save.";
  if (!input || typeof input !== "object" || Array.isArray(input)) return { state: emptyState, warning };
  let damaged = false;
  const state = {};
  for (const [courseId, record] of Object.entries(input)) {
    if (!safeId(courseId) || !record || typeof record !== "object" || Array.isArray(record) || !validTime(record.enrolledAt)) {
      damaged = true;
      continue;
    }
    const normalized = {
      enrolledAt: record.enrolledAt,
      completedLectureIds: uniqueIds(record.completedLectureIds),
      lastLectureId: safeId(record.lastLectureId) ? record.lastLectureId : null,
      quizBest: Number.isFinite(record.quizBest) && record.quizBest >= 0 && record.quizBest <= 100 ? record.quizBest : null,
      certificateIssuedAt: validTime(record.certificateIssuedAt) ? record.certificateIssuedAt : null,
      activityDates: Array.isArray(record.activityDates) ? [...new Set(record.activityDates.filter(validDay))] : [],
    };
    // Optional metadata keeps older records valid without inventing a last-visit time.
    if (Object.hasOwn(record, "lastActivity")) normalized.lastActivity = record.lastActivity && safeId(record.lastActivity.lectureId) && validTime(record.lastActivity.at)
      ? Object.freeze({ lectureId: record.lastActivity.lectureId, at: record.lastActivity.at }) : null;
    if (Object.keys(normalized).some((field) => JSON.stringify(record[field]) !== JSON.stringify(normalized[field])) || Object.keys(record).some((field) => !(field in normalized))) damaged = true;
    Object.freeze(normalized.completedLectureIds);
    Object.freeze(normalized.activityDates);
    state[courseId] = Object.freeze(normalized);
  }
  return { state: Object.freeze(state), warning: damaged ? warning : "" };
}

export function getLearningSnapshot(userId, storage) {
  if (!userId) return signedOutSnapshot;
  let target;
  let raw;
  let error = "";
  try {
    target = storage || globalThis.localStorage;
    raw = target.getItem(learningKey(userId));
  } catch {
    raw = undefined;
    error = "Learning data is unavailable. Allow site storage in your browser and try again.";
  }
  const cached = snapshots.get(userId);
  if (cached && cached.target === target && cached.raw === raw && cached.snapshot.error === error) return cached.snapshot;
  const normalized = error ? { state: emptyState, warning: "" } : normalizeState(raw);
  const snapshot = Object.freeze({ ...normalized, error });
  snapshots.set(userId, { target, raw, snapshot });
  return snapshot;
}

export const getState = (userId, storage) => getLearningSnapshot(userId, storage).state;

function notifyLearning() {
  if (typeof window !== "undefined") window.dispatchEvent(new Event(LEARNING_CHANGED));
}

export function subscribeLearning(userId, listener) {
  const storageChanged = (event) => {
    if (event.key === null || event.key === learningKey(userId)) listener();
  };
  window.addEventListener("storage", storageChanged);
  window.addEventListener(LEARNING_CHANGED, listener);
  return () => {
    window.removeEventListener("storage", storageChanged);
    window.removeEventListener(LEARNING_CHANGED, listener);
  };
}

export function refreshLearning(userId) {
  snapshots.delete(userId);
  notifyLearning();
}

function changeLearning(userId, update, options = {}) {
  if (typeof userId !== "string" || !userId.trim()) return { ok: false, error: "Sign in to save your learning." };
  const snapshot = getLearningSnapshot(userId, options.storage);
  if (snapshot.error) return { ok: false, error: snapshot.error };
  try {
    const now = options.now === undefined ? new Date() : new Date(options.now);
    const result = update(snapshot.state, now);
    if (result.error) return { ok: false, error: result.error };
    if (result.state !== snapshot.state) {
      const target = options.storage || globalThis.localStorage;
      if (snapshot.warning) target.setItem(`${learningKey(userId)}:recovery`, target.getItem(learningKey(userId)));
      target.setItem(learningKey(userId), JSON.stringify(result.state));
      snapshots.delete(userId);
      notifyLearning();
    }
    return { ok: true, state: getState(userId, options.storage) };
  } catch {
    return { ok: false, error: "Learning could not be saved. Allow site storage or free up browser space, then try again." };
  }
}

function resolveCourse(courseId, options = {}) {
  const course = options.course || builtInCourses.find((item) => item.id === courseId);
  return safeId(courseId) && course?.id === courseId ? course : null;
}

function learningLessons(course) {
  const seen = new Set();
  return courseLessons(course).filter((lesson) => {
    if (!safeId(lesson.lectureId) || seen.has(lesson.lectureId)) return false;
    seen.add(lesson.lectureId);
    return true;
  });
}

export function enrol(userId, courseId, options = {}) {
  const course = resolveCourse(courseId, options);
  if (!course) return { ok: false, error: "Course not found. Refresh courses and try again." };
  if (!learningLessons(course).length) return { ok: false, error: "This course has no lessons yet. Choose another course." };
  return changeLearning(userId, (state, now) => state[courseId] ? { state } : { state: {
    ...state,
    [courseId]: { enrolledAt: now.toISOString(), completedLectureIds: [], lastLectureId: null, quizBest: null, certificateIssuedAt: null, activityDates: [] },
  } }, options);
}

export function unenrol(userId, courseId, options = {}) {
  if (!safeId(courseId)) return { ok: false, error: 'Choose a valid course to leave.' };
  return changeLearning(userId, state => {
    if (!state[courseId]) return { state };
    const next = { ...state }; delete next[courseId];
    return { state: next };
  }, options);
}

function updateLesson(userId, courseId, lectureId, action, options = {}) {
  const course = resolveCourse(courseId, options);
  if (!course || !learningLessons(course).some((lesson) => lesson.lectureId === lectureId)) return { ok: false, error: "Choose a valid lesson from this course." };
  return changeLearning(userId, (state, now) => {
    const record = state[courseId];
    if (!record) return { error: "Enrol in this course first." };
    const next = { ...record };
    if (action === "complete") {
      next.completedLectureIds = [...new Set([...record.completedLectureIds, lectureId])];
    } else if (action === "unmark") {
      next.completedLectureIds = record.completedLectureIds.filter((id) => id !== lectureId);
    } else {
      next.lastLectureId = lectureId;
    }
    if (action !== "unmark") {
      const day = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
      next.activityDates = [...new Set([...record.activityDates, day])];
      next.lastActivity = { lectureId, at: now.toISOString() };
    }
    if (JSON.stringify(next) === JSON.stringify(record)) return { state };
    return { state: { ...state, [courseId]: next } };
  }, options);
}

export const markComplete = (userId, courseId, lectureId, options) => updateLesson(userId, courseId, lectureId, "complete", options);
export const unmark = (userId, courseId, lectureId, options) => updateLesson(userId, courseId, lectureId, "unmark", options);
export const setLast = (userId, courseId, lectureId, options) => updateLesson(userId, courseId, lectureId, "last", options);

export function saveQuiz(userId, courseId, score, options = {}) {
  if (!safeId(courseId) || !Number.isFinite(score) || score < 0 || score > 100) return { ok: false, error: "Quiz score must be a number from 0 to 100." };
  return changeLearning(userId, (state) => {
    const record = state[courseId];
    return record ? { state: { ...state, [courseId]: { ...record, quizBest: Math.max(record.quizBest ?? 0, score) } } } : { error: "Enrol in this course first." };
  }, options);
}

export function progressSummary(course, record) {
  const lessons = learningLessons(course);
  const completedIds = new Set(record?.completedLectureIds || []);
  const completed = lessons.filter((lesson) => completedIds.has(lesson.lectureId)).length;
  return { completed, total: lessons.length, percent: lessons.length ? Math.round(completed / lessons.length * 100) : 0 };
}

export const progressPercent = (course, record) => progressSummary(course, record).percent;
export const nextLecture = (course, record) => learningLessons(course).find((lesson) => !record?.completedLectureIds?.includes(lesson.lectureId)) || null;

export function certificateStatus(course, record) {
  const progress = progressSummary(course, record);
  const enrolled = Boolean(record && validTime(record.enrolledAt));
  const quizPassed = Number.isFinite(record?.quizBest) && record.quizBest >= QUIZ_PASS_PERCENT && record.quizBest <= 100;
  const lessonsComplete = progress.total > 0 && progress.completed === progress.total;
  return { ...progress, enrolled, remaining: progress.total - progress.completed, quizPassed, lessonsComplete, eligible: enrolled && lessonsComplete && quizPassed };
}

function certificateTimestamp(now) {
  if (!Number.isFinite(now.getTime())) throw new Error("Invalid certificate date");
  const pad = (value, width = 2) => String(value).padStart(width, "0");
  const offset = -now.getTimezoneOffset();
  const zone = `${offset < 0 ? "-" : "+"}${pad(Math.floor(Math.abs(offset) / 60))}:${pad(Math.abs(offset) % 60)}`;
  return `${pad(now.getFullYear(), 4)}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}T${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}.${pad(now.getMilliseconds(), 3)}${zone}`;
}

export async function issueCertificate(userId, courseId, options = {}) {
  const issue = () => {
    const course = resolveCourse(courseId, options);
    if (!course) return { ok: false, issued: false, error: "Course not found. Refresh courses and try again." };
    let issued = false;
    const outcome = changeLearning(userId, (state, now) => {
      const record = state[courseId];
      if (!certificateStatus(course, record).eligible) return { error: "Complete every lesson and save a passing quiz score before viewing a certificate." };
      if (record.certificateIssuedAt) return { state };
      const certificateIssuedAt = certificateTimestamp(now);
      issued = true;
      return { state: { ...state, [courseId]: { ...record, certificateIssuedAt } } };
    }, options);
    return { ...outcome, issued: outcome.ok && issued };
  };
  try {
    // Serialize first views across tabs where Web Locks is available. Re-read the
    // record inside the lock, so an existing date is never replaced by this helper.
    const locks = options.locks === undefined ? globalThis.navigator?.locks : options.locks;
    return locks?.request ? await locks.request(learningKey(userId), issue) : issue();
  } catch {
    return { ok: false, issued: false, error: "The certificate date could not be saved. Try again or reopen this page." };
  }
}
