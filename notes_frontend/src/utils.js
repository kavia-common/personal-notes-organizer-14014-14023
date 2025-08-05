/**
 * Generate a unique identifier (simple random)
 */
export function generateId() {
  return (
    "note-" +
    Math.random().toString(36).slice(2, 10) +
    "-" +
    Date.now().toString(36)
  );
}
