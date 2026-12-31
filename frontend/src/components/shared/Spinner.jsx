import { Loader2 } from "lucide-react";
import { cn } from "cn";

export function Spinner({ className, label = "Loading" }) {
  return (
    <Loader2
      role="status"
      aria-label={label}
      className={cn("size-4 animate-spin text-muted-text", className)}
    />
  );
}
