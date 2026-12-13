import { Anchor, Box, Divider, Grid, Group, Paper, Progress, Stack, Text, Title } from '@mantine/core';
import { Link } from 'react-router-dom';
import { ArrowRight, CalendarDays, Flame } from 'lucide-react';
import useLearning from '../../../hooks/useLearning.js';
import useUndoableList from '../../../hooks/useUndoableList.js';
import usePlannerClock from '../../planner/hooks/usePlannerClock.js';
import { getAssignments } from '../../../services/assignment.service.js';
import { getTimetable } from '../../../services/timetable.service.js';
import { sortAssignments, assignmentStatus } from '../../planner/lib/assignments.js';
import { sortStudySlots } from '../../planner/lib/studySlots.js';
import { formatDateReadable, formatTime12h } from '../../planner/lib/display.js';
import { studyActivity } from '../../planner/lib/studyActivity.js';
import { dashboardCourses } from '../lib/dashboard.js';
import Button from '../../../components/ui/Button.jsx';
import ErrorState from '../../../components/ui/ErrorState.jsx';
import EmptyState from '../../../components/ui/EmptyState.jsx';
import ListFeedback from '../../../components/ui/ListFeedback.jsx';
import Skeleton from '../../../components/ui/Skeleton.jsx';
const ASSIGNMENT_FIELDS = ['_id', 'assignmentName', 'deadlineDate', 'deadlineTime']; const SLOT_FIELDS = ['_id', 'subject', 'day', 'time'];
export default function StudentDashboard() {
  const learning = useLearning(); const now = usePlannerClock();
  const assignments = useUndoableList(getAssignments, learning.userId, ASSIGNMENT_FIELDS, 'assignments');
  const timetable = useUndoableList(getTimetable, learning.userId, SLOT_FIELDS, 'timetable');
  const enrolled = dashboardCourses(learning.state, learning.courses); const current = enrolled[0];
  const activity = studyActivity(learning.state, learning.courses, now);
  const planned = sortStudySlots(timetable.data.filter(item => item.day === now.toLocaleDateString('en-US', { weekday: 'long' })));
  const deadlines = sortAssignments(assignments.data).filter(item => assignmentStatus(item, now) !== 'unavailable').slice(0, 3);
  return <Grid gutter="xl"><Grid.Col span={{ base: 12, lg: 8 }}><Stack gap="xl">
    {!learning.isLoaded || learning.coursesLoading ? <Skeleton h={180} /> : learning.error ? <ErrorState message={learning.error} onRetry={learning.retry} /> : learning.coursesError ? <ErrorState message={learning.coursesError} onRetry={learning.retryCourses} /> : <>
      {learning.warning && <Text role="status" c="var(--le-warning)">{learning.warning}</Text>}
      {current ? <Paper><Text size="xs" fw={650} c="dimmed" mb="sm">PICK UP WHERE YOU LEFT OFF</Text><Title order={2} mb={4}>{current.course.courseTitle}</Title><Text c="dimmed" mb="lg">{current.lesson?.lectureTitle || 'Review your course'}</Text><Progress value={current.progress.percent} aria-label={`${current.course.courseTitle}: ${current.progress.percent}% complete`} mb={6} /><Text size="sm" c="dimmed" mb="lg">{current.progress.completed} of {current.progress.total} lessons complete</Text><Button to={current.path} rightSection={<ArrowRight size={18} aria-hidden="true" />}>Continue learning</Button></Paper> : <Paper><EmptyState title="Your next chapter starts here" description="Choose a coding course and enrol to save your place." action={<Button to="/courselist">Find a course</Button>} /></Paper>}
      <Box component="section"><Group justify="space-between" mb="md"><Title order={2}>Your learning</Title><Anchor component={Link} to="/my-learning" size="sm">View all</Anchor></Group>{enrolled.length ? <Stack gap={0}>{enrolled.slice(0, 4).map(item => <Box key={item.course.id} py="md" style={{ borderBottom: '1px solid var(--le-border)' }}><Group justify="space-between" mb="xs"><Anchor component={Link} to={item.path} fw={550}>{item.course.courseTitle}</Anchor><Text size="sm" c="dimmed">{item.progress.percent}%</Text></Group><Progress size="sm" value={item.progress.percent} aria-label={`${item.course.courseTitle} progress`} /></Box>)}</Stack> : <Text c="dimmed">Your enrolled courses will appear here.</Text>}{Object.keys(learning.state).length > enrolled.length && <Text role="status" size="sm" mt="sm">Some saved courses are unavailable. Open My Learning to retry them.</Text>}</Box>
    </>}
  </Stack></Grid.Col><Grid.Col span={{ base: 12, lg: 4 }}><Stack gap="lg">
    <Box component="section"><Group gap="xs" mb="md"><CalendarDays size={18} aria-hidden="true" /><Title order={2}>Today’s plan</Title></Group><ListFeedback {...timetable} empty={!planned.length} title="No slots today" description="Add a study slot when you are ready."><Stack gap="sm">{planned.map(slot => <Group key={slot._id} justify="space-between" wrap="nowrap"><Text size="sm">{slot.subject}</Text><Text size="sm" c="dimmed" style={{ flexShrink: 0 }}>{formatTime12h(slot.time)}</Text></Group>)}</Stack></ListFeedback><Anchor component={Link} to="/planner?tab=timetable" size="sm">Open timetable</Anchor></Box>
    <Divider /><Box component="section"><Title order={2} mb="md">Next deadlines</Title><ListFeedback {...assignments} empty={!deadlines.length} title="No deadlines yet" description="Add an assignment to keep it in view."><Stack gap="md">{deadlines.map(item => <Box key={item._id}><Anchor component={Link} to="/planner?tab=assignments" size="sm" fw={550}>{item.assignmentName}</Anchor><Text size="sm" c="dimmed">{formatDateReadable(item.deadlineDate)} · {formatTime12h(item.deadlineTime)}</Text>{assignmentStatus(item, now) === 'overdue' && <Text size="sm" fw={600}>Overdue</Text>}</Box>)}</Stack></ListFeedback></Box>
    <Divider /><Group align="flex-start" wrap="nowrap"><Flame size={22} color="var(--le-accent)" aria-hidden="true" /><Box><Text fw={600}>{activity.streak} {activity.streak === 1 ? 'day' : 'days'} in a row</Text><Text size="sm" c="dimmed">Study days recorded in this browser.</Text><Anchor component={Link} to="/planner?tab=activity" size="sm">View activity</Anchor></Box></Group>
  </Stack></Grid.Col></Grid>;
}