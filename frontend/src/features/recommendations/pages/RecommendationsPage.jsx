import { useId, useState } from "react";
import { useUser } from "@clerk/clerk-react";
import { toast } from "react-toastify";
import { Plus } from "lucide-react";
import { addUserRecommendation } from "../../../services/userRecommendation.service.js";
import Recommendations from "../components/Recommendations.jsx";
import PageHeader from "../../../components/ui/PageHeader.jsx";
import Button from "../../../components/ui/Button.jsx";
import FormField from "../../../components/ui/FormField.jsx";
import ConfirmDialog from "../../../components/ui/ConfirmDialog.jsx";
import useValidatedForm from "../../../hooks/useValidatedForm.js";
import { validateRecommendation } from "../../planner/lib/validation.js";
import { readRecord, requestError } from "../../../lib/api.js";

function RecommendationContent({ user }) {
  const [showPopup, setShowPopup] = useState(false);
  const [version, setVersion] = useState(0);
  const formId = useId();
  const save = async (values) => {
    try {
      const response = await addUserRecommendation({ ...values, userId: user.id });
      await readRecord(response, ["_id", "subject", "comment"]);
      setVersion((current) => current + 1);
      setShowPopup(false);
      toast.success("Recommendation added.");
      return true;
    } catch (error) {
      toast.error(requestError(error, "Recommendation could not be saved. Try again."));
      return false;
    }
  };
  const form = useValidatedForm({ subject: "", comment: "" }, validateRecommendation, save);
  return <main id="main-content" tabIndex={-1} className="mx-auto min-h-screen max-w-5xl px-4 pb-10 pt-28 sm:px-6">
    <PageHeader title="Study recommendations" description="Share practical study tips with other learners." />
    <Button onClick={() => setShowPopup(true)}><Plus size={18} aria-hidden="true" />Add recommendation</Button>
    <ConfirmDialog open={showPopup} title="Add recommendation" description="Share a subject and a helpful study tip." confirmLabel="Add recommendation" cancelLabel="Cancel" confirmVariant="primary" confirmForm={formId} busy={form.busy} busyLabel="Saving recommendation…" error={form.saveError} onCancel={() => { setShowPopup(false); form.reset(); }}>
      <form id={formId} noValidate onSubmit={form.submit} className="mb-6 space-y-4">
        <FormField label="Subject" name="subject" value={form.values.subject} onChange={(event) => form.change("subject", event.target.value)} error={form.errors.subject} maxLength={160} disabled={form.busy} required autoFocus />
        <FormField as="textarea" label="Comment" name="comment" value={form.values.comment} onChange={(event) => form.change("comment", event.target.value)} error={form.errors.comment} maxLength={2000} rows={4} disabled={form.busy} required />
      </form>
    </ConfirmDialog>
    <Recommendations currentUserId={user?.id} version={version} />
  </main>;
}

export default function RecommendationsPage() {
  const { user } = useUser();
  return <RecommendationContent key={user?.id} user={user} />;
}
