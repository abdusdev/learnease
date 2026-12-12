import { useEffect, useState } from 'react';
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
  return <><Button variant="secondary" className="mt-4" onClick={() => setOpen(true)}>Shortcuts</Button>
    <ConfirmDialog open={open} title="Lesson shortcuts" description="Use these keys on the lesson page, outside the video and other controls. Keys do nothing while you type or a menu is open." confirmLabel="Done" cancelLabel={null} confirmVariant="primary" onConfirm={() => setOpen(false)} onCancel={() => setOpen(false)}>
      <ul className="mb-4 space-y-2"><li><kbd>N</kbd> — Next lesson</li><li><kbd>P</kbd> — Previous lesson</li><li><kbd>C</kbd> — Mark complete</li></ul>
      <p className="mb-4 text-muted">At the first or last lesson, only available lessons can be opened. C keeps a completed lesson complete. Use the completion button to undo.</p>
      <label className="mb-4 flex min-h-11 items-center gap-3"><input type="checkbox" className="h-6 w-6 shrink-0" checked={enabled} onChange={event => toggle(event.target.checked)} />Enable lesson shortcuts</label>
      {notice && <p role="status" className="mb-4">{notice}</p>}
    </ConfirmDialog></>;
}
