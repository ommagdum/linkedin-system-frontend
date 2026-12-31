import { cn } from "cn";

export function EmptyState({
  icon: Icon,
  illustration,
  title,
  description,
  action,
  className,
}) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center gap-3 px-6 py-16 text-center",
        className
      )}
    >
      {illustration ? (
        <div className="mb-1">{illustration}</div>
      ) : Icon ? (
        <div className="mb-1 flex size-12 items-center justify-center rounded-full border border-border-hairline bg-surface text-muted-text">
          <Icon className="size-5" aria-hidden="true" />
        </div>
      ) : null}
      <h2 className="font-serif italic text-[32px] leading-tight text-ink">
        {title}
      </h2>
      {description && (
        <p className="max-w-sm text-sm text-muted-text">{description}</p>
      )}
      {action && <div className="mt-2">{action}</div>}
    </div>
  );
}
