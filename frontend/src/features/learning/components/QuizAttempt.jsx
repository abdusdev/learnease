import { useState } from "react";
import Button from "../../../components/ui/Button.jsx";
import FormField from "../../../components/ui/FormField.jsx";
import ConfirmDialog from "../../../components/ui/ConfirmDialog.jsx";
import useUnsavedChanges from "../../../hooks/useUnsavedChanges.js";
import { unansweredQuestions } from "../lib/quizAnswers.js";
import { readQuizDraft, saveQuizDraft } from "../lib/quizDraft.js";

export default function QuizAttempt({ questions, userId, courseId, onSubmit }) {
  const [initial] = useState(() => readQuizDraft(userId, courseId, questions));
  const [answers, setAnswers] = useState(initial.answers);
  const [warning, setWarning] = useState(initial.warning);
  const [attempted, setAttempted] = useState(false);
  const answered = questions.filter((question) => Number.isInteger(answers[question.id])).length;
  const missing = unansweredQuestions(questions, answers);
  const guard = useUnsavedChanges(answered > 0);
  const focusQuestion = (id) => {
    const field = document.getElementById(`question-${id}`);
    field?.scrollIntoView({ block: "start" });
    field?.querySelector("input")?.focus({ preventScroll: true });
  };
  const submit = (event) => {
    event.preventDefault();
    setAttempted(true);
    if (missing.length) { focusQuestion(missing[0].id); return; }
    onSubmit?.({ ...answers });
  };
  const choose = (id, value) => {
    const next = { ...answers, [id]: value };
    setAnswers(next);
    setWarning(saveQuizDraft(userId, courseId, next).warning);
  };
  return <form onSubmit={submit} noValidate className="space-y-6">
    <p role="status" aria-live="polite" className="font-semibold">{answered} of {questions.length} answered</p>
    {warning ? <p role="status" className="text-amber-200">{warning}</p> : answered > 0 && <p className="text-sm text-muted">A draft is kept in this tab until you submit. Your score is saved only after submission.</p>}
    {attempted && missing.length > 0 && <div role="alert" className="rounded-control border border-red-200 p-4"><h2 className="mb-2 font-semibold">Answer {missing.length} remaining {missing.length === 1 ? "question" : "questions"} before submitting.</h2><ul className="flex flex-wrap gap-3">{missing.map((question) => <li key={question.id}><button type="button" onClick={() => focusQuestion(question.id)} className="min-h-11 rounded px-2 underline">Question {questions.indexOf(question) + 1}</button></li>)}</ul></div>}
    {questions.map((question, index) => <FormField group key={question.id} id={`question-${question.id}`} label={`${index + 1}. ${question.question}`} error={attempted && missing.includes(question) ? "Choose one answer for this question." : ""} className="min-w-0 scroll-mt-24 rounded-panel border border-slate-600 bg-surface p-4 sm:p-6">
      <div className="space-y-3">{question.options.map((option, optionIndex) => <label key={optionIndex} className="flex min-h-11 cursor-pointer items-start gap-3 rounded-control border border-slate-500 bg-field p-3 has-[:checked]:border-blue-200 has-[:checked]:ring-1 has-[:checked]:ring-blue-200">
        <input type="radio" name={question.id} value={optionIndex} checked={answers[question.id] === optionIndex} onChange={() => choose(question.id, optionIndex)} aria-invalid={attempted && missing.includes(question)} aria-describedby={attempted && missing.includes(question) ? `question-${question.id}-error` : undefined} className="mt-1 h-5 w-5 shrink-0 accent-blue-600" />
        <span className="min-w-0 whitespace-pre-wrap [overflow-wrap:anywhere]">{option}</span>
      </label>)}</div>
    </FormField>)}
    <Button type="submit">Submit quiz</Button>
    <ConfirmDialog open={guard.blocked} title="Leave this quiz?" description={warning ? "Your answers have not been submitted. Leaving may discard this attempt." : "Your answers have not been submitted. A draft is kept in this tab if you return."} onConfirm={guard.leave} onCancel={guard.stay} />
  </form>;
}
