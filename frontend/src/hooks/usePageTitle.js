import { useSyncExternalStore } from 'react';
import { matchPath, useLocation } from 'react-router-dom';
import { courseLessons } from '../features/courses/lib/courseOverview.js';
import { getCourseSnapshot, subscribeCourses } from '../services/course.service.js';
import { plannerTab } from '../features/planner/lib/plannerNavigation.js';
const titles = { '/': 'Dashboard', '/courselist': 'Courses', '/my-learning': 'My Learning', '/about': 'About', '/role': 'Your role', '/teach': 'Teach', '/teacher': 'Teach', '/recommendations': 'Study tips', '/timetable': 'Timetable', '/assignments': 'Assignments', '/uploads': 'Files', '/quizzes': 'Reminders', '/attendance': 'Activity' };
export default function usePageTitle() {
  const { pathname, search } = useLocation(); const { courses } = useSyncExternalStore(subscribeCourses, getCourseSnapshot);
  const player = matchPath('/learn/:courseId/:lectureId', pathname); const quiz = matchPath('/quiz/:courseId', pathname); const certificate = matchPath('/certificate/:courseId', pathname);
  const course = courses.find(item => pathname === `/course-page/${item.id}` || item.id === player?.params.courseId || item.id === quiz?.params.courseId || item.id === certificate?.params.courseId);
  const lesson = player && courseLessons(course).find(item => item.lectureId === player.params.lectureId);
  return (lesson ? lesson.lectureTitle : quiz && course ? `${course.courseTitle} quiz` : certificate && course ? `${course.courseTitle} certificate` : course?.courseTitle) || (pathname === '/planner' ? plannerTab(search).label : titles[pathname]) || (pathname.startsWith('/signin') ? 'Sign in' : pathname.startsWith('/signup') ? 'Sign up' : pathname.startsWith('/learn/') ? 'Lesson' : pathname.startsWith('/quiz/') ? 'Course quiz' : pathname.startsWith('/certificate/') ? 'Certificate' : 'Page not found');
}