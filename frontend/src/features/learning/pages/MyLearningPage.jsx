import { Box, Paper, Text } from '@mantine/core';
import useLearning from '../../../hooks/useLearning.js';
import { certificateStatus, nextLecture } from '../../../lib/learningStore.js';
import { certificatePath, continueCoursePath, hasCourseQuiz } from '../../../lib/learningNavigation.js';
import Page from '../../../components/ui/Page.jsx';
import PageHeader from '../../../components/ui/PageHeader.jsx';
import Button from '../../../components/ui/Button.jsx';
import Skeleton from '../../../components/ui/Skeleton.jsx';
import EmptyState from '../../../components/ui/EmptyState.jsx';
import ErrorState from '../../../components/ui/ErrorState.jsx';
import CourseCard from '../../courses/components/CourseCard.jsx';
import CourseProgress from '../components/CourseProgress.jsx';
import LearningSummary from '../components/LearningSummary.jsx';
import CourseAchievements from '../components/CourseAchievements.jsx';
import CourseMenu from '../components/CourseMenu.jsx';
import { learningSummary } from '../lib/learningSummary.js';
export default function MyLearningPage() {
  const learning = useLearning(); const entries = Object.entries(learning.state).sort((a, b) => Date.parse(b[1].enrolledAt) - Date.parse(a[1].enrolledAt));
  return <Page><PageHeader title="My Learning" description="Your courses, progress and achievements. Saved in this browser for your account." />{!learning.isLoaded || learning.coursesLoading ? <Skeleton h={160} /> : learning.error ? <ErrorState message={learning.error} onRetry={learning.retry} retryLabel="Check browser storage again" /> : learning.coursesError ? <ErrorState message={learning.coursesError} onRetry={learning.retryCourses} /> : <>{learning.unavailableCount > 0 && <Text role="status" mb="md">Progress for unavailable courses is still saved. Only published courses are shown here.</Text>}{learning.warning && <Text role="status" mb="md">{learning.warning}</Text>}<LearningSummary summary={learningSummary(learning.state, learning.courses)} loading={learning.coursesLoading} />{!entries.length ? <EmptyState title="No enrolled courses yet" description="Choose a course and enrol to keep your place here." action={<Button to="/courselist">Browse courses</Button>} /> : <Paper component="section" aria-label="Enrolled courses" py={0}>{entries.map(([id, record]) => {
    const course = learning.courses.find(item => item.id === id);
    const eligible = certificateStatus(course, record).eligible; const label = eligible ? 'View certificate' : nextLecture(course, record) ? 'Continue learning' : hasCourseQuiz(course) ? 'Take the quiz' : 'Review lessons';
    return <Box key={id}><CourseCard course={course} to={eligible ? certificatePath(id) : continueCoursePath(course, record)} actionLabel={label}><CourseProgress course={course} record={record} /><CourseAchievements course={course} record={record} /></CourseCard><CourseMenu name={course.courseTitle} onLeave={() => learning.leaveCourse(id, course.courseTitle)} /></Box>;
  })}</Paper>}</>}</Page>;
}