import { Box, Stack } from '@mantine/core';
import Skeleton from './Skeleton.jsx';
import ErrorState from './ErrorState.jsx';
import EmptyState from './EmptyState.jsx';
import StatusText from './StatusText.jsx';
export default function ListFeedback({ loading, error, retry, empty, title, description, action, children, inset = false }) {
  return <Box aria-busy={loading} style={{ minWidth: 0 }}>{loading && <Stack gap="sm" py="md"><StatusText state="loading" role="status">Loading… This may take a moment.</StatusText><Skeleton h={48} /></Stack>}{error && <ErrorState message={error} onRetry={retry} retryLabel="Retry loading" />}{!loading && !error && empty && <Box px={inset ? "lg" : 0}><EmptyState title={title} description={description} action={action} /></Box>}{children}</Box>;
}