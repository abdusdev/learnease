export const MAX_FILE_BYTES = 10 * 1024 * 1024;
const types = {
  pdf: ["application/pdf"], txt: ["text/plain"], csv: ["text/csv", "application/vnd.ms-excel"],
  png: ["image/png"], jpg: ["image/jpeg"], jpeg: ["image/jpeg"], gif: ["image/gif"], webp: ["image/webp"],
  doc: ["application/msword"], docx: ["application/vnd.openxmlformats-officedocument.wordprocessingml.document"],
  ppt: ["application/vnd.ms-powerpoint"], pptx: ["application/vnd.openxmlformats-officedocument.presentationml.presentation"],
  xls: ["application/vnd.ms-excel"], xlsx: ["application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"],
};
export const FILE_ACCEPT = Object.keys(types).map((extension) => `.${extension}`).join(",");
export const FILE_HINT = "PDF, TXT, CSV, Word, PowerPoint, Excel, JPG, PNG, GIF or WebP. Maximum 10 MB.";
export function validateFile(file) {
  if (!file) return "Choose a study file to upload.";
  if (!Number.isFinite(file.size) || file.size <= 0) return "Choose a file that is not empty.";
  if (file.size > MAX_FILE_BYTES) return "Choose a file no larger than 10 MB.";
  const extension = file.name?.split(".").at(-1)?.toLowerCase();
  if (!Object.hasOwn(types, extension) || (file.type && file.type !== "application/octet-stream" && !types[extension].includes(file.type))) return "Choose one of the supported study file types listed below.";
  return "";
}
