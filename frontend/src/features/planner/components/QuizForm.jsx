import { updateQuizReminder, addQuizReminder } from "../../../services/quiz.service.js";
import { toast } from "react-toastify";
import Button from "../../../components/ui/Button.jsx";
import Card from "../../../components/ui/Card.jsx";
import FormField from "../../../components/ui/FormField.jsx";
import SubmitButton from "../../../components/ui/SubmitButton.jsx";
import useValidatedForm from "../../../hooks/useValidatedForm.js";
import { localDateValue, validateQuizReminder } from "../lib/validation.js";
import { readRecord, requestError } from "../../../lib/api.js";

export default function QuizForm({ userId, editData, onSuccess, onCancel }) {
  const save = async (values) => {
    try {
      const response = editData ? await updateQuizReminder(editData._id, { ...values, userId }) : await addQuizReminder({ ...values, userId });
      onSuccess(await readRecord(response, ["_id", "quizName", "quizDate", "quizTime"]));
      toast.success(editData ? "Quiz reminder updated." : "Quiz reminder added.");
      return true;
    } catch (error) {
      toast.error(requestError(error, "Quiz reminder could not be saved. Try again."));
      return false;
    }
  };
  const form = useValidatedForm({ quizName: editData?.quizName || "", quizDate: editData?.quizDate?.slice(0, 10) || "", quizTime: editData?.quizTime || "" }, validateQuizReminder, save);
  return <Card as="form" noValidate onSubmit={form.submit} className="mx-auto flex max-w-md flex-col gap-4">
    <FormField label="Quiz reminder name" name="quizName" value={form.values.quizName} error={form.errors.quizName} onChange={(event) => form.change("quizName", event.target.value)} maxLength={160} required disabled={form.busy} />
    <FormField label="Quiz date" name="quizDate" type="date" min={localDateValue()} value={form.values.quizDate} error={form.errors.quizDate} onChange={(event) => form.change("quizDate", event.target.value)} required disabled={form.busy} />
    <FormField label="Quiz time" name="quizTime" type="time" value={form.values.quizTime} error={form.errors.quizTime} onChange={(event) => form.change("quizTime", event.target.value)} hint="Choose a future date and time." required disabled={form.busy} />
    {form.saveError && <p role="alert" className="text-red-200">{form.saveError}</p>}
    <SubmitButton busy={form.busy} busyLabel="Saving quiz reminder…">{editData ? "Update quiz reminder" : "Add quiz reminder"}</SubmitButton>
    {editData && <Button variant="secondary" disabled={form.busy} onClick={onCancel}>Cancel edit</Button>}
  </Card>;
}
