import { useEffect, useSyncExternalStore } from "react";
import { useLocation } from "react-router-dom";
import { getCourseSnapshot, subscribeCourses } from "../services/course.service.js";

const titles = {
  "/": "Home", "/courselist": "Courses", "/my-learning": "My Learning", "/about": "About",
  "/timetable": "Timetable", "/assignments": "Assignments", "/uploads": "Files",
  "/quizzes": "Reminders", "/attendance": "Activity", "/recommendations": "Study recommendations",
};

export default function RouteEffects() {
  const { pathname } = useLocation();
  const { courses } = useSyncExternalStore(subscribeCourses, getCourseSnapshot);
  const course = courses.find((item) => pathname === `/course-page/${item.id}`);
  const title = course?.courseTitle || titles[pathname]
    || (pathname.startsWith("/signin") ? "Sign in" : pathname.startsWith("/signup") ? "Sign up" : pathname.startsWith("/course-page/") ? "Course" : "Page not found");
  useEffect(() => { document.title = `${title} | LearnEase`; }, [title]);
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
}
