import { useId, useState } from 'react';
import { useUser } from '@clerk/clerk-react';
import { Stack } from '@mantine/core';
import { toast } from 'react-toastify';
import { Plus } from 'lucide-react';
import { addUserRecommendation } from '../../../services/userRecommendation.service.js';
import Recommendations from '../components/Recommendations.jsx';
import Page from '../../../components/ui/Page.jsx';
import PageHeader from '../../../components/ui/PageHeader.jsx';
import Button from '../../../components/ui/Button.jsx';
import FormField from '../../../components/ui/FormField.jsx';
import ConfirmDialog from '../../../components/ui/ConfirmDialog.jsx';
import useValidatedForm from '../../../hooks/useValidatedForm.js';
import { validateRecommendation } from '../../planner/lib/validation.js';
import { readRecord, requestError } from '../../../lib/api.js';
function RecommendationContent({ user }) {
  const [open, setOpen] = useState(false), [version, setVersion] = useState(0); const formId = useId();
  async function save(values) { try { await readRecord(await addUserRecommendation({ ...values, userId: user.id }), ['_id', 'subject', 'comment']); setVersion(value => value + 1); setOpen(false); toast.success('Study tip added.'); return true; } catch (error) { toast.error(requestError(error, 'Your study tip could not be saved. Try again.')); return false; } }
  const form = useValidatedForm({ subject: '', comment: '' }, validateRecommendation, save);
  return <Page><PageHeader title="Study tips" description="Practical ideas shared by learners." action={<Button onClick={() => setOpen(true)} leftSection={<Plus size={18} aria-hidden="true" />}>Share a tip</Button>} /><Recommendations currentUserId={user?.id} version={version} /><ConfirmDialog open={open} title="Share a study tip" description="Keep it clear, useful and related to studying." confirmLabel="Share tip" cancelLabel="Cancel" confirmVariant="primary" confirmForm={formId} busy={form.busy} busyLabel="Saving your tip…" error={form.saveError} onCancel={() => { setOpen(false); form.reset(); }}><Stack component="form" id={formId} noValidate onSubmit={form.submit} gap="md"><FormField label="Subject" value={form.values.subject} onChange={event => form.change('subject', event.target.value)} error={form.errors.subject} maxLength={160} disabled={form.busy} required autoFocus /><FormField as="textarea" label="Study tip" value={form.values.comment} onChange={event => form.change('comment', event.target.value)} error={form.errors.comment} maxLength={2000} rows={4} disabled={form.busy} required /></Stack></ConfirmDialog></Page>;
}
export default function RecommendationsPage() { const { user } = useUser(); return <RecommendationContent key={user?.id} user={user} />; }