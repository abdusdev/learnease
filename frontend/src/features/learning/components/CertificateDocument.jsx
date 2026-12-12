import { Award } from "lucide-react";
import { formatCertificateDate } from "../lib/certificateDetails.js";
import "../styles/certificate.css";

export default function CertificateDocument({ course, studentName, issuedAt, id }) {
  return <article className="certificate-sheet flex min-h-[28rem] flex-col justify-between gap-8 rounded-panel border-2 border-outline bg-surface p-6 text-center text-ink sm:p-10" aria-labelledby="certificate-title">
    <header className="space-y-3"><p className="certificate-brand text-xl font-bold tracking-wider">LearnEase</p><Award aria-hidden="true" size={40} className="certificate-award mx-auto text-primary" /><h2 id="certificate-title" className="text-2xl font-bold sm:text-3xl">Certificate of completion</h2></header>
    <div className="space-y-4"><p className="text-muted">Presented to</p><p data-long-name={studentName.length > 80 ? "true" : undefined} className="certificate-student break-words text-3xl font-bold text-primary [overflow-wrap:anywhere] sm:text-4xl">{studentName}</p><p className="text-muted">for completing all lessons and passing the course quiz in</p><p className="certificate-course break-words text-2xl font-semibold [overflow-wrap:anywhere] sm:text-3xl">{course.courseTitle}</p></div>
    <dl className="grid gap-4 border-t border-outline pt-6 text-sm sm:grid-cols-2"><div><dt className="font-semibold">Date issued</dt><dd className="mt-1"><time dateTime={issuedAt}>{formatCertificateDate(issuedAt)}</time></dd></div><div><dt className="font-semibold">Certificate ID</dt><dd className="mt-1 break-all font-mono">{id}</dd></div></dl>
  </article>;
}
