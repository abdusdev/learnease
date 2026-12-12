import { useRef, useState } from 'react';
import { useUser } from '@clerk/clerk-react';
import { toast } from 'react-toastify';
import PageHeader from '../../../components/ui/PageHeader.jsx';
import FormField from '../../../components/ui/FormField.jsx';
import Button from '../../../components/ui/Button.jsx';
import ErrorState from '../../../components/ui/ErrorState.jsx';
import { saveUserRole, userRole } from '../../../lib/userRole.js';

function RoleChoice({ user }) {
  const current = userRole(user);
  const [choice, setChoice] = useState(current || 'student');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const pending = useRef(false);
  async function save(event) {
    event.preventDefault();
    if (pending.current) return;
    pending.current = true; setBusy(true); setError('');
    try { await saveUserRole(user, choice); toast.success('Your role is saved.'); }
    catch { setError('Your role was not saved. Check your connection and try again.'); }
    finally { pending.current = false; setBusy(false); }
  }
  return <><PageHeader title="Your role" description="Choose how you want to use LearnEase. You can change this from your account menu." />
    <p className="mb-6 text-muted">{current ? `Current role: ${current === 'teacher' ? 'Teacher' : 'Student'}.` : 'No role chosen yet. You can keep browsing and choose later.'} Everyone can use the learning tools.</p>
    <form onSubmit={save} className="max-w-xl space-y-6" aria-busy={busy}>
      <FormField as="select" label="I want to" value={choice} onChange={event => setChoice(event.target.value)} disabled={busy}>
        <option value="student">Learn as a student</option><option value="teacher">Create courses as a teacher</option>
      </FormField>
      {error && <ErrorState message={error} />}
      <div className="flex flex-wrap gap-3"><Button type="submit" disabled={busy || choice === current}>{busy ? 'Saving…' : 'Save role'}</Button><Button to="/" variant="secondary">Back to home</Button>{current === 'teacher' && <Button to="/teach" variant="secondary">Go to Teach</Button>}</div>
    </form></>;
}

export default function RolePage() {
  const { user } = useUser();
  return <main id="main-content" tabIndex={-1} className="mx-auto min-h-screen max-w-7xl px-4 pb-12 pt-28 sm:px-6"><RoleChoice key={user.id} user={user} /></main>;
}
