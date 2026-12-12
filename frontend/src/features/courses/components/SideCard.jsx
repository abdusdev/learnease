import { useState } from "react";
import { BookOpen } from "lucide-react";
import Button from "../../../components/ui/Button.jsx";
import Card from "../../../components/ui/Card.jsx";
import Badge from "../../../components/ui/Badge.jsx";
import { courseLessons, youtubeLessonUrl } from "../lib/courseOverview.js";
import { useLocation } from "react-router-dom";
import { toast } from "react-toastify";
import { certificateStatus } from "../../../lib/learningStore.js";
import useLearning from "../../../hooks/useLearning.js";
import ErrorState from "../../../components/ui/ErrorState.jsx";
import StatusText from "../../../components/ui/StatusText.jsx";
import { certificatePath, continueCoursePath, courseQuizPath, hasCourseQuiz, lessonPlayerPath } from "../../../lib/learningNavigation.js";

export default function SideCard({ data }) {
  const thumbnail = data.courseThumbnail || data.img;
  const [failedImage, setFailedImage] = useState(null);
  const [saveError, setSaveError] = useState("");
  const location = useLocation();
  const learning = useLearning();
  const record = learning.state[data.id];
  const quizAvailable = hasCourseQuiz(data.id);
  const { eligible } = certificateStatus(data, record);
  const continuePath = continueCoursePath(data, record);
  const quizIsNext = continuePath === courseQuizPath(data.id);
  const returnTo = `${location.pathname}${location.search}${location.hash}`;
  const signInUrl = `/signin?reason=signin-required&redirect_url=${encodeURIComponent(returnTo)}`;
  const handleEnrol = () => {
    setSaveError("");
    const result = learning.enrol(data.id);
    if (!result.ok) {
      setSaveError(result.error);
      toast.error(result.error, { toastId: `enrol-error-${data.id}` });
      return;
    }
    toast.success(`You’re enrolled in ${data.courseTitle}.`, { toastId: `enrolled-${learning.userId}-${data.id}` });
  };
  const lessons = courseLessons(data);
  const reviewLesson = lessons.find((lesson) => lesson.lectureId === record?.lastLectureId) || lessons[0];
  const videoCount = lessons.filter((lesson) => youtubeLessonUrl(lesson.lectureUrl)).length;
  return <Card className="text-white">
    {thumbnail && failedImage !== thumbnail ? <img src={thumbnail} alt={`${data.courseTitle} course`} onError={() => setFailedImage(thumbnail)} className="h-44 w-full rounded-control object-cover" /> : <div role="img" aria-label="Course image unavailable" className="flex h-44 items-center justify-center rounded-control bg-slate-800"><BookOpen size={40} aria-hidden="true" /></div>}
    <div className="mt-6 space-y-4">
      {location.state?.learningNotice === "enrol-required" && !record && <p role="status" className="rounded-control border border-blue-300 p-3 text-sm text-blue-100">Enrol in this course to open its lessons.</p>}
      {location.state?.learningNotice === "quiz-enrol-required" && !record && <p role="status" className="rounded-control border border-blue-300 p-3 text-sm text-blue-100">Enrol in this course to take its quiz.</p>}
      <Badge icon={BookOpen}>Free course</Badge>
      {!learning.isLoaded ? <Button disabled className="w-full">Checking enrolment…</Button>
        : !lessons.length ? <Button disabled className="w-full">No lessons available</Button>
          : !learning.userId ? <Button to={signInUrl} className="w-full">Sign in to enrol</Button>
          : record ? <><StatusText state="complete" role="status" className="text-sm text-muted">You’re enrolled in this course.</StatusText>{eligible && <Button to={certificatePath(data.id)} className="w-full">View certificate</Button>}<Button to={continuePath} state={location.state} variant={eligible ? "secondary" : "primary"} className="w-full">{quizIsNext ? "Take the quiz" : "Continue learning"}</Button>{quizIsNext && <Button to={lessonPlayerPath(data.id, reviewLesson.lectureId)} variant="secondary" className="w-full">Review lessons</Button>}{quizAvailable && !quizIsNext && <Button to={courseQuizPath(data.id)} variant="secondary" className="w-full">Take the quiz</Button>}</>
            : <Button onClick={handleEnrol} className="w-full" disabled={Boolean(learning.error)}>Enrol in course</Button>}
      {!lessons.length && <p className="text-sm text-muted">Enrolment opens when this course has lessons.</p>}
      {learning.warning && <p role="status" className="text-sm text-amber-200">{learning.warning}</p>}
      {(learning.error || saveError) && <ErrorState message={learning.error || saveError} onRetry={() => { setSaveError(""); learning.retry(); }} retryLabel="Check browser storage again" />}
      <h2 className="text-lg font-semibold">Included in this course</h2>
      <ul className="list-inside list-disc space-y-2 text-sm text-muted"><li>{videoCount ? `${videoCount} YouTube lessons` : "Course outline"}</li>{quizAvailable && <li>5-question practice quiz</li>}<li>Topics grouped into chapters</li><li>Study at your own pace</li></ul>
      <p className="text-sm text-muted">Enrolled students watch lessons here in LearnEase.</p>
    </div>
  </Card>;
}
