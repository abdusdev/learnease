import useLearning from "../../../hooks/useLearning.js";
import { certificateStatus, nextLecture } from "../../../lib/learningStore.js";
import { certificatePath, continueCoursePath, hasCourseQuiz } from "../../../lib/learningNavigation.js";
import PageHeader from "../../../components/ui/PageHeader.jsx";
import Button from "../../../components/ui/Button.jsx";
import Card from "../../../components/ui/Card.jsx";
import Skeleton from "../../../components/ui/Skeleton.jsx";
import EmptyState from "../../../components/ui/EmptyState.jsx";
import ErrorState from "../../../components/ui/ErrorState.jsx";
import CourseCard from "../../courses/components/CourseCard.jsx";
import CourseProgress from "../components/CourseProgress.jsx";
import LearningSummary from "../components/LearningSummary.jsx";
import CourseAchievements from "../components/CourseAchievements.jsx";
import { learningSummary } from "../lib/learningSummary.js";
import CourseMenu from '../components/CourseMenu.jsx';

export default function MyLearningPage() {
  const learning = useLearning();
  const enrolments = Object.entries(learning.state).sort((a, b) => Date.parse(b[1].enrolledAt) - Date.parse(a[1].enrolledAt));
  return <main id="main-content" tabIndex={-1} className="mx-auto min-h-[70vh] max-w-7xl px-4 pb-12 pt-28 sm:px-6">
    <PageHeader title="My Learning" description="Your enrolled courses. Progress is saved in this browser for your account." />
    {!learning.isLoaded ? <><p role="status">Loading your learning…</p><Skeleton className="mt-4 h-64 w-full" /></>
      : learning.error ? <><ErrorState message={learning.error} onRetry={learning.retry} retryLabel="Check browser storage again" /><Button to="/courselist" variant="secondary">Browse courses</Button></>
        : <>
          {learning.warning && <p role="status" className="mb-6 rounded-control border border-amber-200 p-4 text-amber-100">{learning.warning}</p>}
          <LearningSummary summary={learningSummary(learning.state, learning.courses)} loading={learning.coursesLoading} />
          {enrolments.length === 0 ? <EmptyState title="No enrolled courses yet" description="Choose a course and select Enrol in course to keep it here." action={<Button to="/courselist">Browse courses</Button>} />
            : <section aria-labelledby="enrolled-courses"><h2 id="enrolled-courses" className="sr-only">Enrolled courses</h2><div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{enrolments.map(([courseId, record]) => {
              const course = learning.courses.find((item) => item.id === courseId);
              if (!course) return <Card key={courseId}>{learning.coursesLoading ? <><p role="status">Loading enrolled course…</p><Skeleton className="mt-4 h-40 w-full" /></> : <><h3 className="mb-3 text-xl font-semibold">Saved course unavailable</h3><p className="text-muted">Your progress is still saved. Reconnect to load this course, or browse another course.</p><CourseAchievements record={record} /><Button variant="secondary" className="mt-4" onClick={learning.retryCourses}>Retry course loading</Button><div className="mt-3"><Button to="/courselist" variant="secondary">Browse courses</Button></div><CourseMenu name="Saved course unavailable" onLeave={() => learning.leaveCourse(courseId, "Saved course unavailable")} /></>}</Card>;
              const next = nextLecture(course, record);
              const { eligible } = certificateStatus(course, record);
              const actionLabel = eligible ? "View certificate" : next ? "Continue learning" : hasCourseQuiz(courseId) ? "Take the quiz" : "Review lessons";
              return <div key={courseId} className="flex min-w-0 flex-col"><div className="flex-1"><CourseCard course={course} to={eligible ? certificatePath(courseId) : continueCoursePath(course, record)} actionLabel={actionLabel}><CourseProgress course={course} record={record} /><CourseAchievements course={course} record={record} /></CourseCard></div><CourseMenu name={course.courseTitle} onLeave={() => learning.leaveCourse(courseId, course.courseTitle)} /></div>;
            })}</div></section>}
        </>}
  </main>;
}
