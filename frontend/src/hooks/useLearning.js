import { useCallback, useSyncExternalStore } from "react";
import { useUser } from "@clerk/clerk-react";
import { useCourses } from "./useCourses.js";
import * as store from "../lib/learningStore.js";

export default function useLearning() {
  const { user, isLoaded } = useUser();
  const userId = user?.id;
  const catalogue = useCourses();
  const setLast = useCallback((courseId, lectureId) => store.setLast(userId, courseId, lectureId, { course: catalogue.courses.find((course) => course.id === courseId) }), [userId, catalogue.courses]);
  const issueCertificate = useCallback((courseId) => store.issueCertificate(userId, courseId, { course: catalogue.courses.find((course) => course.id === courseId) }), [userId, catalogue.courses]);
  const subscribe = useCallback((listener) => store.subscribeLearning(userId, listener), [userId]);
  const snapshot = useCallback(() => store.getLearningSnapshot(userId), [userId]);
  const learning = useSyncExternalStore(subscribe, snapshot);
  const options = (courseId) => ({ course: catalogue.courses.find((course) => course.id === courseId) });
  return {
    ...learning, userId, isLoaded,
    courses: catalogue.courses, coursesLoading: catalogue.loading, coursesError: catalogue.error, retryCourses: catalogue.retry,
    retry: () => store.refreshLearning(userId),
    enrol: (courseId) => store.enrol(userId, courseId, options(courseId)),
    markComplete: (courseId, lectureId) => store.markComplete(userId, courseId, lectureId, options(courseId)),
    unmark: (courseId, lectureId) => store.unmark(userId, courseId, lectureId, options(courseId)),
    setLast,
    issueCertificate,
    saveQuiz: (courseId, score) => store.saveQuiz(userId, courseId, score),
  };
}
