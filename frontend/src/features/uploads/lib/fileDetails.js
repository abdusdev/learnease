const labels = { pdf: "PDF", txt: "Text document", csv: "CSV spreadsheet", doc: "Word document", docx: "Word document", ppt: "PowerPoint presentation", pptx: "PowerPoint presentation", xls: "Excel spreadsheet", xlsx: "Excel spreadsheet", jpg: "JPEG image", jpeg: "JPEG image", png: "PNG image", gif: "GIF image", webp: "WebP image" };
export function fileTypeLabel(file) {
  return labels[file.name?.split(".").at(-1)?.toLowerCase()] || file.type || "Unknown file type";
}
export function fileSizeLabel(bytes) {
  return bytes >= 1024 * 1024 ? `${(bytes / 1024 / 1024).toFixed(1)} MB` : bytes >= 1024 ? `${(bytes / 1024).toFixed(1)} KB` : `${bytes} bytes`;
}
