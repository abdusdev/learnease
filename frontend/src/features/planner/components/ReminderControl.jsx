import { useContext } from 'react';
import { Box, Group, Text, Title } from '@mantine/core';
import { Bell } from 'lucide-react';
import Button from '../../../components/ui/Button.jsx';
import { ReminderContext } from '../lib/reminderContext.js';
export default function ReminderControl() {
  const reminders = useContext(ReminderContext); if (!reminders) return null;
  return <Box component="section" aria-label="Study reminders" py="lg" style={{ borderTop: '1px solid var(--le-border)' }}><Group gap="sm" mb="sm"><Bell size={20} aria-hidden="true" /><Title order={2}>Study reminders</Title></Group><Text size="sm" c="dimmed" maw={700}>An alert 10 minutes before a study slot, while LearnEase is open. Closing the app stops reminders; device sleep can delay them.</Text><Text role="status" size="sm" my="sm">{reminders.enabled ? 'Reminders are on.' : 'Reminders are off.'} {reminders.message}</Text>{reminders.loadError && <Text role="alert" size="sm">Your study slots could not be loaded for reminders. Try again.</Text>}<Group gap="sm"><Button variant="secondary" disabled={reminders.busy || (!reminders.supported && !reminders.enabled)} onClick={reminders.toggle}>{reminders.busy ? 'Checking permission…' : reminders.enabled ? 'Turn off reminders' : 'Turn on reminders'}</Button>{reminders.loadError && reminders.enabled && <Button variant="subtle" onClick={reminders.retry}>Try again</Button>}</Group></Box>;
}