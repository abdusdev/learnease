import { useEffect, useState } from "react";
import { useClerk, useUser } from "@clerk/clerk-react";
import { Printer } from "lucide-react";
import { toast } from "react-toastify";
import Button from "../../../components/ui/Button.jsx";
import Card from "../../../components/ui/Card.jsx";
import ErrorState from "../../../components/ui/ErrorState.jsx";
import Skeleton from "../../../components/ui/Skeleton.jsx";
import { certificateId, certificateStudentName } from "../lib/certificateDetails.js";
import CertificateDocument from "./CertificateDocument.jsx";

export default function CertificateReady({ course, userId, issueCertificate }) {
  const { user } = useUser();
  const { openUserProfile } = useClerk();
  const [attempt, setAttempt] = useState(0);
  const [view, setView] = useState({ status: "loading" });
  const [actionError, setActionError] = useState("");
  const studentName = certificateStudentName(user);
  const coursePath = `/course-page/${encodeURIComponent(course.id)}`;
  useEffect(() => {
    let active = true;
    setView({ status: "loading" });
    const prepare = async () => {
      try {
        const outcome = await issueCertificate(course.id);
        if (!outcome.ok) { if (active) setView({ status: "error", error: outcome.error }); return; }
        if (outcome.issued) toast.success(`Congratulations on completing ${course.courseTitle}!`, { toastId: `certificate-${userId}-${course.id}` });
        const issuedAt = outcome.state[course.id].certificateIssuedAt;
        const id = await certificateId(userId, course.id, issuedAt);
        if (active) setView({ status: "ready", issuedAt, id });
      } catch (error) {
        console.error("Certificate details could not be prepared", error);
        if (active) setView({ status: "error", error: "Certificate details could not be prepared. Retry or reopen this page." });
      }
    };
    prepare();
    return () => { active = false; };
  }, [course.id, course.courseTitle, userId, issueCertificate, attempt]);

  if (view.status === "loading") return <div><p role="status">Preparing your certificate…</p><Skeleton className="mt-4 h-64 w-full" /></div>;
  if (view.status === "error") return <><ErrorState message={view.error} onRetry={() => setAttempt(attempt + 1)} retryLabel="Retry certificate" /><Button to={coursePath} variant="secondary">Back to course</Button></>;
  if (!studentName) return <Card className="space-y-4"><h2 className="text-2xl font-bold">Add your name to your account</h2><p className="text-muted">Your certificate uses your account name. Add your name, then return here to print it.</p><Button onClick={() => { setActionError(""); try { openUserProfile(); } catch { setActionError("Account settings could not be opened. Try again or use the account menu."); } }}>Manage account</Button>{actionError && <p role="alert">{actionError}</p>}<div><Button to={coursePath} variant="secondary">Back to course</Button></div></Card>;
  return <>
    <CertificateDocument course={course} studentName={studentName} issuedAt={view.issuedAt} id={view.id} />
    <div className="certificate-screen-only mt-6 space-y-4"><div className="flex flex-wrap gap-3"><Button onClick={() => { setActionError(""); try { window.print(); } catch { setActionError("The print dialog could not be opened. Try again or use your browser's Print command."); } }}><Printer size={20} aria-hidden="true" />Print / Save as PDF</Button><Button to={coursePath} variant="secondary">Back to course</Button><Button to="/my-learning" variant="secondary">My Learning</Button></div><p className="text-sm text-muted">Choose Print, or Save as PDF in your browser’s print dialog. The certificate prints without navigation or buttons.</p>{actionError && <p role="alert" className="text-red-200">{actionError}</p>}</div>
  </>;
}
