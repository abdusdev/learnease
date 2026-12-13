import { Group, Paper, SimpleGrid, Stack, Text } from '@mantine/core';
import { useSearchParams } from 'react-router-dom';
import { Search } from 'lucide-react';
import { useCourses } from '../../../hooks/useCourses.js';
import Page from '../../../components/ui/Page.jsx';
import PageHeader from '../../../components/ui/PageHeader.jsx';
import CourseCard from './CourseCard.jsx';
import CourseSyncStatus from './CourseSyncStatus.jsx';
import FormField from '../../../components/ui/FormField.jsx';
import Button from '../../../components/ui/Button.jsx';
import EmptyState from '../../../components/ui/EmptyState.jsx';
import Skeleton from '../../../components/ui/Skeleton.jsx';
import { filterCourses } from '../lib/filterCourses.js';
export default function CourseList() {
  const { courses, loading, error, retry } = useCourses(); const [params, setParams] = useSearchParams();
  const query = (params.get('q') || '').slice(0, 100), category = params.get('category') || '', level = params.get('level') || '';
  const categories = [...new Set(courses.map(course => course.category))].sort(), levels = [...new Set(courses.map(course => course.level))].sort();
  const filtered = filterCourses(courses, { query, category, level });
  function changeFilter(name, value) { const next = new URLSearchParams(params); if (value) next.set(name, value); else next.delete(name); setParams(next, { replace: true }); }
  function clearFilters() { const next = new URLSearchParams(params); ['q', 'category', 'level'].forEach(name => next.delete(name)); setParams(next, { replace: true }); }
  return <Page><PageHeader title="Courses" description="Choose a coding path. Preview the lessons and learn at your pace." /><Paper mb="lg"><SimpleGrid cols={{ base: 1, sm: 3 }} spacing="md"><FormField label="Search courses" type="search" leftSection={<Search size={18} aria-hidden="true" />} value={query} maxLength={100} onChange={event => changeFilter('q', event.target.value)} placeholder="Subject or topic" aria-controls="course-results" /><FormField as="select" label="Category" value={category} onChange={event => changeFilter('category', event.target.value)}><option value="">All categories</option>{category && !categories.includes(category) && <option value={category}>Unavailable: {category}</option>}{categories.map(value => <option key={value}>{value}</option>)}</FormField><FormField as="select" label="Level" value={level} onChange={event => changeFilter('level', event.target.value)}><option value="">All levels</option>{level && !levels.includes(level) && <option value={level}>Unavailable: {level}</option>}{levels.map(value => <option key={value}>{value}</option>)}</FormField></SimpleGrid></Paper><Group justify="space-between" mb="sm"><Text size="sm" c="dimmed" role="status">Showing {filtered.length} of {courses.length} courses</Text>{(query || category || level) && <Button variant="subtle" onClick={clearFilters}>Clear filters</Button>}</Group><CourseSyncStatus loading={loading} error={error} onRetry={retry} /><Paper id="course-results" aria-busy={loading} py={0}>{filtered.length ? filtered.map(course => <CourseCard key={course.id} course={course} catalogueSearch={params.size ? `?${params}` : ''} headingLevel={2} />) : !loading && !error && <EmptyState title={courses.length ? "No courses match" : "No courses published yet"} description={courses.length ? "Try another subject or clear your filters." : "Courses will appear here when teachers publish them."} />}{loading && <Stack gap="sm" py="lg"><Skeleton h={48} /><Skeleton h={48} /></Stack>}</Paper></Page>;
}