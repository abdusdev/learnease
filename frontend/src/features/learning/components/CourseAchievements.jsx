import { Award, BadgeCheck, CircleCheck } from "lucide-react";
import Badge from "../../../components/ui/Badge.jsx";
import { certificateStatus } from "../../../lib/learningStore.js";
import { certificateEarned } from "../lib/learningSummary.js";
import { formatCertificateDate } from "../lib/certificateDetails.js";

export default function CourseAchievements({ course, record }) {
  const status = certificateStatus(course, record);
  return <div className="space-y-3">
    <div className="flex flex-wrap gap-2">{status.quizPassed && <Badge icon={CircleCheck}>Quiz passed</Badge>}{status.eligible && <Badge icon={BadgeCheck}>Certificate ready</Badge>}</div>
    {certificateEarned(record) && <p className="flex items-start gap-2 text-sm text-muted"><Award size={20} className="shrink-0" aria-hidden="true" /><span>Certificate earned: {formatCertificateDate(record.certificateIssuedAt)}{!status.eligible && course && ". Complete the current requirements to view it again."}</span></p>}
  </div>;
}
