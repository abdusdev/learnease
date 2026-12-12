import useLearning from "../../../hooks/useLearning.js";
import { enrolledCourseOptions } from "../lib/courseChoices.js";

export default function usePlannerCourses() {
  const learning = useLearning();
  return { ...learning, enrolled: enrolledCourseOptions(learning.courses, learning.state) };
}
