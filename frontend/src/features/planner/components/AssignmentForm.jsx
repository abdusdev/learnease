import Button from "../../../components/ui/Button.jsx";
import Card from "../../../components/ui/Card.jsx";
import FormField from "../../../components/ui/FormField.jsx";
import SubmitButton from "../../../components/ui/SubmitButton.jsx";
import useValidatedForm from "../../../hooks/useValidatedForm.js";
import { localDateValue, validateAssignment } from "../lib/validation.js";

export default function AssignmentForm({ onAdd, editData, onCancel }) {
  const form = useValidatedForm({ assignmentName: editData?.assignmentName || "", deadlineDate: editData?.deadlineDate?.slice(0, 10) || "", deadlineTime: editData?.deadlineTime || "" }, validateAssignment, onAdd);
  return <Card as="form" noValidate onSubmit={form.submit} className="mx-auto flex max-w-md flex-col gap-4">
    <FormField label="Assignment name" name="assignmentName" value={form.values.assignmentName} error={form.errors.assignmentName} onChange={(event) => form.change("assignmentName", event.target.value)} maxLength={160} required disabled={form.busy} />
    <FormField label="Deadline date" name="deadlineDate" type="date" min={localDateValue()} value={form.values.deadlineDate} error={form.errors.deadlineDate} onChange={(event) => form.change("deadlineDate", event.target.value)} required disabled={form.busy} />
    <FormField label="Deadline time" name="deadlineTime" type="time" value={form.values.deadlineTime} error={form.errors.deadlineTime} onChange={(event) => form.change("deadlineTime", event.target.value)} hint="Choose a future date and time." required disabled={form.busy} />
    {form.saveError && <p role="alert" className="text-red-200">{form.saveError}</p>}
    <SubmitButton busy={form.busy} busyLabel="Saving assignment…">{editData ? "Update assignment" : "Add assignment"}</SubmitButton>
    {editData && <Button variant="secondary" disabled={form.busy} onClick={onCancel}>Cancel edit</Button>}
  </Card>;
}
