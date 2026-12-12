import { useLocation } from "react-router-dom";
import PageHeader from "../components/ui/PageHeader.jsx";
import Button from "../components/ui/Button.jsx";
import Breadcrumbs from "../components/layout/Breadcrumbs.jsx";

export default function NotFoundPage() {
  const { pathname } = useLocation();
  return <main id="main-content" tabIndex={-1} className="mx-auto min-h-[70vh] max-w-5xl px-4 pb-12 pt-28 sm:px-6">
    <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: "Page not found" }]} />
    <PageHeader title="Page not found" description="This address may have changed. Choose where you want to go next." />
    <p className="mb-6 break-all text-muted">{pathname}</p>
    <div className="flex flex-wrap gap-3"><Button to="/">Go to Home</Button><Button to="/courselist" variant="secondary">Browse courses</Button></div>
  </main>;
}
