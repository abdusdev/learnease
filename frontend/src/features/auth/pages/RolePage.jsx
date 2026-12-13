import { useRef, useState } from 'react';
import { useUser } from '@clerk/clerk-react';
import { Navigate, useSearchParams } from 'react-router-dom';
import { Paper, Radio, Stack, Text } from '@mantine/core';
import { toast } from 'react-toastify';
import Page from '../../../components/ui/Page.jsx';
import PageHeader from '../../../components/ui/PageHeader.jsx';
import Button from '../../../components/ui/Button.jsx';
import ConfirmDialog from '../../../components/ui/ConfirmDialog.jsx';
import ErrorState from '../../../components/ui/ErrorState.jsx';
import { saveUserRole, userRole } from '../../../lib/userRole.js';
import { getSafeReturnTo } from '../../../lib/authRedirect.js';

export default function RolePage() {
  const { user } = useUser(); const [params] = useSearchParams();
  const [choice, setChoice] = useState(''), [confirm, setConfirm] = useState(false), [busy, setBusy] = useState(false), [error, setError] = useState('');
  const pending = useRef(false); const current = userRole(user);
  const requested = getSafeReturnTo(params.get('redirect_url'));
  const destination = /^\/role(?:[/?#]|$)/.test(requested) || (current === 'teacher' && /^\/(my-learning|learn|quiz|certificate|planner|timetable|assignments|uploads|quizzes|attendance|recommendations)(?:[/?#]|$)/.test(requested)) || (current === 'student' && /^\/(teach|teacher)(?:[/?#]|$)/.test(requested)) ? '/' : requested;
  async function save() {
    if (pending.current || !choice) return;
    pending.current = true; setBusy(true); setError('');
    try { await saveUserRole(user, choice); toast.success('Your role is saved.'); }
    catch { setError('Your role was not saved. Check your connection and try again.'); }
    finally { pending.current = false; setBusy(false); }
  }
  if (current) return <Navigate to={destination} replace />;
  return <Page size="sm"><PageHeader title="Choose your role" description="Choose once before you begin. Your role cannot be changed later." /><Paper><Stack gap="lg"><Radio.Group label="How will you use LearnEase?" value={choice} onChange={setChoice}><Stack gap="lg" mt="md">{[['student', 'Student', 'Enrol in courses, complete lessons and quizzes, and use the Planner.'], ['teacher', 'Teacher', 'Create courses and quizzes. Teachers cannot enrol or use student tools.']].map(([value, label, description]) => <Radio key={value} value={value} label={label} description={description} styles={{ body: { minHeight: 44, alignItems: 'center' }, label: { cursor: 'pointer' }, description: { color: 'var(--le-muted)' } }} />)}</Stack></Radio.Group><Text size="sm" c="dimmed">Use a separate account if you need a different role.</Text><div><Button disabled={!choice} onClick={() => { setError(''); setConfirm(true); }}>Continue</Button></div></Stack></Paper><ConfirmDialog open={confirm} title={`Choose ${choice === 'teacher' ? 'Teacher' : 'Student'}?`} description="This choice is permanent for this account. You cannot switch roles later." confirmLabel="Confirm role" cancelLabel="Go back" confirmVariant="primary" busy={busy} error={error} onConfirm={save} onCancel={() => setConfirm(false)} />{!confirm && error && <ErrorState message={error} />}</Page>;
}