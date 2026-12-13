import { Text } from '@mantine/core';
import ErrorState from '../../../components/ui/ErrorState.jsx';
export default function CourseSyncStatus({ loading, error, onRetry }) { return <>{loading && <Text size="sm" role="status" c="dimmed" mb="sm">Loading published courses… This may take a moment.</Text>}{error && <ErrorState message={error} onRetry={onRetry} />}</>; }