import { OTHER_SUBJECT } from "./courseChoices.js";
import { validateSubject, WEEKDAYS } from "./validation.js";

export function studySlotValues(record, courses) {
  const course = courses.find((item) => item.title === record?.subject);
  return { courseId: course?.id || (record ? OTHER_SUBJECT : ""), otherSubject: course ? "" : record?.subject || "", day: record?.day || "", time: record?.time || "" };
}

export function studySlotPayload(values, courses) {
  const subject = values.courseId === OTHER_SUBJECT ? values.otherSubject : courses.find((course) => course.id === values.courseId)?.title || "";
  return { subject: subject.trim(), day: values.day, time: values.time };
}

export function validateStudySlot(values, courses) {
  const errors = validateSubject(studySlotPayload(values, courses));
  if (errors.subject) {
    if (values.courseId === OTHER_SUBJECT) errors.otherSubject = errors.subject;
    else errors.courseId = "Choose an available enrolled course or Other.";
    delete errors.subject;
  }
  return errors;
}

const dayOrder = (day) => WEEKDAYS.includes(day) ? WEEKDAYS.indexOf(day) : WEEKDAYS.length;
const timeOrder = (time) => /^([01]\d|2[0-3]):[0-5]\d$/.test(time || "") ? Number(time.slice(0, 2)) * 60 + Number(time.slice(3)) : Infinity;
export function sortStudySlots(entries) {
  return [...entries].sort((a, b) => dayOrder(a.day) - dayOrder(b.day) || timeOrder(a.time) - timeOrder(b.time));
}
