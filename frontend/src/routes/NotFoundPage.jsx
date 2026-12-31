import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ROUTES } from "@/routes/routes";

export default function NotFoundPage({
  title = "Page not found.",
  description = "The page you are looking for doesn't exist or may have been removed.",
}) {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 px-6 py-16 text-center">
      <h1 className="font-serif italic text-[40px] leading-tight text-ink">
        {title}
      </h1>
      <p className="max-w-sm text-sm text-muted-text">{description}</p>
      <Button asChild>
        <Link to={ROUTES.feed}>Back to feed</Link>
      </Button>
    </div>
  );
}
