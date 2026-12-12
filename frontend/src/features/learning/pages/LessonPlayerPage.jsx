import { Navigate, useLocation, useParams } from "react-router-dom";
import { useRef } from 'react';
import { useCourse } from "../../../hooks/useCourses.js";
import useLearning from "../../../hooks/useLearning.js";
import { courseLessons, formatDuration, lessonSeconds } from "../../courses/lib/courseOverview.js";
import Breadcrumbs from "../../../components/layout/Breadcrumbs.jsx";
import PageHeader from "../../../components/ui/PageHeader.jsx";
import Button from "../../../components/ui/Button.jsx";
import Skeleton from "../../../components/ui/Skeleton.jsx";
import ErrorState from "../../../components/ui/ErrorState.jsx";
import EmptyState from "../../../components/ui/EmptyState.jsx";
import LessonVideo from "../components/LessonVideo.jsx";
import PlayerSyllabus from "../components/PlayerSyllabus.jsx";
import LessonCompletion from "../components/LessonCompletion.jsx";
import LessonResume from "../components/LessonResume.jsx";
import LessonNavigation from "../components/LessonNavigation.jsx";
import LessonShortcuts from '../components/LessonShortcuts.jsx';

export default function LessonPlayerPage() {
  const { courseId, lectureId } = useParams();
  const location = useLocation();
  const completionRef = useRef(null);
  const { course, loading, error, retry } = useCourse(courseId);
  const learning = useLearning();
  const coursePath = `/course-page/${encodeURIComponent(courseId)}`;
  const layout = "mx-auto min-h-[70vh] max-w-7xl px-4 pb-12 pt-28 sm:px-6";

  if (loading || !learning.isLoaded) return <main id="main-content" tabIndex={-1} className={layout}><p role="status">Loading lesson…</p><Skeleton className="mt-4 aspect-video w-full" /></main>;
  if (!course) return <main id="main-content" tabIndex={-1} className={layout}><PageHeader title="Course unavailable" /><ErrorState message={error || "This course could not be found. Choose another course or retry."} onRetry={retry} /><Button to="/my-learning" variant="secondary">Back to My Learning</Button></main>;
  if (learning.error) return <main id="main-content" tabIndex={-1} className={layout}><PageHeader title="Learning data unavailable" /><ErrorState message={learning.error} onRetry={learning.retry} retryLabel="Check browser storage again" /><Button to={coursePath} variant="secondary">Back to course</Button></main>;
  if (!learning.state[courseId]) return <Navigate to={coursePath} state={{ ...location.state, learningNotice: "enrol-required" }} replace />;
  const lessons = courseLessons(course);
  const index = lessons.findIndex((lesson) => lesson.lectureId === lectureId);
  const lesson = lessons[index];
  if (!lesson) return <main id="main-content" tabIndex={-1} className={layout}><EmptyState title={lessons.length ? "Lesson not found" : "No lessons available"} description="Choose a lesson from this course's chapter list." action={<Button to={`${coursePath}#course-chapters`}>Back to course chapters</Button>} /></main>;

  return <main id="main-content" tabIndex={-1} className={layout}>
    <Breadcrumbs items={[{ label: "My Learning", to: "/my-learning" }, { label: course.courseTitle, to: coursePath }, { label: lesson.lectureTitle }]} />
    <PageHeader title={lesson.lectureTitle} description={`${course.courseTitle} · Lesson ${index + 1} of ${lessons.length} · ${formatDuration(lessonSeconds(lesson))}`} />
    {learning.warning && <p role="status" className="mb-6 rounded-control border border-amber-200 p-4 text-amber-100">{learning.warning}</p>}
    <LessonResume key={`${learning.userId}:${courseId}:${lectureId}`} courseId={courseId} lectureId={lectureId} setLast={learning.setLast} />
    <div className="grid min-w-0 items-start gap-8 lg:grid-cols-[minmax(0,1fr)_20rem]">
      <div className="min-w-0">
        <LessonVideo key={`${courseId}:${lectureId}`} lesson={lesson} courseTitle={course.courseTitle} />
        <LessonCompletion key={`${learning.userId}:${courseId}:${lectureId}`} course={course} lesson={lesson} learning={learning} completionRef={completionRef} />
        <LessonNavigation course={course} lectureId={lectureId} />
        <LessonShortcuts key={learning.userId} userId={learning.userId} course={course} lectureId={lectureId} completed={learning.state[courseId].completedLectureIds.includes(lectureId)} completionRef={completionRef} />
        <div className="mt-6"><Button to={coursePath} variant="secondary">Back to course</Button></div>
      </div>
      <PlayerSyllabus key={courseId} course={course} lectureId={lectureId} completedLectureIds={learning.state[courseId].completedLectureIds} />
    </div>
  </main>;
}
