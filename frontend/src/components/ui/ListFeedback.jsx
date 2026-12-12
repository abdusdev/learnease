import Skeleton from "./Skeleton.jsx";
import ErrorState from "./ErrorState.jsx";
import EmptyState from "./EmptyState.jsx";
import StatusText from "./StatusText.jsx";

export default function ListFeedback({ loading, error, retry, empty, title, description, action, children }) {
  return <section aria-busy={loading} className="mt-6 min-w-0">
    {loading && <><StatusText state="loading" role="status">Loading… The server can take up to a minute to wake up.</StatusText><Skeleton className="mt-3 h-20 w-full" /></>}
    {error && <ErrorState message={error} onRetry={retry} retryLabel="Retry loading" />}
    {!loading && !error && empty && <EmptyState title={title} description={description} action={action} />}
    {children}
  </section>;
}
