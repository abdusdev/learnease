import { useCourses } from "../../../hooks/useCourses.js";
import Button from "../../../components/ui/Button.jsx";
import CourseCard from "./CourseCard.jsx";
import CourseSyncStatus from "./CourseSyncStatus.jsx";

export default function FeaturedCourses() {
  const { courses, loading, error, retry } = useCourses();
  return <section aria-labelledby="featured-courses" className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
    <h2 id="featured-courses" className="mb-6 text-2xl font-bold">Explore coding courses</h2>
    <CourseSyncStatus loading={loading} error={error} onRetry={retry} />
    <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">{courses.slice(0, 4).map((course) => <CourseCard key={course.id} course={course} />)}</div>
    <div className="mt-6"><Button to="/courselist" variant="secondary">View all courses</Button></div>
  </section>;
}