import { certificateStatus } from "../../../lib/learningStore.js";

export const certificateEarned = (record) => typeof record?.certificateIssuedAt === "string" && Number.isFinite(Date.parse(record.certificateIssuedAt));

export function learningSummary(state, courses) {
  let inProgress = 0, lessonsCompleted = 0, unavailable = 0;
  for (const [courseId, record] of Object.entries(state)) {
    const course = courses.find((item) => item.id === courseId);
    if (!course) { unavailable++; continue; }
    const status = certificateStatus(course, record);
    lessonsCompleted += status.completed;
    if (!status.eligible) inProgress++;
  }
  return { inProgress, lessonsCompleted, unavailable, certificatesEarned: Object.values(state).filter(certificateEarned).length };
}
