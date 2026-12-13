import { Activity } from 'react';
import { useUser } from '@clerk/clerk-react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Plus } from 'lucide-react';
import { toast } from 'react-toastify';
import Page from '../../../components/ui/Page.jsx';
import PageHeader from '../../../components/ui/PageHeader.jsx';
import Button from '../../../components/ui/Button.jsx';
import CourseForm from '../components/CourseForm.jsx';
import TeacherCourseList from '../components/TeacherCourseList.jsx';
import { publishCourse } from '../../../services/course.service.js';
export default function TeachPage() {
  const { user } = useUser(); const { hash } = useLocation(); const navigate = useNavigate(); const creating = hash === '#create-course';
  async function publish(course) { await publishCourse(course); toast.success('Your course is published. Find it in Courses.'); }
  return <Page><PageHeader title={creating ? 'Create a course' : 'Your courses'} description={creating ? 'Add the details, arrange lessons, write a quiz and check the preview.' : 'Manage the courses you have published.'} action={<Button to={creating ? '/teacher' : '/teacher#create-course'} variant={creating ? 'secondary' : 'primary'} leftSection={!creating && <Plus size={18} aria-hidden="true" />}>{creating ? 'Back to your courses' : 'Create course'}</Button>} /><Activity mode={creating ? 'hidden' : 'visible'}><TeacherCourseList userId={user.id} /></Activity><Activity mode={creating ? 'visible' : 'hidden'}><CourseForm key={user.id} user={user} onPublish={publish} onPublished={() => navigate('/teacher', { replace: true })} /></Activity></Page>;
}