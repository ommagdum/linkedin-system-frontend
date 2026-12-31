import { AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "cn";

export function ErrorState({
  message = "Something went wrong while loading this section.",
  onRetry,
  className,
}) {
  return (
    <div
      role="alert"
      className={cn(
        "flex flex-col items-center justify-center gap-3 px-6 py-12 text-center",
        className
      )}
    >
      <AlertCircle className="size-5 text-error" aria-hidden="true" />
      <p className="max-w-sm text-sm text-body">{message}</p>
      {onRetry && (
        <Button variant="outline" size="sm" onClick={onRetry}>
          Try again
        </Button>
      )}
    </div>
  );
}
