export const WEEKDAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

const nameError = (value, label, max = 160) => !value?.trim() ? `Enter ${label}.` : value.trim().length > max ? `Use ${max} characters or fewer.` : "";
const validTime = (value) => typeof value === "string" && /^([01]\d|2[0-3]):[0-5]\d$/.test(value);
export function localDateValue(now = new Date()) {
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
}
function dateErrors(date, time, dateKey, timeKey, now) {
  const errors = {};
  const parsed = typeof date === "string" && /^\d{4}-\d{2}-\d{2}$/.test(date) ? new Date(`${date}T12:00:00`) : null;
  if (!parsed || !Number.isFinite(parsed.getTime()) || localDateValue(parsed) !== date) errors[dateKey] = "Choose a valid date.";
  if (!validTime(time)) errors[timeKey] = "Choose a valid time.";
  if (!errors[dateKey] && !errors[timeKey] && new Date(`${date}T${time}:00`) <= now) errors[timeKey] = "Choose a future date and time.";
  return errors;
}
export function validateSubject(values) {
  const errors = {};
  if (nameError(values.subject, "a subject")) errors.subject = nameError(values.subject, "a subject");
  if (!WEEKDAYS.includes(values.day)) errors.day = "Choose a weekday.";
  if (!validTime(values.time)) errors.time = "Choose a valid time.";
  return errors;
}
export function validateAssignment(values, now = new Date()) {
  const errors = dateErrors(values.deadlineDate, values.deadlineTime, "deadlineDate", "deadlineTime", now);
  if (nameError(values.assignmentName, "an assignment name")) errors.assignmentName = nameError(values.assignmentName, "an assignment name");
  return errors;
}
export function validateQuizReminder(values, now = new Date()) {
  const errors = dateErrors(values.quizDate, values.quizTime, "quizDate", "quizTime", now);
  if (nameError(values.quizName, "a quiz reminder name")) errors.quizName = nameError(values.quizName, "a quiz reminder name");
  return errors;
}
export function validateRecommendation(values) {
  const errors = {};
  if (nameError(values.subject, "a subject")) errors.subject = nameError(values.subject, "a subject");
  if (nameError(values.comment, "a study tip", 2000)) errors.comment = nameError(values.comment, "a study tip", 2000);
  return errors;
}
