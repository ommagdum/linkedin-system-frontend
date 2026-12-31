import { cn } from "cn";

export function MetaLine({ items = [], className }) {
  const visible = items.filter(Boolean);
  if (!visible.length) return null;

  return (
    <p
      className={cn(
        "font-mono text-xs font-medium uppercase tracking-wide text-muted-text",
        className
      )}
    >
      {visible.join(" • ")}
    </p>
  );
}
