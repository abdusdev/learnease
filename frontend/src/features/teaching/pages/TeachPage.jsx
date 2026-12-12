import PageHeader from '../../../components/ui/PageHeader.jsx';
import Button from '../../../components/ui/Button.jsx';
import { useUser } from '@clerk/clerk-react';
import { useCourses } from '../../../hooks/useCourses.js';
import CourseCard from '../../courses/components/CourseCard.jsx';
import CourseForm from '../components/CourseForm.jsx';
import ErrorState from '../../../components/ui/ErrorState.jsx';
import { publishCourse } from '../../../services/course.service.js';
import { toast } from 'react-toastify';

export default function TeachPage() {
  const { user } = useUser();
  const { courses, loading, error, retry } = useCourses();
  const own = courses.filter(course => course.createdBy === user.id);
  async function publish(course) {
    await publishCourse(course);
    toast.success('Your course is published. Find it in Courses.');
  }
  return <main id="main-content" tabIndex={-1} className="mx-auto min-h-screen max-w-7xl px-4 pb-12 pt-28 sm:px-6"><PageHeader title="Teach" description="Create coding courses with YouTube lessons." action={<Button to="/role" variant="secondary">Change role</Button>} />
    <h2 className="mb-4 text-2xl font-bold">Your courses</h2>
    {loading && <p role="status">Loading your courses…</p>}{error && <ErrorState message={error} onRetry={retry} />}
    {!loading && !error && !own.length && <p className="text-muted">You have not published a course yet. Start with the form below.</p>}
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{own.map(course => <CourseCard key={course.id} course={course} />)}</div>
    <CourseForm key={user.id} user={user} onPublish={publish} />
  </main>;
}
