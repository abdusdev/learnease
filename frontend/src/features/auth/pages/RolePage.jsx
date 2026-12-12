import { useRef, useState } from 'react';
import { useUser } from '@clerk/clerk-react';
import { Group, Paper, Radio, Stack, Text } from '@mantine/core';
import { toast } from 'react-toastify';
import Page from '../../../components/ui/Page.jsx';
import PageHeader from '../../../components/ui/PageHeader.jsx';
import Button from '../../../components/ui/Button.jsx';
import ErrorState from '../../../components/ui/ErrorState.jsx';
import { saveUserRole, userRole } from '../../../lib/userRole.js';
function RoleChoice({ user }) {
  const current = userRole(user), [choice, setChoice] = useState(current || 'student'), [busy, setBusy] = useState(false), [error, setError] = useState(''); const pending = useRef(false);
  async function save(event) { event.preventDefault(); if (pending.current) return; pending.current = true; setBusy(true); setError(''); try { await saveUserRole(user, choice); toast.success('Your role is saved.'); } catch { setError('Your role was not saved. Check your connection and try again.'); } finally { pending.current = false; setBusy(false); } }
  return <><PageHeader title="Your role" description="Choose the workspace that fits your goals. Change it any time from the sidebar." /><Paper component="form" onSubmit={save} aria-busy={busy}><Stack gap="lg"><Text size="sm" role="status" c="dimmed">{current ? `Current role: ${current === 'teacher' ? 'Teacher' : 'Student'}.` : 'No role chosen. You can keep learning and choose later.'}</Text><Radio.Group label="I want to" value={choice} onChange={setChoice}><Stack gap="lg" mt="md">{[['student', 'Learn as a student', 'Study courses, take quizzes and plan your week.'], ['teacher', 'Create courses as a teacher', 'Publish coding courses. You can still use all learning tools.']].map(([value, label, description]) => <Radio key={value} value={value} label={label} description={description} disabled={busy} styles={{ body: { minHeight: 44, alignItems: 'center' }, label: { cursor: 'pointer', minHeight: 24 }, description: { color: 'var(--le-muted)' } }} />)}</Stack></Radio.Group>{error && <ErrorState message={error} />}<Group><Button type="submit" disabled={busy || current === choice}>{busy ? 'Saving…' : 'Save role'}</Button>{current === 'teacher' && <Button to="/teacher" variant="secondary">Go to Teach</Button>}</Group></Stack></Paper></>;
}
export default function RolePage() { const { user } = useUser(); return <Page size="sm"><RoleChoice key={user.id} user={user} /></Page>; }