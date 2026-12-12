import ErrorState from "../../../components/ui/ErrorState.jsx";
import StatusText from "../../../components/ui/StatusText.jsx";

export default function CourseSyncStatus({ loading, error, onRetry }) {
  return (
    <div className="mb-4 text-sm text-slate-200">
      {loading && <StatusText state="loading" role="status">Loading courses… Built-in courses are ready while we check for more.</StatusText>}
      {error && <ErrorState message={error} onRetry={onRetry} retryLabel="Retry server connection" />}
    </div>
  );
}
