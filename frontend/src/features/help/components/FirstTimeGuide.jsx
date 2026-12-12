import { useEffect, useState } from 'react';
import { useUser } from '@clerk/clerk-react';
import { useLocation } from 'react-router-dom';
import ConfirmDialog from '../../../components/ui/ConfirmDialog.jsx';
import Button from '../../../components/ui/Button.jsx';

const shownThisVisit = new Set();
const steps = [
  ['Find a course', 'Open Courses, choose a course and select Enrol. Sign in to save your learning.'],
  ['Learn and check your progress', 'Open My Learning to continue a lesson. Mark lessons complete, pass the course quiz and view your certificate. Some teacher courses do not have a quiz.'],
  ['Plan your study time', 'Use My Planner for study slots, deadlines, notes and files. Activity shows your study days. You can turn on study reminders in Timetable.'],
];
function Guide({ userId }) {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState(0);
  const [notice, setNotice] = useState('');
  useEffect(() => {
    const show = () => { setStep(0); setOpen(true); };
    window.addEventListener('learnease:open-guide', show);
    return () => window.removeEventListener('learnease:open-guide', show);
  }, []);
  useEffect(() => {
    if (pathname !== '/' || shownThisVisit.has(userId)) return;
    const key = `learnease:${userId}:guide-seen`;
    try { if (localStorage.getItem(key) === 'yes') return; } catch { /* Show once this visit. */ }
    shownThisVisit.add(userId);
    try { localStorage.setItem(key, 'yes'); } catch { setNotice('Your browser could not save this choice. The guide may return on your next visit.'); }
    setOpen(true);
  }, [pathname, userId]);
  return <ConfirmDialog open={open} title={`Quick guide · ${step + 1} of 3: ${steps[step][0]}`} description={steps[step][1]} cancelLabel="Skip guide" confirmLabel={step === 2 ? 'Done' : 'Next'} confirmVariant="primary" onCancel={() => setOpen(false)} onConfirm={() => step === 2 ? setOpen(false) : setStep(step + 1)}>
    <p role="status" className="sr-only">Step {step + 1} of 3. {steps[step][0]}. {steps[step][1]}</p>
    <p className="mb-4 text-muted">Reopen this guide from your account menu. About has more help.</p>
    {notice && <p role="status" className="mb-4">{notice}</p>}
    {step > 0 && <Button variant="secondary" className="mb-4" onClick={() => setStep(step - 1)}>Back</Button>}
  </ConfirmDialog>;
}
export default function FirstTimeGuide() {
  const { user } = useUser();
  return user ? <Guide key={user.id} userId={user.id} /> : null;
}
