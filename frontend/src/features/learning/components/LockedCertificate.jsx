import { CheckCircle2, LockKeyhole } from "lucide-react";
import Button from "../../../components/ui/Button.jsx";
import Card from "../../../components/ui/Card.jsx";
import { certificateStatus, nextLecture } from "../../../lib/learningStore.js";
import { courseQuizPath, hasCourseQuiz, lessonPlayerPath } from "../../../lib/learningNavigation.js";
import { QUIZ_PASS_PERCENT } from "../../../lib/learningRules.js";

export default function LockedCertificate({ course, record }) {
  const status = certificateStatus(course, record);
  const next = nextLecture(course, record);
  const coursePath = `/course-page/${encodeURIComponent(course.id)}`;
  return <Card className="space-y-6" aria-labelledby="certificate-locked-title">
    <h2 id="certificate-locked-title" className="flex items-center gap-2 text-2xl font-bold"><LockKeyhole aria-hidden="true" />Certificate locked</h2>
    <p className="text-muted">Complete these requirements to unlock your course certificate.</p>
    {!status.enrolled && <section className="space-y-3"><h3 className="font-semibold">Enrol in this course</h3><p className="text-muted">Enrol first to save your lessons and quiz result for this account.</p><Button to={coursePath}>Enrol in course</Button></section>}
    <section className="space-y-3 border-t border-slate-600 pt-5">
      <h3 className="flex items-center gap-2 font-semibold">{status.lessonsComplete && <CheckCircle2 size={20} aria-hidden="true" />}{status.lessonsComplete ? "All lessons complete" : "Complete all lessons"}</h3>
      {status.total > 0 ? <p className="text-muted">{status.remaining} {status.remaining === 1 ? "lesson" : "lessons"} left — {status.completed} of {status.total} complete.</p> : <p className="text-muted">This course has no lessons available yet. View the course or choose another course.</p>}
      {status.enrolled && status.remaining > 0 && next && <Button to={lessonPlayerPath(course.id, next.lectureId)}>Finish lessons</Button>}
      {status.total === 0 && <Button to={coursePath} variant="secondary">View course</Button>}
    </section>
    <section className="space-y-3 border-t border-slate-600 pt-5">
      <h3 className="flex items-center gap-2 font-semibold">{status.quizPassed && <CheckCircle2 size={20} aria-hidden="true" />}{status.quizPassed ? "Quiz passed" : "Pass the quiz"}</h3>
      <p className="text-muted">{record?.quizBest == null ? "No saved quiz score yet." : `Best saved score: ${record.quizBest}%.`} The pass mark is {QUIZ_PASS_PERCENT}%.</p>
      {status.enrolled && !status.quizPassed && (hasCourseQuiz(course.id) ? <Button to={courseQuizPath(course.id)}>Pass the quiz</Button> : <><p className="text-muted">No quiz has been published for this course. Your lesson progress is still saved.</p><Button to={coursePath} variant="secondary">View course</Button></>)}
    </section>
    <div className="flex flex-wrap gap-3 border-t border-slate-600 pt-5"><Button to={coursePath} variant="secondary">Back to course</Button><Button to="/my-learning" variant="secondary">My Learning</Button></div>
  </Card>;
}
