import { useRef, useState } from 'react';
import { Trash2 } from 'lucide-react';
import Button from './Button.jsx';
import ConfirmDialog from './ConfirmDialog.jsx';
export default function DeleteAction({ name, actionLabel, onDelete, undoable = false }) {
  const [open, setOpen] = useState(false), [busy, setBusy] = useState(false), [error, setError] = useState(''); const pending = useRef(false);
  async function confirm() { if (pending.current) return; pending.current = true; setBusy(true); setError(''); try { if (await onDelete() === false) setError('The item could not be deleted. Check your connection and try again.'); else setOpen(false); } catch { setError('The item could not be deleted. Check your connection and try again.'); } finally { pending.current = false; setBusy(false); } }
  return <><Button variant="danger" aria-label={`${actionLabel}: ${name}`} leftSection={<Trash2 size={15} aria-hidden="true" />} onClick={() => { setError(''); setOpen(true); }}>Delete</Button><ConfirmDialog open={open} title={`${actionLabel}?`} description={`Delete “${name}”? ${undoable ? 'Undo within five seconds after confirming.' : 'This cannot be undone.'}`} confirmLabel={actionLabel} cancelLabel="Cancel" confirmVariant="danger" busy={busy} busyLabel="Deleting… Please wait." error={error} onCancel={() => setOpen(false)} onConfirm={confirm} /></>;
}