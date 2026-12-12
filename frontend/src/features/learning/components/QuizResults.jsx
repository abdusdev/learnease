import { useEffect, useRef, useState } from "react";
import { CheckCircle2, CircleX } from "lucide-react";
import Button from "../../../components/ui/Button.jsx";
import Card from "../../../components/ui/Card.jsx";
import ErrorState from "../../../components/ui/ErrorState.jsx";
import ConfirmDialog from "../../../components/ui/ConfirmDialog.jsx";
import useUnsavedChanges from "../../../hooks/useUnsavedChanges.js";
import { certificatePath } from "../../../lib/learningNavigation.js";
import { certificateStatus } from "../../../lib/learningStore.js";
import { QUIZ_PASS_PERCENT } from "../lib/quizScore.js";

export default function QuizResults({ course, questions, result, saved, saveError, record, onSave, onRetry }) {
  const heading = useRef(null);
  const [retryRequested, setRetryRequested] = useState(false);
  const guard = useUnsavedChanges(!saved);
  useEffect(() => { heading.current?.focus(); heading.current?.scrollIntoView({ block: "start" }); }, []);
  const { eligible } = certificateStatus(course, record);
  const StatusIcon = result.passed ? CheckCircle2 : CircleX;

  return <section aria-labelledby="quiz-results-title" className="space-y-6">
    <Card className="space-y-4">
      <h2 id="quiz-results-title" ref={heading} tabIndex={-1} className="scroll-mt-24 text-2xl font-bold">Quiz results</h2>
      <p className="text-2xl font-semibold">{result.percent}% — {result.correct} of {result.total} correct</p>
      <p className="flex items-center gap-2 font-semibold"><StatusIcon aria-hidden="true" size={22} />{result.passed ? "Passed" : "Not passed yet"}</p>
      <p className="text-sm text-muted">Pass mark: {QUIZ_PASS_PERCENT}%. Review the explanations and retry whenever you are ready.</p>
      <p className="font-semibold">{record.quizBest === null ? "No saved score yet." : `Best saved score: ${record.quizBest}%`}</p>
      {saved ? <p role="status" className="text-sm text-muted">Your best score is saved for this account in this browser.</p> : <ErrorState message={`This result has not been saved. ${saveError}`} onRetry={onSave} retryLabel="Retry saving result" />}
      <p className="text-sm text-muted">{eligible ? "Certificate requirements met: all lessons complete and a saved quiz score of at least 60%." : "To meet the certificate requirements, complete all lessons and save a quiz score of at least 60%."}</p>
      <div className="flex flex-wrap gap-3">{eligible && <Button to={certificatePath(course.id)}>View certificate</Button>}<Button variant={eligible ? "secondary" : "primary"} onClick={() => saved ? onRetry() : setRetryRequested(true)}>Retry quiz</Button>{!eligible && <Button to={certificatePath(course.id)} variant="secondary">Certificate requirements</Button>}<Button to={`/course-page/${encodeURIComponent(course.id)}`} variant="secondary">Back to course</Button><Button to="/my-learning" variant="secondary">My Learning</Button></div>
    </Card>
    <h2 className="text-2xl font-bold">Answer review</h2>
    <ol className="space-y-6">{questions.map((question, index) => {
      const review = result.reviews[index];
      const Icon = review.correct ? CheckCircle2 : CircleX;
      return <li key={question.id}><Card className="space-y-3 [overflow-wrap:anywhere]">
        <h3 className="font-semibold">{index + 1}. {question.question}</h3>
        <p className="flex items-center gap-2 font-semibold"><Icon size={20} aria-hidden="true" />{review.correct ? "Correct" : "Incorrect"}</p>
        <p className="whitespace-pre-wrap"><strong>Your answer:</strong> {question.options[review.answerIndex]}</p>
        <p className="whitespace-pre-wrap"><strong>Correct answer:</strong> {question.options[question.correctIndex]}</p>
        <p className="text-muted">{question.explanation}</p>
      </Card></li>;
    })}</ol>
    <ConfirmDialog open={guard.blocked || retryRequested} title={retryRequested ? "Discard this unsaved result?" : "Leave this quiz?"} description={retryRequested ? "This score has not been saved. Retry saving it or choose Retry quiz to start a new attempt." : "This result has not been saved. Stay to retry saving it, or leave and return to the answer draft in this tab."} confirmLabel={retryRequested ? "Retry quiz" : "Leave quiz"} cancelLabel={retryRequested ? "Keep result" : "Stay on quiz"} onConfirm={() => { if (retryRequested) { setRetryRequested(false); onRetry(); } else guard.leave(); }} onCancel={() => retryRequested ? setRetryRequested(false) : guard.stay()} />
  </section>;
}
