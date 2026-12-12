import { useEffect, useState } from "react";
import { LEARNING_CHANGED, readRecentCourse } from "../lib/learningStore.js";

export default function useRecentCourse(userId) {
  const [recent, setRecent] = useState(() => readRecentCourse(userId));
  useEffect(() => {
    const update = () => setRecent(readRecentCourse(userId));
    update();
    window.addEventListener("storage", update);
    window.addEventListener(LEARNING_CHANGED, update);
    return () => {
      window.removeEventListener("storage", update);
      window.removeEventListener(LEARNING_CHANGED, update);
    };
  }, [userId]);
  return recent;
}
