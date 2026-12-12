import { Link, useLocation, useParams } from "react-router-dom";
import { useEffect } from "react";
import { BookOpen, Clock, GraduationCap } from "lucide-react";
import { useCourse } from "../../../hooks/useCourses.js";
import { rememberCourse } from "../../../lib/learningStore.js";
import Breadcrumbs from "../../../components/layout/Breadcrumbs.jsx";
import PageHeader from "../../../components/ui/PageHeader.jsx";
import Badge from "../../../components/ui/Badge.jsx";
import Card from "../../../components/ui/Card.jsx";
import Button from "../../../components/ui/Button.jsx";
import Skeleton from "../../../components/ui/Skeleton.jsx";
import ErrorState from "../../../components/ui/ErrorState.jsx";
import { courseDuration, courseLessons } from "../lib/courseOverview.js";
import SideCard from "./SideCard.jsx";
import SyllabusList from "./SyllabusList.jsx";
import useLearning from "../../../hooks/useLearning.js";

export default function CoursePageComponent() {
  const { id } = useParams();
  const location = useLocation();
  const catalogueSearch = typeof location.state?.catalogueSearch === "string" && location.state.catalogueSearch.startsWith("?") ? location.state.catalogueSearch : "";
  const { course, loading, error, retry } = useCourse(id);
  const learning = useLearning();
  const courseId = course?.id;
  const userId = learning.userId;
  const requestedLessonId = new URLSearchParams(location.search).get("lesson");
  const highlightedLessonId = courseLessons(course).some((lesson) => lesson.lectureId === requestedLessonId) ? requestedLessonId : null;
  useEffect(() => { if (courseId && userId) rememberCourse(userId, courseId); }, [courseId, userId]);
  useEffect(() => {
    if (!courseId || location.hash !== "#course-chapters") return;
    const frame = requestAnimationFrame(() => {
      const section = document.getElementById("course-chapters");
      section?.scrollIntoView({ block: "start" });
      const target = highlightedLessonId ? document.getElementById(`lesson-${highlightedLessonId}`) : section;
      target?.focus({ preventScroll: true });
      if (highlightedLessonId) target?.scrollIntoView({ block: "nearest" });
    });
    return () => cancelAnimationFrame(frame);
  }, [courseId, highlightedLessonId, location.hash]);
  if (loading) return <main id="main-content" tabIndex={-1} className="mx-auto min-h-screen max-w-7xl px-4 pb-12 pt-28 sm:px-6"><p role="status">Loading course…</p><Skeleton className="mt-6 h-10 w-2/3" /><Skeleton className="mt-4 h-60 w-full" /></main>;
  if (!course) return <main id="main-content" tabIndex={-1} className="mx-auto min-h-[70vh] max-w-7xl px-4 pb-12 pt-28 sm:px-6"><PageHeader title={error === "Course not found." ? "Course not found" : "Course unavailable"} /><ErrorState message={error || "This course is unavailable. Choose another course or try again."} onRetry={retry} /><Button to="/courselist" variant="secondary">Back to courses</Button></main>;
  const lessons = courseLessons(course);
  const outcomes = Array.isArray(course.whatYouWillLearn) ? course.whatYouWillLearn.filter((item) => typeof item === "string" && item.trim()) : [];
  return <main id="main-content" tabIndex={-1} className="mx-auto min-h-screen max-w-7xl px-4 pb-12 pt-28 sm:px-6">
    <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: "Courses", to: `/courselist${catalogueSearch}` }, { label: course.courseTitle }]} />
    <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_20rem]">
      <header className="min-w-0"><PageHeader title={course.courseTitle} description={course.shortDescription} /><div className="flex flex-wrap gap-3"><Badge icon={GraduationCap}>{course.level}</Badge><Badge icon={BookOpen}>{lessons.length} {lessons.length === 1 ? "lesson" : "lessons"}</Badge><Badge icon={Clock}>{courseDuration(course)}</Badge></div></header>
      <aside aria-label="Course enrolment and details" className="min-w-0 lg:col-start-2 lg:row-span-3 lg:row-start-1 lg:sticky lg:top-24"><SideCard data={course} /></aside>
      <div className="min-w-0 space-y-8 lg:col-start-1">
        <Card aria-labelledby="course-outcomes"><h2 id="course-outcomes" className="mb-4 text-2xl font-bold">What you will learn</h2>{outcomes.length ? <ul className="list-inside list-disc space-y-2 text-muted">{outcomes.map((outcome) => <li key={outcome}>{outcome}</li>)}</ul> : <p className="text-muted">Learning outcomes have not been added for this course.</p>}</Card>
        <section id="course-chapters" tabIndex={-1} aria-labelledby="chapters-title" className="scroll-mt-24"><h2 id="chapters-title" className="mb-4 text-2xl font-bold">Course chapters</h2>
          <SyllabusList key={courseId} course={course} currentLessonId={highlightedLessonId} completedLectureIds={learning.state[courseId]?.completedLectureIds} />
        </section>
        <section aria-labelledby="description-title"><h2 id="description-title" className="mb-4 text-2xl font-bold">About this course</h2>{course.courseDescription ? <div className="space-y-3 leading-relaxed text-muted [&_ul]:list-inside [&_ul]:list-disc" dangerouslySetInnerHTML={{ __html: course.courseDescription }} /> : <p className="text-muted">A full description has not been added.</p>}</section>
        <Link to={`/courselist${catalogueSearch}`} className="inline-flex min-h-11 items-center rounded underline">Back to courses</Link>
      </div>
    </div>
  </main>;
}
