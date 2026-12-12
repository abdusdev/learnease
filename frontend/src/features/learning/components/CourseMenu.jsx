import { useState } from 'react';
import Button from '../../../components/ui/Button.jsx';
import ConfirmDialog from '../../../components/ui/ConfirmDialog.jsx';

export default function CourseMenu({ name, onLeave }) {
  const [open, setOpen] = useState(false);
  const [error, setError] = useState('');
  return <><details className="mt-3 rounded-control border border-outline bg-surface px-4"><summary aria-label={`Course options: ${name}`} className="min-h-11 cursor-pointer py-3 font-semibold">Course options</summary><Button aria-label={`Leave course: ${name}`} variant="danger" className="mb-3" onClick={() => { setError(''); setOpen(true); }}>Leave course<span className="sr-only">: {name}</span></Button></details>
    <ConfirmDialog open={open} title="Leave course?" description={`Leave “${name}”? Your progress, quiz score and certificate date will be removed from this browser. You can undo for five seconds after confirming. Your planner entries and files will stay.`} confirmLabel="Leave course" cancelLabel="Keep course" confirmVariant="danger" error={error} onCancel={() => setOpen(false)} onConfirm={() => { if (!onLeave()) setError('The course could not be removed. Try again.'); else setOpen(false); }} />
  </>;
}
