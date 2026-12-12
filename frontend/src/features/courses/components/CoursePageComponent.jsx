import { useLocation, useParams } from 'react-router-dom';
import { useEffect } from 'react';
import { Box, Divider, Grid, Group, List, Stack, Text, Title, Typography } from '@mantine/core';
import { BookOpen, Clock } from 'lucide-react';
import { useCourse } from '../../../hooks/useCourses.js';
import { rememberCourse } from '../../../lib/learningStore.js';
import Breadcrumbs from '../../../components/layout/Breadcrumbs.jsx';
import Page from '../../../components/ui/Page.jsx';
import PageHeader from '../../../components/ui/PageHeader.jsx';
import Badge from '../../../components/ui/Badge.jsx';
import Button from '../../../components/ui/Button.jsx';
import Skeleton from '../../../components/ui/Skeleton.jsx';
import ErrorState from '../../../components/ui/ErrorState.jsx';
import { courseDuration, courseLessons } from '../lib/courseOverview.js';
import SideCard from './SideCard.jsx';
import SyllabusList from './SyllabusList.jsx';
import useLearning from '../../../hooks/useLearning.js';
export default function CoursePageComponent() {
  const { id } = useParams(); const location = useLocation(); const { course, loading, error, retry } = useCourse(id); const learning = useLearning();
  const search = typeof location.state?.catalogueSearch === 'string' && location.state.catalogueSearch.startsWith('?') ? location.state.catalogueSearch : '';
  const courseId = course?.id, userId = learning.userId, requested = new URLSearchParams(location.search).get('lesson');
  const highlighted = courseLessons(course).some(lesson => lesson.lectureId === requested) ? requested : null;
  useEffect(() => { if (courseId && userId) rememberCourse(userId, courseId); }, [courseId, userId]);
  useEffect(() => { if (!courseId || location.hash !== '#course-chapters') return; const frame = requestAnimationFrame(() => { const section = document.getElementById('course-chapters'); section?.scrollIntoView({ block: 'start' }); const target = highlighted ? document.getElementById(`lesson-${highlighted}`) : section; target?.focus({ preventScroll: true }); target?.scrollIntoView({ block: 'nearest' }); }); return () => cancelAnimationFrame(frame); }, [courseId, highlighted, location.hash]);
  if (loading) return <Page><Text role="status">Loading course…</Text><Skeleton h={180} mt="lg" /></Page>;
  if (!course) return <Page><PageHeader title="Course unavailable" /><ErrorState message={error || 'Choose another course or try again.'} onRetry={retry} /><Button to="/courselist" variant="secondary">Back to courses</Button></Page>;
  const outcomes = Array.isArray(course.whatYouWillLearn) ? course.whatYouWillLearn.filter(item => typeof item === 'string' && item.trim()) : [];
  return <Page>
    <Breadcrumbs items={[{ label: 'Courses', to: `/courselist${search}` }, { label: course.courseTitle }]} />
    <PageHeader title={course.courseTitle} description={course.shortDescription} />
    <Group gap="sm" mb="xl"><Badge>{course.level}</Badge><Text size="sm" c="dimmed"><BookOpen size={15} aria-hidden="true" style={{ display: 'inline' }} /> {courseLessons(course).length} lessons</Text><Text size="sm" c="dimmed"><Clock size={15} aria-hidden="true" style={{ display: 'inline' }} /> {courseDuration(course)}</Text></Group>
    <Grid gutter="xl">
      <Grid.Col span={{ base: 12, lg: 4 }} order={{ base: 1, lg: 2 }}><Box component="aside" style={{ position: 'sticky', top: 88 }}><SideCard data={course} /></Box></Grid.Col>
      <Grid.Col span={{ base: 12, lg: 8 }} order={{ base: 2, lg: 1 }}><Stack gap="xl"><Box component="section"><Title order={2} mb="md">About this course</Title>{course.courseDescription ? <Typography className="text-muted" dangerouslySetInnerHTML={{ __html: course.courseDescription }} /> : <Text c="dimmed">A full description has not been added.</Text>}</Box>{outcomes.length > 0 && <Box component="section"><Title order={2} mb="md">What you will learn</Title><List spacing="xs" c="dimmed">{outcomes.map(outcome => <List.Item key={outcome}>{outcome}</List.Item>)}</List></Box>}<Divider /><Box component="section" id="course-chapters" tabIndex={-1}><Title order={2} mb="md">Course chapters</Title><SyllabusList key={courseId} course={course} currentLessonId={highlighted} completedLectureIds={learning.state[courseId]?.completedLectureIds} /></Box></Stack></Grid.Col>
    </Grid>
  </Page>;
}