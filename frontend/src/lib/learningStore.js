// Initial history used by Home. Enrolment/progress will extend this record in #18.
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
