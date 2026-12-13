import { useCallback, useContext, useMemo, useSyncExternalStore } from "react";
import { useUser } from "@clerk/clerk-react";
import { useCourses } from "./useCourses.js";
import * as store from "../lib/learningStore.js";
import { DeletionContext } from '../lib/deletionContext.js';
import { availableLearningState } from '../lib/courseCatalog.js';

export default function useLearning() {
  const { user, isLoaded } = useUser();
  const userId = user?.id;
  const catalogue = useCourses();
  const setLast = useCallback((courseId, lectureId) => store.setLast(userId, courseId, lectureId, { course: catalogue.courses.find((course) => course.id === courseId) }), [userId, catalogue.courses]);
  const issueCertificate = useCallback((courseId) => store.issueCertificate(userId, courseId, { course: catalogue.courses.find((course) => course.id === courseId) }), [userId, catalogue.courses]);
  const subscribe = useCallback((listener) => store.subscribeLearning(userId, listener), [userId]);
  const snapshot = useCallback(() => store.getLearningSnapshot(userId), [userId]);
  const learning = useSyncExternalStore(subscribe, snapshot);
  const deletion = useContext(DeletionContext);
  const state = useMemo(() => {
    const hidden = new Set((deletion?.entries || []).filter(entry => entry.ownerId === userId && entry.resource === 'learning' && ['undoable', 'deleting'].includes(entry.status)).map(entry => entry.record._id));
    return availableLearningState(Object.fromEntries(Object.entries(learning.state).filter(([id]) => !hidden.has(id))), catalogue.courses);
  }, [learning.state, deletion?.entries, userId, catalogue.courses]);
  const options = (courseId) => ({ course: catalogue.courses.find((course) => course.id === courseId) });
  return {
    ...learning, state, userId, isLoaded, unavailableCount: Object.keys(learning.state).filter(id => !catalogue.courses.some(course => course.id === id)).length,
    leaveCourse: (courseId, name) => Boolean(deletion?.queue.stage({ ownerId: userId, resource: 'learning', record: { _id: courseId }, label: name, triggerLabel: `Course options: ${name}` })),
    courses: catalogue.courses, coursesLoading: catalogue.loading, coursesError: catalogue.error, retryCourses: catalogue.retry,
    retry: () => store.refreshLearning(userId),
    enrol: (courseId) => {
      // Enrolling again during the undo window cancels the pending leave.
      const leaving = deletion?.queue.getSnapshot().find(entry => entry.ownerId === userId && entry.resource === 'learning' && entry.record._id === courseId && entry.status === 'undoable');
      if (leaving) deletion.queue.undo(leaving.key, leaving.toastId);
      return store.enrol(userId, courseId, options(courseId));
    },
    markComplete: (courseId, lectureId) => store.markComplete(userId, courseId, lectureId, options(courseId)),
    unmark: (courseId, lectureId) => store.unmark(userId, courseId, lectureId, options(courseId)),
    setLast,
    issueCertificate,
    saveQuiz: (courseId, score) => store.saveQuiz(userId, courseId, score),
  };
}
