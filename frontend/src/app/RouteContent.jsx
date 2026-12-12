import { Component, Suspense } from "react";
import { matchPath, useLocation } from "react-router-dom";
import ErrorState from "../components/ui/ErrorState.jsx";
import Button from "../components/ui/Button.jsx";

class PageBoundary extends Component {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error) {
    console.error("Page could not be rendered", error);
  }

  render() {
    if (this.state.failed) return <main id="main-content" tabIndex={-1} className="mx-auto min-h-[70vh] max-w-7xl px-4 pb-12 pt-28 sm:px-6"><h1 className="mb-6 text-3xl font-bold">Page unavailable</h1><ErrorState message="This page could not be loaded. Check your connection and reload to try again." onRetry={() => window.location.reload()} retryLabel="Reload page" /><Button to="/courselist" variant="secondary">Browse courses</Button></main>;
    return <Suspense fallback={<main id="main-content" tabIndex={-1} className="mx-auto min-h-[70vh] max-w-7xl px-4 pt-28 sm:px-6"><p role="status">Loading page…</p></main>}>{this.props.children}</Suspense>;
  }
}

export default function RouteContent({ children }) {
  const { pathname } = useLocation();
  const player = matchPath("/learn/:courseId/:lectureId", pathname);
  const pageKey = player ? `/learn/${player.params.courseId}` : pathname;
  return <PageBoundary key={pageKey}>{children}</PageBoundary>;
}
