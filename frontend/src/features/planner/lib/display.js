export function formatTime12h(value) {
  if (typeof value !== "string" || !/^([01]\d|2[0-3]):[0-5]\d$/.test(value)) return "Time unavailable";
  const [hour, minute] = value.split(":").map(Number);
  return `${hour % 12 || 12}:${String(minute).padStart(2, "0")} ${hour >= 12 ? "PM" : "AM"}`;
}
export function formatDateReadable(value) {
  const part = typeof value === "string" ? value.slice(0, 10) : "";
  const date = new Date(`${part}T12:00:00Z`);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(part) || !Number.isFinite(date.getTime()) || date.toISOString().slice(0, 10) !== part) return "Date unavailable";
  return new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" }).format(date);
}
