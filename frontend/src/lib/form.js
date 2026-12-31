export function applyServerFieldErrors(error, setError) {
  const fieldErrors = error?.fieldErrors;
  if (!fieldErrors || typeof fieldErrors !== "object") return false;

  let applied = false;
  for (const [field, message] of Object.entries(fieldErrors)) {
    if (typeof message === "string" && message.trim()) {
      setError(field, { type: "server", message: message.trim() });
      applied = true;
    }
  }
  return applied;
}