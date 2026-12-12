import { Anchor, Box, Text, Title } from '@mantine/core';
import { Link } from 'react-router-dom';
import DataTable from '../../../components/ui/DataTable.jsx';
import EmptyState from '../../../components/ui/EmptyState.jsx';
import Button from '../../../components/ui/Button.jsx';
export default function AttendanceSummary({ summaries, retryCourses }) {
  return <Box component="section"><Title order={2} mb="sm">Study days by course</Title><Text size="sm" c="dimmed" mb="md">Days you opened or completed a lesson in the last week.</Text>{!summaries.length ? <EmptyState title="No enrolled courses yet" description="Enrol and open a lesson to record your study days." action={<Button to="/courselist">Browse courses</Button>} /> : <DataTable label="Study days by course" minWidth={400} rows={summaries} rowKey={row => row.courseId} columns={[{ key: 'course', label: 'Course', render: item => item.course ? <Anchor component={Link} to={`/course-page/${encodeURIComponent(item.courseId)}`}>{item.course.courseTitle}</Anchor> : <><Text size="sm">Saved course unavailable</Text><Button variant="subtle" onClick={retryCourses}>Retry course loading</Button></> }, { key: 'studyDays', label: 'Days studied', render: item => `${item.studyDays} of 7 days` }]} />}</Box>;
}