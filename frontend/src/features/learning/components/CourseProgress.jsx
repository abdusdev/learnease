import { Progress, Stack, Text } from '@mantine/core';
import { progressSummary } from '../../../lib/learningStore.js';
export default function CourseProgress({ course, record }) {
  const { completed, total, percent } = progressSummary(course, record); const text = `${percent}% - ${completed} of ${total} lessons`;
  return <Stack gap={6} mt="sm"><Progress value={percent} aria-label={`${course.courseTitle} progress`} aria-valuetext={text} /><Text size="sm" c="dimmed">{text}</Text></Stack>;
}