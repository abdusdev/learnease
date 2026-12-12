import { useState } from "react";

export default function QuizAttempt({ questions }) {
  const [answers, setAnswers] = useState({});
  const answered = questions.filter((question) => Number.isInteger(answers[question.id])).length;
  return <form onSubmit={(event) => event.preventDefault()} className="space-y-6">
    <p role="status" aria-live="polite" className="font-semibold">{answered} of {questions.length} answered</p>
    {questions.map((question, index) => <fieldset key={question.id} id={`question-${question.id}`} className="min-w-0 rounded-panel border border-slate-600 bg-surface p-4 sm:p-6">
      <legend className="max-w-full px-2 font-semibold [overflow-wrap:anywhere]">{index + 1}. {question.question}</legend>
      <div className="space-y-3">{question.options.map((option, optionIndex) => <label key={optionIndex} className="flex min-h-11 cursor-pointer items-start gap-3 rounded-control border border-slate-500 bg-field p-3 has-[:checked]:border-blue-200 has-[:checked]:ring-1 has-[:checked]:ring-blue-200">
        <input type="radio" name={question.id} value={optionIndex} checked={answers[question.id] === optionIndex} onChange={() => setAnswers((previous) => ({ ...previous, [question.id]: optionIndex }))} className="mt-1 h-5 w-5 shrink-0 accent-blue-600" />
        <span className="min-w-0 whitespace-pre-wrap [overflow-wrap:anywhere]">{option}</span>
      </label>)}</div>
    </fieldset>)}
  </form>;
}
