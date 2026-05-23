export function sanitizeText(value: unknown, maxLength = 2000) {
  if (typeof value !== "string") return "";
  return value
    .replace(/[<>]/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, maxLength);
}

export function sanitizeStringArray(values: unknown, maxItems = 10) {
  if (!Array.isArray(values)) return [];
  return values.map((item) => sanitizeText(item, 280)).filter(Boolean).slice(0, maxItems);
}
