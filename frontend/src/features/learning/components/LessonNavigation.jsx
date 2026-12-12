import { useId } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Button from "../../../components/ui/Button.jsx";
import { adjacentLessons, courseQuizPath, hasCourseQuiz, lessonPlayerPath } from "../../../lib/learningNavigation.js";

export default function LessonNavigation({ course, lectureId }) {
  const { previous, next } = adjacentLessons(course, lectureId);
  const endId = useId();
  return <nav aria-label="Lesson navigation" className="mt-6 space-y-4">
    <div className="grid grid-cols-2 gap-3">
      {previous ? <Button to={lessonPlayerPath(course.id, previous.lectureId)} variant="secondary"><ArrowLeft size={20} aria-hidden="true" />Previous lesson</Button> : <Button disabled variant="secondary" aria-describedby={endId}><ArrowLeft size={20} aria-hidden="true" />Previous lesson</Button>}
      {next ? <Button to={lessonPlayerPath(course.id, next.lectureId)}>Next lesson<ArrowRight size={20} aria-hidden="true" /></Button> : <Button disabled aria-describedby={endId}>Next lesson<ArrowRight size={20} aria-hidden="true" /></Button>}
    </div>
    {(!previous || !next) && <p id={endId} className="text-sm text-muted">{!previous && !next ? "This is the only lesson in this course." : !previous ? "This is the first lesson; there is no previous lesson." : "This is the last lesson; there is no next lesson."}</p>}
    {!next && (hasCourseQuiz(course.id) ? <Button to={courseQuizPath(course.id)} className="w-full sm:w-auto">Take the quiz</Button> : <Button to="/my-learning" className="w-full sm:w-auto">Back to My Learning</Button>)}
  </nav>;
}
