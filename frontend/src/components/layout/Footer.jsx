import { Link } from 'react-router-dom';
import { useUser } from '@clerk/clerk-react';
import TextSizeControl from '../ui/TextSizeControl.jsx';
import { userRole } from '../../lib/userRole.js';

export default function Footer() {
  const { user } = useUser();
  const links = [['Home', '/'], ['Courses', '/courselist'], ...(userRole(user) === 'teacher' ? [['Your courses', '/teacher']] : [['My Learning', '/my-learning'], ['My Planner', '/planner']]), ['About', '/about']];
  return <footer className="mt-10 border-t border-outline bg-surface px-6 py-6 text-ink">
    <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-2">
      <div><p className="mb-1 text-xl font-bold">LearnEase</p><p className="text-sm text-muted">Learn coding, plan your study time and track your progress.</p></div>
      <nav aria-label="Footer navigation"><h2 className="mb-2 font-semibold">Quick links</h2><ul className="flex flex-wrap gap-2">{links.map(([label, path]) => <li key={path}><Link to={path} className="inline-flex min-h-11 items-center rounded px-2 text-muted underline hover:text-ink">{label}</Link></li>)}</ul></nav>
    </div>
    <div className="mx-auto mt-6 max-w-6xl"><TextSizeControl /></div>
    <p className="mt-6 border-t border-outline pt-4 text-center text-sm text-muted">&copy; {new Date().getFullYear()} LearnEase.</p>
  </footer>;
}