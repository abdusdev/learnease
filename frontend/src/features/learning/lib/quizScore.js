import { unansweredQuestions, validQuizAnswers } from "./quizAnswers.js";

export const QUIZ_PASS_PERCENT = 60;

export function scoreQuiz(questions, input) {
  const answers = validQuizAnswers(questions, input);
  const missing = unansweredQuestions(questions, answers);
  if (!questions.length || missing.length) return { ok: false, missing: missing.map((question) => question.id) };
  const reviews = questions.map((question) => ({ questionId: question.id, answerIndex: answers[question.id], correct: answers[question.id] === question.correctIndex }));
  const correct = reviews.filter((review) => review.correct).length;
  const percent = Math.round(correct / questions.length * 100);
  return { ok: true, correct, total: questions.length, percent, passed: percent >= QUIZ_PASS_PERCENT, reviews };
}
