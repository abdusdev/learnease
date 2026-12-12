import { useId, useState } from 'react';
import { Box, Title } from '@mantine/core';
import { ChevronDown } from 'lucide-react';
import Button from '../../../components/ui/Button.jsx';
import SyllabusList from '../../courses/components/SyllabusList.jsx';
export default function PlayerSyllabus({ course, lectureId, completedLectureIds }) {
  const [open, setOpen] = useState(false); const id = useId();
  return <Box component="aside" aria-label="Course chapters" style={{ position: 'sticky', top: 88 }}><Title order={2} mb="md" visibleFrom="lg">Course chapters</Title><Box hiddenFrom="lg" mb="sm"><Button fullWidth variant="secondary" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)} rightSection={<ChevronDown size={18} aria-hidden="true" />}>Course chapters</Button></Box><Box id={id} display={{ base: open ? 'block' : 'none', lg: 'block' }}><SyllabusList key={course.id} course={course} currentLessonId={lectureId} completedLectureIds={completedLectureIds} player /></Box></Box>;
}