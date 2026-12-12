import Button from "../../../components/ui/Button.jsx";
import Card from "../../../components/ui/Card.jsx";
import FormField from "../../../components/ui/FormField.jsx";
import SubmitButton from "../../../components/ui/SubmitButton.jsx";
import useValidatedForm from "../../../hooks/useValidatedForm.js";
import { validateSubject, WEEKDAYS } from "../lib/validation.js";

export default function SubjectForm({ onAdd, editData, onCancel }) {
  const form = useValidatedForm({ subject: editData?.subject || "", day: editData?.day || "", time: editData?.time || "" }, validateSubject, onAdd);
  return <Card as="form" noValidate onSubmit={form.submit} className="mx-auto flex max-w-md flex-col gap-4">
    <FormField label="Subject" name="subject" value={form.values.subject} error={form.errors.subject} onChange={(event) => form.change("subject", event.target.value)} maxLength={160} required disabled={form.busy} />
    <FormField as="select" label="Weekday" name="day" value={form.values.day} error={form.errors.day} onChange={(event) => form.change("day", event.target.value)} required disabled={form.busy}><option value="">Choose a weekday</option>{WEEKDAYS.map((day) => <option key={day}>{day}</option>)}</FormField>
    <FormField label="Class time" name="time" type="time" value={form.values.time} error={form.errors.time} onChange={(event) => form.change("time", event.target.value)} hint="This study slot repeats weekly." required disabled={form.busy} />
    {form.saveError && <p role="alert" className="text-red-200">{form.saveError}</p>}
    <SubmitButton busy={form.busy} busyLabel="Saving study slot…">{editData ? "Update study slot" : "Add study slot"}</SubmitButton>
    {editData && <Button variant="secondary" disabled={form.busy} onClick={onCancel}>Cancel edit</Button>}
  </Card>;
}
