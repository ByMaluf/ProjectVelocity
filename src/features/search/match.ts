/** Case- and accent-insensitive match: every typed word must appear somewhere. */
const normalize = (text: string) =>
  text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();

export function matches(query: string, ...fields: string[]): boolean {
  const haystack = normalize(fields.join(" "));
  return normalize(query)
    .split(/\s+/)
    .filter(Boolean)
    .every((word) => haystack.includes(word));
}
