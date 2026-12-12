import { useEffect, useState } from "react";
import ErrorState from "../../../components/ui/ErrorState.jsx";

// Save on lesson visits, not on storage updates: two open players must not overwrite
// each other's cursor in response to the other's storage event.
export default function LessonResume({ courseId, lectureId, setLast }) {
  const [error, setError] = useState("");
  useEffect(() => {
    const result = setLast(courseId, lectureId);
    setError(result.ok ? "" : result.error);
  }, [courseId, lectureId, setLast]);
  if (!error) return null;
  return <div className="mb-6"><ErrorState message={`Your place and study activity could not be saved. ${error}`} retryLabel="Retry saving visit" onRetry={() => { const result = setLast(courseId, lectureId); setError(result.ok ? "" : result.error); }} /></div>;
}
