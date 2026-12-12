import { validQuizAnswers } from "./quizAnswers.js";

const drafts = new Map();
export const quizDraftKey = (userId, courseId) => `learnease:${userId}:quiz:${courseId}:draft`;
const warning = "A draft backup could not be saved in this browser. Keep this tab open to avoid losing your answers.";

export function readQuizDraft(userId, courseId, questions, storage) {
  const key = quizDraftKey(userId, courseId);
  try {
    const raw = (storage || globalThis.sessionStorage).getItem(key);
    const answers = validQuizAnswers(questions, drafts.has(key) ? drafts.get(key) : JSON.parse(raw || "{}"));
    return { answers, warning: "" };
  } catch {
    return { answers: validQuizAnswers(questions, drafts.get(key)), warning: "Draft backup is unavailable or could not be read. Keep this tab open while answering." };
  }
}

export function saveQuizDraft(userId, courseId, answers, storage) {
  const key = quizDraftKey(userId, courseId);
  drafts.set(key, { ...answers });
  try {
    (storage || globalThis.sessionStorage).setItem(key, JSON.stringify(answers));
    return { ok: true, warning: "" };
  } catch {
    return { ok: false, warning };
  }
}

export function clearQuizDraft(userId, courseId, storage) {
  const key = quizDraftKey(userId, courseId);
  drafts.set(key, {});
  try { (storage || globalThis.sessionStorage).removeItem(key); } catch { /* The in-tab draft is still cleared. */ }
}
