export function certificateStudentName(user) {
  const normalize = (value) => typeof value === "string" ? value.trim().replace(/\s+/g, " ") : "";
  return normalize(user?.fullName) || normalize([user?.firstName, user?.lastName].filter((value) => typeof value === "string").join(" ")) || normalize(user?.username);
}

export function formatCertificateDate(issuedAt) {
  const parsed = new Date(issuedAt);
  if (!Number.isFinite(parsed.getTime())) throw new Error("Certificate date unavailable");
  // Retain the calendar date captured at first view, even after a time-zone change.
  const date = /^\d{4}-\d{2}-\d{2}T/.test(issuedAt) ? issuedAt.slice(0, 10) : parsed.toISOString().slice(0, 10);
  return new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(`${date}T12:00:00Z`));
}

export async function certificateId(userId, courseId, issuedAt) {
  if (!userId || !courseId || !Number.isFinite(Date.parse(issuedAt))) throw new Error("Certificate details unavailable");
  const digest = await globalThis.crypto.subtle.digest("SHA-256", new TextEncoder().encode(JSON.stringify([userId, courseId, issuedAt])));
  const hex = [...new Uint8Array(digest)].map((value) => value.toString(16).padStart(2, "0")).join("");
  return `LE-${hex.slice(0, 24).toUpperCase()}`;
}
