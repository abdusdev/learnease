import test from "node:test";
import assert from "node:assert/strict";
import { quizzes } from "../../../testFixtures/courses.js";
import { scoreQuiz } from "./quizScore.js";

test("all-right/all-wrong answers score 100/0 for every course with aligned reviews", () => {
  for (const questions of Object.values(quizzes)) {
    const right = scoreQuiz(questions, Object.fromEntries(questions.map((question) => [question.id, question.correctIndex])));
    const wrong = scoreQuiz(questions, Object.fromEntries(questions.map((question) => [question.id, (question.correctIndex + 1) % 4])));
    assert.equal(right.percent, 100);
    assert.equal(right.correct, 5);
    assert.equal(right.passed, true);
    assert.equal(wrong.percent, 0);
    assert.equal(wrong.correct, 0);
    assert.equal(wrong.passed, false);
    assert.deepEqual(right.reviews.map((review) => review.questionId), questions.map((question) => question.id));
    assert.ok(right.reviews.every((review) => review.correct));
    assert.ok(wrong.reviews.every((review) => !review.correct));
  }
});

test("60 percent passes, 40 percent does not, and incomplete/invalid attempts cannot be graded", () => {
  const questions = quizzes["java-basics"];
  const answers = (count) => Object.fromEntries(questions.map((question, index) => [question.id, index < count ? question.correctIndex : (question.correctIndex + 1) % 4]));
  assert.equal(scoreQuiz(questions, answers(3)).percent, 60);
  assert.equal(scoreQuiz(questions, answers(3)).passed, true);
  assert.equal(scoreQuiz(questions, answers(2)).passed, false);
  assert.equal(scoreQuiz(questions, {}).ok, false);
  assert.equal(scoreQuiz(questions, { [questions[0].id]: 99 }).missing.length, 5);
  assert.equal(scoreQuiz([], {}).ok, false);
});
