import { useState } from 'react';
import { Menu } from '@mantine/core';
import { LogOut, MoreHorizontal } from 'lucide-react';
import Button from '../../../components/ui/Button.jsx';
import ConfirmDialog from '../../../components/ui/ConfirmDialog.jsx';
export default function CourseMenu({ name, onLeave }) {
  const [open, setOpen] = useState(false); const [error, setError] = useState('');
  return <><Menu position="bottom-start"><Menu.Target><Button variant="subtle" leftSection={<MoreHorizontal size={18} aria-hidden="true" />} aria-label={`Course options: ${name}`}>Course options</Button></Menu.Target><Menu.Dropdown><Menu.Item color="red.8" leftSection={<LogOut size={16} aria-hidden="true" />} onClick={() => { setError(''); setOpen(true); }} style={{ minHeight: 44 }}>Leave course: {name}</Menu.Item></Menu.Dropdown></Menu><ConfirmDialog open={open} title="Leave course?" description={`Leave “${name}”? Your progress, quiz score and certificate date will be removed from this browser. Undo within five seconds to keep them. Your planner entries and files will stay.`} confirmLabel="Leave course" cancelLabel="Keep course" confirmVariant="danger" error={error} onCancel={() => setOpen(false)} onConfirm={() => { if (!onLeave()) setError('The course could not be removed. Try again.'); else setOpen(false); }} /></>;
}