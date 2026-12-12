import { Anchor, Text } from '@mantine/core';
import { Link } from 'react-router-dom';
import { useCourses } from '../../../hooks/useCourses.js';
import { courseLessons } from '../../courses/lib/courseOverview.js';
import DataTable from '../../../components/ui/DataTable.jsx';
import ErrorState from '../../../components/ui/ErrorState.jsx';
import EmptyState from '../../../components/ui/EmptyState.jsx';
export default function TeacherCourseList({ userId }) {
  const { courses, loading, error, retry } = useCourses(); const own = courses.filter(course => course.createdBy === userId);
  return <>{loading && <Text role="status">Loading your courses…</Text>}{error && <ErrorState message={error} onRetry={retry} />}{!loading && !error && !own.length && <EmptyState title="No published courses yet" description="Create a course with chapters and YouTube lessons. It will appear here after publishing." />}{own.length > 0 && <DataTable label="Your published courses" minWidth={480} rows={own} rowKey={course => course.id} columns={[{ key: 'title', label: 'Course', render: course => <Anchor component={Link} to={`/course-page/${course.id}`} fw={550}>{course.courseTitle}</Anchor> }, { key: 'level', label: 'Level' }, { key: 'lessons', label: 'Lessons', render: course => courseLessons(course).length }]} />}</>;
}