import { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { toast } from "react-toastify";
import Button from "../../../components/ui/Button.jsx";
import Card from "../../../components/ui/Card.jsx";
import ErrorState from "../../../components/ui/ErrorState.jsx";
import CourseProgress from "./CourseProgress.jsx";

export default function LessonCompletion({ course, lesson, learning, completionRef }) {
  const [saveError, setSaveError] = useState("");
  const record = learning.state[course.id];
  const completed = record.completedLectureIds.includes(lesson.lectureId);
  const toggleComplete = () => {
    setSaveError("");
    const result = completed ? learning.unmark(course.id, lesson.lectureId) : learning.markComplete(course.id, lesson.lectureId);
    if (!result.ok) {
      setSaveError(result.error);
      toast.error(result.error, { toastId: `completion-error-${course.id}-${lesson.lectureId}` });
      return;
    }
    toast.success(completed ? "Completion undone. Progress saved." : "Lesson completed. Progress saved.");
  };

  return <Card className="mt-6 space-y-4" aria-label="Lesson completion and course progress">
    <h2 className="text-xl font-semibold">Your progress</h2>
    <CourseProgress course={course} record={record} />
    <Button ref={completionRef} onClick={toggleComplete} aria-pressed={completed} variant={completed ? "secondary" : "primary"} className="w-full sm:w-auto">{completed && <CheckCircle2 size={20} aria-hidden="true" />}{completed ? "Completed - undo" : "Mark as complete"}</Button>
    <p className="text-sm text-muted">Mark the lesson when you have finished studying it. You can undo completion at any time.</p>
    {saveError && <ErrorState message={saveError} onRetry={() => { setSaveError(""); learning.retry(); }} retryLabel="Check browser storage again" />}
  </Card>;
}
