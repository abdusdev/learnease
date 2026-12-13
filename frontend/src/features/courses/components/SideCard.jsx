import { useUser } from '@clerk/clerk-react';
import { userRole } from '../../../lib/userRole.js';
import { getCourseQuiz } from '../../../lib/courseQuiz.js';
import { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Alert, Divider, List, Paper, Stack, Text, Title } from '@mantine/core';
import { CheckCircle2 } from 'lucide-react';
import { toast } from 'react-toastify';
import Button from '../../../components/ui/Button.jsx';
import ErrorState from '../../../components/ui/ErrorState.jsx';
import { courseLessons, youtubeLessonUrl } from '../lib/courseOverview.js';
import { certificateStatus } from '../../../lib/learningStore.js';
import useLearning from '../../../hooks/useLearning.js';
import { certificatePath, continueCoursePath, courseQuizPath, hasCourseQuiz, lessonPlayerPath } from '../../../lib/learningNavigation.js';
function StudentSideCard({ data }) {
  const [saveError, setSaveError] = useState(''); const location = useLocation(); const learning = useLearning(); const record = learning.state[data.id];
  const available = hasCourseQuiz(data), eligible = certificateStatus(data, record).eligible, path = continueCoursePath(data, record), quizNext = path === courseQuizPath(data.id);
  const lessons = courseLessons(data), review = lessons.find(lesson => lesson.lectureId === record?.lastLectureId) || lessons[0];
  const signIn = `/signin?reason=signin-required&redirect_url=${encodeURIComponent(`${location.pathname}${location.search}${location.hash}`)}`;
  function enrol() { setSaveError(''); const result = learning.enrol(data.id); if (!result.ok) { setSaveError(result.error); toast.error(result.error); } else toast.success(`You’re enrolled in ${data.courseTitle}.`); }
  return <Paper component="section" aria-label="Course enrolment and details"><Stack gap="md"><Title order={2}>Your next step</Title>{location.state?.learningNotice && !record && <Alert color="brand">Enrol to open this course’s lessons and quiz.</Alert>}{record && <Text size="sm" role="status"><CheckCircle2 size={16} aria-hidden="true" style={{ display: 'inline', marginRight: 6 }} />You’re enrolled in this course.</Text>}
    {!learning.isLoaded ? <Button disabled>Checking enrolment…</Button> : !lessons.length ? <Text>No lessons available yet.</Text> : !learning.userId ? <Button to={signIn}>Sign in to enrol</Button> : !record ? <Button onClick={enrol} disabled={Boolean(learning.error)}>Enrol in course</Button> : <><Button to={eligible ? certificatePath(data.id) : path}>{eligible ? 'View certificate' : quizNext ? 'Take the quiz' : 'Continue learning'}</Button>{(quizNext || eligible) && <Button to={lessonPlayerPath(data.id, review.lectureId)} variant="secondary">Review lessons</Button>}{available && !quizNext && !eligible && <Button to={courseQuizPath(data.id)} variant="secondary">Take the quiz</Button>}</>}
    {(learning.error || saveError) && <ErrorState message={learning.error || saveError} onRetry={() => { setSaveError(''); learning.retry(); }} retryLabel="Check browser storage again" />}{learning.warning && <Text role="status" size="sm" c="var(--le-warning)">{learning.warning}</Text>}<Divider /><Text fw={600}>Free, self-paced learning</Text><List size="sm" c="dimmed" spacing="xs"><List.Item>{lessons.filter(lesson => youtubeLessonUrl(lesson.lectureUrl)).length} YouTube lessons</List.Item>{available && <List.Item>{getCourseQuiz(data).length}-question practice quiz</List.Item>}<List.Item>Chapters you can revisit</List.Item></List>{!available && <Text size="sm" c="dimmed">Quiz unavailable. Your lesson progress can still be saved.</Text>}</Stack></Paper>;
}
export default function SideCard({ data }) {
  const { user } = useUser();
  if (userRole(user) === 'teacher') return <Paper><Stack gap="md"><Title order={2}>Course overview</Title><Text size="sm" c="dimmed">Teacher accounts can browse courses. Enrolment, quizzes and certificates are for student accounts.</Text><Button to="/teacher" variant="secondary">Your courses</Button></Stack></Paper>;
  return <StudentSideCard data={data} />;
}