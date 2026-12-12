import { useState } from 'react';
import { Anchor, Avatar, Box, Group, Stack, Text, Title } from '@mantine/core';
import { Link } from 'react-router-dom';
import { BookOpen } from 'lucide-react';
import Button from '../../../components/ui/Button.jsx';
export default function CourseCard({ course, catalogueSearch = '', to, actionLabel, children, headingLevel = 3 }) {
  const [failed, setFailed] = useState(false); const image = course.img || course.image;
  const count = (course.courseContent || []).reduce((total, chapter) => total + (chapter.chapterContent?.length || 0), 0);
  return <Box component="article" py="lg" style={{ borderBottom: '1px solid var(--le-border)', minWidth: 0 }}><Group align="flex-start" gap="md" wrap="nowrap"><Avatar src={!failed ? image : null} onError={() => setFailed(true)} alt={`${course.courseTitle} course`} size={56} radius="md" color="brand" variant="light"><BookOpen size={24} aria-hidden="true" /></Avatar><Stack gap={6} style={{ flex: 1, minWidth: 0 }}><Title order={headingLevel}><Anchor component={Link} to={`/course-page/${course.id}`} state={{ catalogueSearch }} fw={600} c="var(--le-ink)">{course.courseTitle}</Anchor></Title><Text size="sm" c="dimmed">{course.category} · {course.level} · {count} {count === 1 ? 'lesson' : 'lessons'} · Free</Text><Text size="sm" c="dimmed" maw={700}>{course.shortDescription}</Text>{children}{actionLabel && <Group mt="sm"><Button to={to || `/course-page/${course.id}`} variant="secondary">{actionLabel}</Button></Group>}</Stack></Group></Box>;
}