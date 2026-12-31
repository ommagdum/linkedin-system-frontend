import { cn } from "cn";

export function PageHeader({ title, action, className }) {
  return (
    <header
      className={cn(
        "sticky top-0 z-10 flex h-14 items-center justify-between border-b border-border-hairline bg-canvas/90 px-6 backdrop-blur-sm",
        className
      )}
    >
      <h1 className="text-xl font-semibold text-ink">{title}</h1>
      {action ? <div className="flex items-center gap-2">{action}</div> : null}
    </header>
  );
}
