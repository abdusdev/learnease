import { useContext } from 'react';
import Button from '../../../components/ui/Button.jsx';
import { ReminderContext } from '../lib/reminderContext.js';

export default function ReminderControl() {
  const reminders = useContext(ReminderContext);
  if (!reminders) return null;
  return <section aria-label="Study reminders" className="mb-6 space-y-3 rounded-panel border border-outline bg-surface p-page">
    <h3 className="text-xl font-semibold">Study reminders</h3>
    <p className="text-muted">Get a reminder 10 minutes before each study slot while LearnEase is open. Closing the app stops reminders. Your browser may delay them while your device sleeps.</p>
    <p role="status">{reminders.enabled ? 'Reminders are on.' : 'Reminders are off.'} {reminders.message}</p>
    {reminders.loadError && <p role="alert">Your study slots could not be loaded for reminders. Check your connection and try again.</p>}
    {reminders.loading && <p role="status">Loading study slots for reminders…</p>}
    <div className="flex flex-wrap gap-3"><Button disabled={reminders.busy || (!reminders.supported && !reminders.enabled)} onClick={reminders.toggle}>{reminders.busy ? 'Checking permission…' : reminders.enabled ? 'Turn off reminders' : 'Turn on reminders'}</Button>{reminders.loadError && reminders.enabled && <Button variant="secondary" onClick={reminders.retry}>Try again</Button>}</div>
  </section>;
}
