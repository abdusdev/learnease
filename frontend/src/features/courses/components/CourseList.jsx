import { useCourses } from "../../../hooks/useCourses.js";
import PageHeader from "../../../components/ui/PageHeader.jsx";
import CourseCard from "./CourseCard.jsx";
import CourseSyncStatus from "./CourseSyncStatus.jsx";

export default function CourseList() {
  const { courses, loading, error, retry } = useCourses();
  return <main className="mx-auto min-h-[70vh] max-w-7xl px-4 pb-12 pt-28 sm:px-6">
    <PageHeader title="Courses" description="Choose a free coding path and explore its lessons." />
    <CourseSyncStatus loading={loading} error={error} onRetry={retry} />
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{courses.map((course) => <CourseCard key={course.id} course={course} />)}</div>
  </main>;
}