import test from "node:test";
import assert from "node:assert/strict";
import { quizzes } from "../../../testFixtures/courses.js";
import { unansweredQuestions, validQuizAnswers } from "./quizAnswers.js";
import { clearQuizDraft, quizDraftKey, readQuizDraft, saveQuizDraft } from "./quizDraft.js";

const questions = quizzes["java-basics"];
test("only in-range integer answers to known questions satisfy validation", () => {
  const answers = { [questions[0].id]: 0, [questions[1].id]: "1", [questions[2].id]: 4, [questions[3].id]: -1, extra: 2 };
  assert.deepEqual(validQuizAnswers(questions, answers), { [questions[0].id]: 0 });
  assert.deepEqual(unansweredQuestions(questions, answers).map((question) => question.id), questions.slice(1).map((question) => question.id));
  assert.equal(unansweredQuestions(questions, Object.fromEntries(questions.map((question) => [question.id, 0]))).length, 0);
});

test("drafts survive a fresh module load, stay user/course scoped and tolerate damaged storage", async () => {
  const values = new Map();
  const storage = { getItem: (key) => values.get(key) || null, setItem: (key, value) => values.set(key, value), removeItem: (key) => values.delete(key) };
  const answers = { [questions[0].id]: 1 };
  assert.equal(saveQuizDraft("draft-a", "java-basics", answers, storage).ok, true);
  const fresh = await import("./quizDraft.js?fresh");
  assert.deepEqual(fresh.readQuizDraft("draft-a", "java-basics", questions, storage).answers, answers);
  assert.deepEqual(readQuizDraft("draft-b", "java-basics", questions, storage).answers, {});
  assert.deepEqual(readQuizDraft("draft-a", "python-basics", questions, storage).answers, {});
  values.set(quizDraftKey("corrupt", "java-basics"), "broken-json");
  assert.ok(readQuizDraft("corrupt", "java-basics", questions, storage).warning);
  const blocked = { getItem() { throw new Error("blocked"); }, setItem() { throw new Error("quota"); } };
  assert.equal(saveQuizDraft("draft-c", "java-basics", answers, blocked).ok, false);
  assert.deepEqual(readQuizDraft("draft-c", "java-basics", questions, blocked).answers, answers);
  clearQuizDraft("draft-a", "java-basics", storage);
  assert.deepEqual(readQuizDraft("draft-a", "java-basics", questions, storage).answers, {});
});
