import { useCourses } from "../../../hooks/useCourses.js";
import PageHeader from "../../../components/ui/PageHeader.jsx";
import CourseCard from "./CourseCard.jsx";
import CourseSyncStatus from "./CourseSyncStatus.jsx";
import { useSearchParams } from "react-router-dom";
import FormField from "../../../components/ui/FormField.jsx";
import Button from "../../../components/ui/Button.jsx";
import { filterCourses } from "../lib/filterCourses.js";
import EmptyState from "../../../components/ui/EmptyState.jsx";
import Skeleton from "../../../components/ui/Skeleton.jsx";
import Card from "../../../components/ui/Card.jsx";

export default function CourseList() {
  const { courses, loading, error, retry } = useCourses();
  const [params, setParams] = useSearchParams();
  const query = (params.get("q") || "").slice(0, 100);
  const category = params.get("category") || "";
  const level = params.get("level") || "";
  const categories = [...new Set(courses.map((course) => course.category))].sort();
  const levels = [...new Set(courses.map((course) => course.level))].sort();
  const filtered = filterCourses(courses, { query, category, level });
  const changeFilter = (name, value) => {
    const next = new URLSearchParams(params);
    if (value) next.set(name, value); else next.delete(name);
    setParams(next, { replace: true });
  };
  const clearFilters = () => {
    const next = new URLSearchParams(params);
    ["q", "category", "level"].forEach((name) => next.delete(name));
    setParams(next, { replace: true });
  };
  const catalogueSearch = params.size ? `?${params.toString()}` : "";
  return <main id="main-content" tabIndex={-1} className="mx-auto min-h-[70vh] max-w-7xl px-4 pb-12 pt-28 sm:px-6">
    <PageHeader title="Courses" description="Choose a free coding path and explore its lessons." />
    <div className="mb-6 grid items-end gap-4 md:grid-cols-3">
      <FormField label="Search courses" type="search" value={query} maxLength={100} onChange={(event) => changeFilter("q", event.target.value)} placeholder="Search a subject or topic" aria-controls="course-results" />
      <div><label htmlFor="course-category" className="mb-2 block font-medium">Category</label><select id="course-category" className="form-control" value={category} onChange={(event) => changeFilter("category", event.target.value)}><option value="">All categories</option>{category && !categories.includes(category) && <option value={category}>Unavailable category: {category}</option>}{categories.map((item) => <option key={item}>{item}</option>)}</select></div>
      <div><label htmlFor="course-level" className="mb-2 block font-medium">Level</label><select id="course-level" className="form-control" value={level} onChange={(event) => changeFilter("level", event.target.value)}><option value="">All levels</option>{level && !levels.includes(level) && <option value={level}>Unavailable level: {level}</option>}{levels.map((item) => <option key={item}>{item}</option>)}</select></div>
    </div>
    <div className="mb-6 flex flex-wrap items-center justify-between gap-3"><p role="status" aria-live="polite">Showing {filtered.length} of {courses.length} courses</p><Button variant="secondary" onClick={clearFilters}>Clear filters</Button></div>
    <CourseSyncStatus loading={loading} error={error} onRetry={retry} />
    {filtered.length === 0 && <EmptyState title="No courses match" description="Try another subject or clear the filters to see all courses." action={<Button variant="secondary" onClick={clearFilters}>Show all courses</Button>} />}
    <div id="course-results" aria-busy={loading} className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {filtered.map((course) => <CourseCard key={course.id} course={course} catalogueSearch={catalogueSearch} headingLevel={2} />)}
      {loading && [0, 1, 2].map((index) => <Card key={`loading-${index}`} as="div" aria-hidden="true"><Skeleton className="h-40 w-full" /><Skeleton className="mt-4 h-6 w-2/3" /><Skeleton className="mt-3 h-4 w-full" /><Skeleton className="mt-2 h-4 w-4/5" /></Card>)}
    </div>
  </main>;
}
