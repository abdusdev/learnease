import { Group, Stack, Text } from '@mantine/core';
import { Award, BadgeCheck, CircleCheck } from 'lucide-react';
import Badge from '../../../components/ui/Badge.jsx';
import { certificateStatus } from '../../../lib/learningStore.js';
import { certificateEarned } from '../lib/learningSummary.js';
import { formatCertificateDate } from '../lib/certificateDetails.js';
export default function CourseAchievements({ course, record }) {
  const status = certificateStatus(course, record);
  return <Stack gap="sm" mt="sm"><Group gap="xs">{status.quizPassed && <Badge icon={CircleCheck}>Quiz passed</Badge>}{status.eligible && <Badge icon={BadgeCheck}>Certificate ready</Badge>}</Group>{certificateEarned(record) && <Group gap={6} align="flex-start" wrap="nowrap"><Award size={18} aria-hidden="true" /><Text size="sm" c="dimmed">Certificate earned: {formatCertificateDate(record.certificateIssuedAt)}{!status.eligible && course && '. Finish all lessons to view it again.'}</Text></Group>}</Stack>;
}