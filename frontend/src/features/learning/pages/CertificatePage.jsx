import { useParams } from "react-router-dom";
import { useCourse } from "../../../hooks/useCourses.js";
import useLearning from "../../../hooks/useLearning.js";
import { certificateStatus } from "../../../lib/learningStore.js";
import Breadcrumbs from "../../../components/layout/Breadcrumbs.jsx";
import PageHeader from "../../../components/ui/PageHeader.jsx";
import Button from "../../../components/ui/Button.jsx";
import Skeleton from "../../../components/ui/Skeleton.jsx";
import ErrorState from "../../../components/ui/ErrorState.jsx";
import LockedCertificate from "../components/LockedCertificate.jsx";
import CertificateReady from "../components/CertificateReady.jsx";

export default function CertificatePage() {
  const { courseId } = useParams();
  const { course, loading, error, retry } = useCourse(courseId);
  const learning = useLearning();
  const coursePath = `/course-page/${encodeURIComponent(courseId)}`;
  const layout = "certificate-page mx-auto min-h-[70vh] max-w-4xl px-4 pb-12 pt-28 sm:px-6";
  if (loading || !learning.isLoaded) return <main id="main-content" tabIndex={-1} className={layout}><p role="status">Loading certificate requirements…</p><Skeleton className="mt-4 h-64 w-full" /></main>;
  if (!course) return <main id="main-content" tabIndex={-1} className={layout}><PageHeader title="Course unavailable" /><ErrorState message={error || "This course could not be found. Choose another course or retry."} onRetry={retry} /><Button to="/my-learning" variant="secondary">Back to My Learning</Button></main>;
  if (learning.error) return <main id="main-content" tabIndex={-1} className={layout}><PageHeader title="Learning data unavailable" /><ErrorState message={learning.error} onRetry={learning.retry} retryLabel="Check browser storage again" /><Button to={coursePath} variant="secondary">Back to course</Button></main>;
  const record = learning.state[courseId];
  const status = certificateStatus(course, record);
  return <main id="main-content" tabIndex={-1} className={layout}>
    <div className="certificate-screen-only"><Breadcrumbs items={[{ label: "My Learning", to: "/my-learning" }, { label: course.courseTitle, to: coursePath }, { label: "Certificate" }]} />
    <PageHeader title={`${course.courseTitle} certificate`} description={status.eligible ? "You have completed the course. View and print your certificate below." : "Complete every lesson and pass the course quiz to unlock your certificate."} />
    {learning.warning && <p role="status" className="mb-6 rounded-control border border-amber-200 p-4 text-amber-100">{learning.warning}</p>}</div>
    {status.eligible ? <CertificateReady key={`${learning.userId}:${courseId}`} course={course} userId={learning.userId} issueCertificate={learning.issueCertificate} /> : <LockedCertificate course={course} record={record} />}
  </main>;
}
