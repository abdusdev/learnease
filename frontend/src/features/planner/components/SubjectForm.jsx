import Button from "../../../components/ui/Button.jsx";
import { Stack, Text } from "@mantine/core";
import FormField from "../../../components/ui/FormField.jsx";
import SubmitButton from "../../../components/ui/SubmitButton.jsx";
import useValidatedForm from "../../../hooks/useValidatedForm.js";
import { WEEKDAYS } from "../lib/validation.js";
import { OTHER_SUBJECT } from "../lib/courseChoices.js";
import { studySlotPayload, studySlotValues, validateStudySlot } from "../lib/studySlots.js";
import usePlannerCourses from "../hooks/usePlannerCourses.js";
import EnrolledCourseField from "./EnrolledCourseField.jsx";

export default function SubjectForm({ onAdd, editData, onCancel }) {
  const learning = usePlannerCourses();
  const form = useValidatedForm(studySlotValues(editData, learning.enrolled), (values) => validateStudySlot(values, learning.enrolled), (values) => onAdd(studySlotPayload(values, learning.enrolled)));
  return <Stack component="form" noValidate onSubmit={form.submit} gap="md">
    <EnrolledCourseField learning={learning} includeOther label="Subject" name="courseId" value={form.values.courseId} error={form.errors.courseId} onChange={(event) => form.change("courseId", event.target.value)} required disabled={form.busy} />
    {form.values.courseId === OTHER_SUBJECT && <FormField label="Other subject" name="otherSubject" value={form.values.otherSubject} error={form.errors.otherSubject} onChange={(event) => form.change("otherSubject", event.target.value)} maxLength={160} required disabled={form.busy} />}
    <FormField as="select" label="Weekday" name="day" value={form.values.day} error={form.errors.day} onChange={(event) => form.change("day", event.target.value)} required disabled={form.busy}><option value="">Choose a weekday</option>{WEEKDAYS.map((day) => <option key={day}>{day}</option>)}</FormField>
    <FormField label="Class time" name="time" type="time" value={form.values.time} error={form.errors.time} onChange={(event) => form.change("time", event.target.value)} hint="This study slot repeats weekly." required disabled={form.busy} />
    {form.saveError && <Text role="alert" c="red.8">{form.saveError}</Text>}
    <SubmitButton busy={form.busy} busyLabel="Saving study slot…">{editData ? "Save changes" : "Save study slot"}</SubmitButton>
    {editData && <Button variant="secondary" disabled={form.busy} onClick={onCancel}>Cancel edit</Button>}
  </Stack>;
}
