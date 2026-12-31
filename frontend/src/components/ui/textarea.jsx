import * as React from "react";
import { cn } from "cn";

function Textarea({ className, ...props }) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        "flex field-sizing-content min-h-24 w-full rounded-xl border border-border-hairline bg-canvas px-3 py-2.5 text-sm text-ink transition-colors outline-none placeholder:text-muted-text hover:border-border-strong focus-visible:border-ember focus-visible:ring-2 focus-visible:ring-ember/25 disabled:cursor-not-allowed disabled:bg-surface disabled:opacity-50 aria-invalid:border-error aria-invalid:ring-2 aria-invalid:ring-error/20",
        className
      )}
      {...props}
    />
  );
}

export { Textarea };