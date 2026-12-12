import { Stack, Text, Title } from '@mantine/core';
import { Inbox } from 'lucide-react';
export default function EmptyState({ title, description, action }) {
  return <Stack align="flex-start" gap="sm" py="xl" role="status"><Inbox size={24} color="var(--le-muted)" aria-hidden="true" /><Title order={2}>{title}</Title><Text c="dimmed" maw={580}>{description}</Text>{action}</Stack>;
}