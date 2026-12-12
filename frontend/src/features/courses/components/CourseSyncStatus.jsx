export default function CourseSyncStatus({ loading, error, onRetry }) {
  return (
    <div className="mb-4 text-sm text-slate-200">
      {loading && <p role="status">Built-in courses are ready. Checking for more courses…</p>}
      {error && <div role="status"><p>{error}</p><button onClick={onRetry} className="mt-2 min-h-11 rounded border border-slate-400 px-4 text-white focus-visible:outline-2 focus-visible:outline-offset-4">Retry server connection</button></div>}
    </div>
  );
}
