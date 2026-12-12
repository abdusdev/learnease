import { Navigate, useLocation, useParams } from "react-router-dom";
import { useCourse } from "../../../hooks/useCourses.js";
import useLearning from "../../../hooks/useLearning.js";
import { quizzes } from "../../../data/quizzes.js";
import Breadcrumbs from "../../../components/layout/Breadcrumbs.jsx";
import PageHeader from "../../../components/ui/PageHeader.jsx";
import Button from "../../../components/ui/Button.jsx";
import Skeleton from "../../../components/ui/Skeleton.jsx";
import ErrorState from "../../../components/ui/ErrorState.jsx";
import EmptyState from "../../../components/ui/EmptyState.jsx";
import QuizSession from "../components/QuizSession.jsx";

export default function CourseQuizPage() {
  const { courseId } = useParams();
  const location = useLocation();
  const { course, loading, error, retry } = useCourse(courseId);
  const learning = useLearning();
  const coursePath = `/course-page/${encodeURIComponent(courseId)}`;
  const layout = "mx-auto min-h-[70vh] max-w-3xl px-4 pb-12 pt-28 sm:px-6";
  if (loading || !learning.isLoaded) return <main id="main-content" tabIndex={-1} className={layout}><p role="status">Loading quiz…</p><Skeleton className="mt-4 h-64 w-full" /></main>;
  if (!course) return <main id="main-content" tabIndex={-1} className={layout}><PageHeader title="Course unavailable" /><ErrorState message={error || "This course could not be found. Choose another course or retry."} onRetry={retry} /><Button to="/my-learning" variant="secondary">Back to My Learning</Button></main>;
  if (learning.error) return <main id="main-content" tabIndex={-1} className={layout}><PageHeader title="Learning data unavailable" /><ErrorState message={learning.error} onRetry={learning.retry} retryLabel="Check browser storage again" /><Button to={coursePath} variant="secondary">Back to course</Button></main>;
  if (!learning.state[courseId]) return <Navigate to={coursePath} state={{ ...location.state, learningNotice: "quiz-enrol-required" }} replace />;
  const questions = Object.hasOwn(quizzes, courseId) ? quizzes[courseId] : null;
  if (!questions?.length) return <main id="main-content" tabIndex={-1} className={layout}><EmptyState title="Quiz unavailable" description="No quiz has been published for this course. Your lesson progress is still saved." action={<Button to={coursePath}>Back to course</Button>} /><Button to="/my-learning" variant="secondary">My Learning</Button></main>;
  return <main id="main-content" tabIndex={-1} className={layout}>
    <Breadcrumbs items={[{ label: "My Learning", to: "/my-learning" }, { label: course.courseTitle, to: coursePath }, { label: "Course quiz" }]} />
    <PageHeader title={`${course.courseTitle} quiz`} description={`${questions.length} questions. Choose one answer for each. You can take the quiz any time after enrolling.`} />
    {learning.warning && <p role="status" className="mb-6 rounded-control border border-amber-200 p-4 text-amber-100">{learning.warning}</p>}
    <QuizSession key={`${learning.userId}:${courseId}`} questions={questions} course={course} learning={learning} />
    <div className="mt-6"><Button to={coursePath} variant="secondary">Back to course</Button></div>
  </main>;
}
