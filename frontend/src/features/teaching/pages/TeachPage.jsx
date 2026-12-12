import PageHeader from '../../../components/ui/PageHeader.jsx';
import Button from '../../../components/ui/Button.jsx';

export default function TeachPage() {
  return <main id="main-content" tabIndex={-1} className="mx-auto min-h-screen max-w-7xl px-4 pb-12 pt-28 sm:px-6"><PageHeader title="Teach" description="Your teacher workspace." /><Button to="/role" variant="secondary">Change role</Button></main>;
}
