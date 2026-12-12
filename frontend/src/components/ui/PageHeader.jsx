import { Group, Stack, Text, Title } from '@mantine/core';
export default function PageHeader({ title, description, action, level = 1 }) {
  return <Group justify="space-between" align="flex-start" wrap="wrap" gap="md" mb="xl"><Stack gap={6} style={{ minWidth: 0 }}><Title order={level}>{title}</Title>{description && <Text c="dimmed" maw={680}>{description}</Text>}</Stack>{action}</Group>;
}