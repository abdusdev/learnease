import { useState } from 'react';
import { Box, Divider, Group, Stack, Text, Title } from '@mantine/core';
import { CheckCircle2 } from 'lucide-react';
import { toast } from 'react-toastify';
import Button from '../../../components/ui/Button.jsx';
import ErrorState from '../../../components/ui/ErrorState.jsx';
import CourseProgress from './CourseProgress.jsx';
export default function LessonCompletion({ course, lesson, learning, completionRef }) {
  const [error, setError] = useState(''); const record = learning.state[course.id], completed = record.completedLectureIds.includes(lesson.lectureId);
  function toggle() { setError(''); const result = completed ? learning.unmark(course.id, lesson.lectureId) : learning.markComplete(course.id, lesson.lectureId); if (!result.ok) { setError(result.error); toast.error(result.error, { toastId: `completion-error-${course.id}-${lesson.lectureId}` }); return; } toast.success(completed ? 'Completion undone. Progress saved.' : 'Lesson completed. Progress saved.'); }
  return <Box component="section" aria-label="Lesson completion and course progress" mt="lg"><Divider mb="lg" /><Group justify="space-between" align="flex-start"><Stack gap={4}><Title order={2}>Your progress</Title><Text size="sm" c="dimmed">Mark this lesson after studying it. You can undo at any time.</Text></Stack><Button ref={completionRef} onClick={toggle} aria-pressed={completed} variant={completed ? 'secondary' : 'primary'} leftSection={completed && <CheckCircle2 size={18} aria-hidden="true" />}>{completed ? 'Completed - undo' : 'Mark as complete'}</Button></Group><CourseProgress course={course} record={record} />{error && <ErrorState message={error} onRetry={() => { setError(''); learning.retry(); }} retryLabel="Check browser storage again" />}</Box>;
}