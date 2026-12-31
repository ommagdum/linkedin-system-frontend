import { X } from "lucide-react";
import { cn } from "cn";

export function SkillChip({
  label,
  icon: Icon,
  selected = false,
  onRemove,
  onClick,
  className,
}) {
  const interactive = Boolean(onClick);
  const Comp = interactive ? "button" : "span";

  return (
    <Comp
      type={interactive ? "button" : undefined}
      onClick={onClick}
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium transition-colors",
        selected
          ? "bg-ember-tint border-ember-tint-border text-ember-tint-text"
          : "bg-surface border-border-hairline text-body hover:border-border-strong hover:text-ink",
        interactive && "cursor-pointer",
        className
      )}
    >
      {Icon && <Icon className="size-3.5 shrink-0" aria-hidden="true" />}
      <span>{label}</span>
      {onRemove && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onRemove();
          }}
          aria-label={`Remove ${label}`}
          className="ml-0.5 rounded-full p-0.5 text-muted-text hover:bg-surface-pressed hover:text-ink"
        >
          <X className="size-3" aria-hidden="true" />
        </button>
      )}
    </Comp>
  );
}
