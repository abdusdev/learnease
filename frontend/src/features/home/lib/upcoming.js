const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const timeParts = (value) => /^([01]\d|2[0-3]):[0-5]\d$/.test(value || "") ? value.split(":").map(Number) : null;

export function nextStudySlot(entries, now = new Date()) {
  return entries.flatMap((entry) => {
    const day = days.indexOf(entry.day);
    const time = timeParts(entry.time);
    if (day < 0 || !time) return [];
    const date = new Date(now);
    date.setHours(time[0], time[1], 0, 0);
    date.setDate(date.getDate() + (day - now.getDay() + 7) % 7);
    if (date <= now) date.setDate(date.getDate() + 7);
    return [{ ...entry, date }];
  }).sort((a, b) => a.date - b.date)[0] || null;
}

export function nextDeadline(entries, now = new Date()) {
  return entries.flatMap((entry) => {
    const time = timeParts(entry.deadlineTime);
    if (!time || !/^\d{4}-\d{2}-\d{2}$/.test(entry.deadlineDate || "")) return [];
    const [year, month, day] = entry.deadlineDate.split("-").map(Number);
    const date = new Date(year, month - 1, day, time[0], time[1]);
    if (date <= now || date.getMonth() !== month - 1 || date.getDate() !== day) return [];
    return [{ ...entry, date }];
  }).sort((a, b) => a.date - b.date)[0] || null;
}
