import { Flame } from "lucide-react";
import { cn } from "cn";

export function BrandMark({ showWordmark = true, className }) {
  return (
    <div className={cn("flex items-center gap-2.5", className)}>
      <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-ember text-white">
        <Flame className="size-4" strokeWidth={2} aria-hidden="true" />
      </span>
      {showWordmark && (
        <span className="text-base font-semibold tracking-tight text-ink">
          Ember
        </span>
      )}
    </div>
  );
}
