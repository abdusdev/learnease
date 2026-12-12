import DOMPurify from "dompurify";

export const sanitizeDescription = (html) => DOMPurify.sanitize(String(html || ""), {
  ALLOWED_TAGS: ["p", "br", "strong", "em", "ul", "ol", "li", "h2", "h3"],
  ALLOWED_ATTR: [],
});
