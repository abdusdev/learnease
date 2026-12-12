import { useEffect, useState } from "react";
import { useClerk, useUser } from "@clerk/clerk-react";
import { Printer } from "lucide-react";
import { toast } from "react-toastify";
import Button from "../../../components/ui/Button.jsx";
import { Group, Paper, Stack, Text, Title } from "@mantine/core";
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

  if (view.status === 'loading') return <Stack><Text role="status">Preparing your certificate…</Text><Skeleton h={220} /></Stack>;
  if (view.status === 'error') return <ErrorState message={view.error} onRetry={() => setAttempt(attempt + 1)} retryLabel="Retry certificate" />;
  if (!studentName) return <Paper><Stack gap="md"><Title order={2}>Add your name to your account</Title><Text c="dimmed">Your certificate uses your account name. Add it, then return here.</Text><div><Button onClick={() => { setActionError(''); try { openUserProfile(); } catch { setActionError('Account settings could not be opened. Try the account button in the sidebar.'); } }}>Manage account</Button></div>{actionError && <Text role="alert">{actionError}</Text>}</Stack></Paper>;
  return <><CertificateDocument course={course} studentName={studentName} issuedAt={view.issuedAt} id={view.id} /><Stack className="certificate-screen-only" gap="sm"><Group gap="sm"><Button leftSection={<Printer size={18} aria-hidden="true" />} onClick={() => { setActionError(''); try { window.print(); } catch { setActionError('The print dialog could not be opened. Try your browser’s Print command.'); } }}>Print / Save as PDF</Button><Button to="/my-learning" variant="secondary">My Learning</Button></Group><Text size="sm" c="dimmed">Choose Print or Save as PDF. Only the certificate appears in the printout.</Text>{actionError && <Text role="alert" c="red.8">{actionError}</Text>}</Stack></>;
}