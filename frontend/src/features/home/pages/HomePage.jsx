import { useUser } from '@clerk/clerk-react';
import { Anchor, Box, Divider, Grid, Group, Stack, Text, Title } from '@mantine/core';
import { Link, useSearchParams } from 'react-router-dom';
import Page from '../../../components/ui/Page.jsx';
import PageHeader from '../../../components/ui/PageHeader.jsx';
import Button from '../../../components/ui/Button.jsx';
import StudentDashboard from '../components/StudentDashboard.jsx';
import TeacherCourseList from '../../teaching/components/TeacherCourseList.jsx';
import { userRole } from '../../../lib/userRole.js';
export default function HomePage() {
  const { user, isSignedIn, isLoaded } = useUser(); const [params] = useSearchParams(); const teacher = userRole(user) === 'teacher'; const studentView = params.get('view') === 'student';
  if (!isLoaded) return <Page><Text role="status">Loading LearnEase…</Text></Page>;
  if (!isSignedIn) return <Page><Grid gutter="xl" align="center" py={{ base: 'md', sm: 'xl' }}><Grid.Col span={{ base: 12, md: 7 }}><Text c="var(--le-accent)" fw={600} size="sm" mb="md">A clear path to learning code</Text><Title order={1} maw={600} mb="md">Make progress, one lesson at a time.</Title><Text size="lg" c="dimmed" maw={600} mb="lg">Learn from six free coding paths. Keep your place, practise with a quiz and build a study routine that fits your week.</Text><Button to="/courselist">Explore courses</Button></Grid.Col><Grid.Col span={{ base: 12, md: 5 }}><Stack gap="lg" py="lg">{[['01', 'Choose your path', 'See the topics and lessons before you enrol.'], ['02', 'Keep moving', 'Resume a lesson and track what you complete.'], ['03', 'Show your progress', 'Pass the quiz and unlock a course certificate.']].map(([number, title, copy]) => <Group key={number} align="flex-start" wrap="nowrap"><Text c="dimmed" size="sm" mt={2}>{number}</Text><Box><Title order={2}>{title}</Title><Text size="sm" c="dimmed">{copy}</Text></Box></Group>)}</Stack></Grid.Col></Grid><Divider my="xl" /><Group justify="space-between" align="flex-start"><Box><Title order={2}>Study with a plan</Title><Text c="dimmed" mt="sm" maw={650}>Keep your timetable, deadlines, notes and study activity together. Enrolment and progress stay in this browser for your account.</Text></Box><Anchor component={Link} to="/about">How LearnEase works</Anchor></Group></Page>;
  return <Page><PageHeader title={teacher && !studentView ? 'Teaching dashboard' : `Welcome${user.firstName ? `, ${user.firstName}` : ' back'}`} description={teacher && !studentView ? 'Your published courses and teaching workspace.' : 'Keep your learning and today’s plans in view.'} action={teacher ? <Button to={studentView ? '/' : '/?view=student'} variant="secondary">{studentView ? 'Teacher view' : 'Student view'}</Button> : undefined} />
    {teacher && !studentView ? <Stack gap="lg"><Group justify="space-between"><Title order={2}>Published courses</Title><Button to="/teacher#create-course">Create course</Button></Group><TeacherCourseList userId={user.id} /></Stack> : <StudentDashboard />}
  </Page>;
}