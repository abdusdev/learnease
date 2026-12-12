import { localDateValue, validateAssignment } from "./validation.js";

export function assignmentFormValues(record, courses) {
  const name = record?.assignmentName || "";
  // A longest-title match also supports course titles that themselves contain ': '.
  const course = [...courses].sort((a, b) => b.title.length - a.title.length).find((item) => name.startsWith(`${item.title}: `));
  return { courseId: course?.id || "", assignmentName: course ? name.slice(course.title.length + 2) : name, deadlineDate: record?.deadlineDate?.slice(0, 10) || "", deadlineTime: record?.deadlineTime || "" };
}

export function assignmentNameLimit(courseId, courses) {
  const title = courses.find((course) => course.id === courseId)?.title;
  return title ? Math.max(0, 160 - title.length - 2) : 160;
}

export function assignmentPayload(values, courses) {
  const title = courses.find((course) => course.id === values.courseId)?.title;
  const name = values.assignmentName.trim();
  return { assignmentName: title ? `${title}: ${name}` : name, deadlineDate: values.deadlineDate, deadlineTime: values.deadlineTime };
}

export function validateAssignmentForm(values, courses, now = new Date()) {
  // Validate the bare name too: a course prefix must never make a blank assignment valid.
  const errors = validateAssignment(values, now);
  if (values.courseId && !courses.some((course) => course.id === values.courseId)) errors.courseId = "Choose an available enrolled course or No course.";
  const limit = assignmentNameLimit(values.courseId, courses);
  if (limit === 0) errors.courseId = "This course title leaves no room for an assignment name. Choose No course or another course.";
  else if (values.assignmentName.trim().length > limit) errors.assignmentName = `Use ${limit} characters or fewer with this course.`;
  return errors;
}

export function assignmentDeadline(record) {
  const stored = record.deadlineDate;
  if (typeof stored !== "string" || !/^\d{4}-\d{2}-\d{2}(?:T.+)?$/.test(stored) || (stored.length > 10 && !Number.isFinite(Date.parse(stored)))) return null;
  const datePart = stored.slice(0, 10);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(datePart) || !/^([01]\d|2[0-3]):[0-5]\d$/.test(record.deadlineTime || "")) return null;
  const date = new Date(`${datePart}T${record.deadlineTime}:00`);
  return Number.isFinite(date.getTime()) && localDateValue(date) === datePart ? date : null;
}

export function assignmentStatus(record, now = new Date()) {
  const deadline = assignmentDeadline(record);
  if (!deadline) return "unavailable";
  if (deadline <= now) return "overdue";
  if (localDateValue(deadline) === localDateValue(now)) return "today";
  return "upcoming";
}

export function sortAssignments(records) {
  return [...records].sort((a, b) => (assignmentDeadline(a)?.getTime() ?? Infinity) - (assignmentDeadline(b)?.getTime() ?? Infinity));
}
