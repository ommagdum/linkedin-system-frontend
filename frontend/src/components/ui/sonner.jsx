import { Toaster as Sonner } from "sonner";
import {
  CircleCheckIcon,
  InfoIcon,
  TriangleAlertIcon,
  OctagonXIcon,
  Loader2Icon,
} from "lucide-react";
import { useTheme } from "@/app/themeProvider";

export function Toaster(props) {
  const { resolvedTheme } = useTheme();

  return (
    <Sonner
      theme={resolvedTheme}
      className="toaster group"
      icons={{
        success: <CircleCheckIcon className="size-4 text-success" />,
        info: <InfoIcon className="size-4 text-body" />,
        warning: <TriangleAlertIcon className="size-4 text-warning" />,
        error: <OctagonXIcon className="size-4 text-error" />,
        loading: <Loader2Icon className="size-4 animate-spin text-muted-text" />,
      }}
      style={{
        "--normal-bg": "var(--gray-00)",
        "--normal-text": "var(--gray-1k)",
        "--normal-border": "var(--gray-200)",
        "--border-radius": "12px",
      }}
      toastOptions={{
        className: "text-sm font-sans",
      }}
      {...props}
    />
  );
}