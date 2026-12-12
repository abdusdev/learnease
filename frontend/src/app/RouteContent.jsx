import { Component, Suspense } from 'react';
import { matchPath, useLocation } from 'react-router-dom';
import { Text } from '@mantine/core';
import Page from '../components/ui/Page.jsx';
import PageHeader from '../components/ui/PageHeader.jsx';
import ErrorState from '../components/ui/ErrorState.jsx';
import Skeleton from '../components/ui/Skeleton.jsx';
class PageBoundary extends Component {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidCatch(error) { console.error('Page could not be rendered', error); }
  render() {
    if (this.state.failed) return <Page><PageHeader title="Page unavailable" /><ErrorState message="This page could not be loaded. Check your connection and reload." onRetry={() => window.location.reload()} retryLabel="Reload page" /></Page>;
    return <Suspense fallback={<Page><Text role="status">Loading page…</Text><Skeleton h={120} mt="lg" /></Page>}>{this.props.children}</Suspense>;
  }
}
export default function RouteContent({ children }) { const { pathname } = useLocation(); const player = matchPath('/learn/:courseId/:lectureId', pathname); return <PageBoundary key={player ? `/learn/${player.params.courseId}` : pathname}>{children}</PageBoundary>; }