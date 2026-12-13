import { getCourseQuiz } from '../../../lib/courseQuiz.js';
import { useState } from "react";
import { Text } from "@mantine/core";
import { toast } from "react-toastify";
import QuizAttempt from "./QuizAttempt.jsx";
import QuizResults from "./QuizResults.jsx";
import { scoreQuiz } from "../lib/quizScore.js";
import { clearQuizDraft } from "../lib/quizDraft.js";

export default function QuizSession({ course, learning }) {
  const questions = getCourseQuiz(course);
  const [attempt, setAttempt] = useState(null);
  const record = learning.state[course.id];
  const save = (result) => {
    const outcome = learning.saveQuiz(course.id, result.percent);
    setAttempt({ result, saved: outcome.ok, saveError: outcome.error || "" });
    if (outcome.ok) {
      clearQuizDraft(learning.userId, course.id);
      toast.dismiss(`quiz-save-error-${learning.userId}-${course.id}`);
      toast.success("Quiz submitted. Your best score is saved.", { toastId: `quiz-saved-${learning.userId}-${course.id}` });
    } else toast.error(outcome.error, { toastId: `quiz-save-error-${learning.userId}-${course.id}` });
  };
  const submit = (answers) => {
    const result = scoreQuiz(questions, answers);
    if (result.ok) save(result);
  };
  const retry = () => {
    clearQuizDraft(learning.userId, course.id);
    setAttempt(null);
    requestAnimationFrame(() => {
      const question = document.getElementById(`question-${questions[0].id}`);
      question?.scrollIntoView({ block: "start" });
      question?.querySelector("input")?.focus({ preventScroll: true });
    });
  };
  if (attempt) return <QuizResults course={course} questions={questions} record={record} {...attempt} onSave={() => save(attempt.result)} onRetry={retry} />;
  return <>{record.quizBest !== null && <Text mb="lg" fw={550}>Best saved score: {record.quizBest}%</Text>}<QuizAttempt questions={questions} userId={learning.userId} courseId={course.id} onSubmit={submit} /></>;
}
