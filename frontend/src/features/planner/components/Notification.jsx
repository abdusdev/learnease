import { useEffect, useRef, useState } from 'react';
import { useUser } from '@clerk/clerk-react';
import { toast } from 'react-toastify';
import { getTimetable } from '../../../services/timetable.service.js';
import useUndoableList from '../../../hooks/useUndoableList.js';
import { claimReminder, readReminderSetting, reminderKey, reminderSlots } from '../lib/reminderSchedule.js';
import { ReminderContext } from '../lib/reminderContext.js';

const FIELDS = ['_id', 'subject', 'day', 'time'];
function ReminderSession({ userId, children }) {
  const [enabled, setEnabled] = useState(() => readReminderSetting(userId));
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');
  const pending = useRef(false);
  const sent = useRef(new Set());
  const supported = 'Notification' in window && window.isSecureContext;
  const list = useUndoableList(getTimetable, enabled ? userId : null, FIELDS, 'timetable');
  const { retry } = list;
  useEffect(() => {
    const sync = event => { if (event.key === reminderKey(userId) || event.key === null) setEnabled(readReminderSetting(userId)); };
    window.addEventListener('storage', sync);
    return () => window.removeEventListener('storage', sync);
  }, [userId]);
  useEffect(() => {
    if (!enabled) return;
    const refresh = () => retry();
    window.addEventListener('learnease:timetable-changed', refresh);
    window.addEventListener('focus', refresh);
    const timer = setInterval(refresh, 60000);
    return () => { clearInterval(timer); window.removeEventListener('learnease:timetable-changed', refresh); window.removeEventListener('focus', refresh); };
  }, [enabled, retry]);
  useEffect(() => {
    if (!enabled || list.loading || list.error) return;
    let timer;
    function tick() {
      clearTimeout(timer);
      const now = Date.now();
      const slots = reminderSlots(list.data, new Date(now));
      for (const slot of slots) {
        if (slot.due > now || !claimReminder(userId, slot.key, sent.current)) continue;
        const body = `${slot.subject} starts at ${slot.time}.`;
        if (supported && Notification.permission === 'granted') {
          try { new Notification('Study reminder', { body, tag: slot.key, icon: '/design-education-learning-svgrepo-com.svg' }); }
          catch { toast.info(body, { toastId: `study-${slot.key}` }); setMessage('Your browser could not show a device alert. Reminders will appear in LearnEase.'); }
        } else { toast.info(body, { toastId: `study-${slot.key}` }); setMessage('Device alerts are blocked. Allow notifications in your browser settings, or keep using reminders here.'); }
      }
      const next = slots.find(slot => slot.due > now);
      timer = setTimeout(tick, Math.max(100, Math.min(30000, next ? next.due - now : 30000)));
    }
    tick();
    window.addEventListener('focus', tick);
    document.addEventListener('visibilitychange', tick);
    return () => { clearTimeout(timer); window.removeEventListener('focus', tick); document.removeEventListener('visibilitychange', tick); };
  }, [enabled, list.data, list.loading, list.error, supported, userId]);
  async function toggle() {
    if (pending.current) return;
    if (enabled) {
      setEnabled(false);
      try { localStorage.setItem(reminderKey(userId), 'off'); setMessage(''); } catch { setMessage('Reminders are off for this visit. Your browser could not save the setting.'); }
      return;
    }
    if (!supported) { setMessage('This browser cannot show device notifications. Try a supported browser with a secure connection.'); return; }
    pending.current = true; setBusy(true); setMessage('');
    try {
      const permission = Notification.permission === 'granted' ? 'granted' : await Notification.requestPermission();
      if (permission !== 'granted') { setMessage(permission === 'denied' ? 'Notifications are blocked. Allow them in your browser settings, then try again.' : 'Permission was not granted. You can try again when you are ready.'); return; }
      setEnabled(true);
      try { localStorage.setItem(reminderKey(userId), 'on'); } catch { setMessage('Reminders are on for this visit. Your browser could not save the setting.'); }
    } catch { setMessage('Reminders could not be turned on. Check your browser settings and try again.'); }
    finally { pending.current = false; setBusy(false); }
  }
  return <ReminderContext.Provider value={{ enabled, busy, supported, toggle, message: !supported ? 'This browser cannot show device notifications.' : message, loading: list.loading, loadError: list.error, retry }}>{children}</ReminderContext.Provider>;
}

// Mounted once outside route/hidden-tool boundaries; no permission request on load.
export default function ClassNotification({ children }) {
  const { user } = useUser();
  return user ? <ReminderSession key={user.id} userId={user.id}>{children}</ReminderSession> : children;
}