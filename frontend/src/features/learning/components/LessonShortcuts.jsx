import { useEffect, useState } from 'react';
import { Group, Kbd, Stack, Switch, Text } from '@mantine/core';
import { useNavigate } from 'react-router-dom';
import Button from '../../../components/ui/Button.jsx';
import ConfirmDialog from '../../../components/ui/ConfirmDialog.jsx';
import { adjacentLessons, lessonPlayerPath } from '../../../lib/learningNavigation.js';
import { lessonShortcut, shortcutKey, shortcutsEnabled } from '../lib/lessonShortcuts.js';

export default function LessonShortcuts({ userId, course, lectureId, completed, completionRef }) {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [enabled, setEnabled] = useState(() => shortcutsEnabled(userId));
  const [notice, setNotice] = useState('');
  useEffect(() => {
    const sync = event => { if (event.key === shortcutKey(userId) || event.key === null) setEnabled(shortcutsEnabled(userId)); };
    window.addEventListener('storage', sync); return () => window.removeEventListener('storage', sync);
  }, [userId]);
  useEffect(() => {
    if (!enabled || open) return;
    const handle = event => {
      const action = lessonShortcut(event, Boolean(document.querySelector('dialog[open], [role="dialog"], [role="menu"]')));
      if (!action) return;
      const adjacent = adjacentLessons(course, lectureId);
      if (action === 'complete') { if (!completed) { event.preventDefault(); completionRef.current?.click(); } }
      else if (adjacent[action]) { event.preventDefault(); navigate(lessonPlayerPath(course.id, adjacent[action].lectureId)); }
    };
    window.addEventListener('keydown', handle); return () => window.removeEventListener('keydown', handle);
  }, [enabled, open, course, lectureId, completed, completionRef, navigate]);
  function toggle(value) {
    setEnabled(value);
    try { localStorage.setItem(shortcutKey(userId), value ? 'on' : 'off'); setNotice(''); }
    catch { setNotice('Changed for this visit. Your browser could not save this setting.'); }
  }
  return <><Button variant="subtle" onClick={() => setOpen(true)}>Shortcuts</Button><ConfirmDialog open={open} title="Lesson shortcuts" description="Use these keys outside the video and other controls. They do nothing while you type or a menu is open." confirmLabel="Done" cancelLabel={null} confirmVariant="primary" onConfirm={() => setOpen(false)} onCancel={() => setOpen(false)}><Stack gap="md">{[['N', 'Next lesson'], ['P', 'Previous lesson'], ['C', 'Mark complete']].map(([key, label]) => <Group key={key} justify="space-between"><Text>{label}</Text><Kbd>{key}</Kbd></Group>)}<Text size="sm" c="dimmed">Only available lessons open. C keeps a completed lesson complete; use the completion button to undo.</Text><Switch checked={enabled} onChange={event => toggle(event.currentTarget.checked)} label="Enable lesson shortcuts" styles={{ root: { minHeight: 44, display: 'flex', alignItems: 'center' }, label: { cursor: 'pointer' } }} />{notice && <Text role="status" size="sm">{notice}</Text>}</Stack></ConfirmDialog></>;
}