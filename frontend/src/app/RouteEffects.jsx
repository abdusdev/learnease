import { useEffect, useSyncExternalStore } from "react";
import { matchPath, useLocation } from "react-router-dom";
import { courseLessons } from "../features/courses/lib/courseOverview.js";
import { getCourseSnapshot, subscribeCourses } from "../services/course.service.js";

const titles = {
  "/": "Home", "/courselist": "Courses", "/my-learning": "My Learning", "/about": "About",
  "/timetable": "Timetable", "/assignments": "Assignments", "/uploads": "Files",
  "/quizzes": "Reminders", "/attendance": "Activity", "/recommendations": "Study recommendations",
};

export default function RouteEffects() {
  const { pathname } = useLocation();
  const { courses } = useSyncExternalStore(subscribeCourses, getCourseSnapshot);
  const player = matchPath("/learn/:courseId/:lectureId", pathname);
  const quiz = matchPath("/quiz/:courseId", pathname);
  const certificate = matchPath("/certificate/:courseId", pathname);
  const course = courses.find((item) => pathname === `/course-page/${item.id}` || item.id === player?.params.courseId || item.id === quiz?.params.courseId || item.id === certificate?.params.courseId);
  const lesson = player && courseLessons(course).find((item) => item.lectureId === player.params.lectureId);
  const title = (lesson ? `${lesson.lectureTitle} — ${course.courseTitle}` : quiz && course ? `${course.courseTitle} quiz` : certificate && course ? `${course.courseTitle} certificate` : course?.courseTitle) || titles[pathname]
    || (pathname.startsWith("/signin") ? "Sign in" : pathname.startsWith("/signup") ? "Sign up" : pathname.startsWith("/certificate/") ? "Certificate" : pathname.startsWith("/quiz/") ? "Course quiz" : pathname.startsWith("/learn/") ? "Lesson" : pathname.startsWith("/course-page/") ? "Course" : "Page not found");
  useEffect(() => { document.title = `${title} | LearnEase`; }, [title]);
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
}
