export const ACCEPTED_TYPES = [
  "image/jpeg",
  "image/png",
  "image/gif",
  "image/webp",
  "application/pdf",
  "text/plain",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
];

export const MAX_MB = 5;
export const MAX_BYTES = MAX_MB * 1024 * 1024;

// Returns error string, or null if file is valid
export function validateFile(file) {
  if (!ACCEPTED_TYPES.includes(file.type)) return "File type not supported.";
  if (file.size > MAX_BYTES) return `File exceeds ${MAX_MB} MB limit.`;
  return null;
}

export function formatSize(bytes) {
  if (bytes < 1024)        return bytes + " B";
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB";
  return (bytes / (1024 * 1024)).toFixed(1) + " MB";
}

export function getFileIcon(type) {
  if (type.startsWith("image/")) return "🖼️";
  if (type === "application/pdf") return "📄";
  if (type === "text/plain")      return "📝";
  return "📎";
}