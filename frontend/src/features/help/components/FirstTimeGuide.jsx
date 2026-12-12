import { useEffect, useState } from 'react';
import { Progress, Stack, Text } from '@mantine/core';
import { useUser } from '@clerk/clerk-react';
import { useLocation } from 'react-router-dom';
import ConfirmDialog from '../../../components/ui/ConfirmDialog.jsx';
import Button from '../../../components/ui/Button.jsx';

const shownThisVisit = new Set();
const steps = [
  ['Find a course', 'Open Courses, choose a course and select Enrol. Sign in to save your learning.'],
  ['Learn and check your progress', 'Open My Learning to continue a lesson. Mark lessons complete, pass the course quiz and view your certificate. Some teacher courses do not have a quiz.'],
  ['Plan your study time', 'Use the Planner links in the sidebar for study slots, deadlines and files. Activity records your study days. On a phone, open Navigation to find these links.'],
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
  return <ConfirmDialog open={open} title={`Quick guide · ${step + 1} of 3: ${steps[step][0]}`} description={steps[step][1]} cancelLabel="Skip guide" confirmLabel={step === 2 ? 'Done' : 'Next'} confirmVariant="primary" onCancel={() => setOpen(false)} onConfirm={() => step === 2 ? setOpen(false) : setStep(step + 1)}><Stack gap="md"><Progress value={(step + 1) / 3 * 100} aria-label={`Guide step ${step + 1} of 3`} /><Text role="status" className="sr-only">Step {step + 1} of 3. {steps[step][0]}. {steps[step][1]}</Text><Text size="sm" c="dimmed">Reopen Quick guide near the bottom of the sidebar. About has more help.</Text>{notice && <Text role="status" size="sm">{notice}</Text>}{step > 0 && <div><Button variant="secondary" onClick={() => setStep(step - 1)}>Back</Button></div>}</Stack></ConfirmDialog>;
}
export default function FirstTimeGuide() {
  const { user } = useUser();
  return user ? <Guide key={user.id} userId={user.id} /> : null;
}
