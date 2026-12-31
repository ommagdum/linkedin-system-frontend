import { cn } from "cn";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const SIZE_CLASSES = {
  24: "size-6 text-[10px]",
  32: "size-8 text-xs",
  40: "size-10 text-sm",
  48: "size-12 text-base",
  88: "size-[88px] text-2xl",
};

function getInitials(name = "") {
  return (
    name
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase() ?? "")
      .join("") || "?"
  );
}

export function UserAvatar({ src, name = "", size = 40, className }) {
  return (
    <Avatar className={cn(SIZE_CLASSES[size] ?? SIZE_CLASSES[40], className)}>
      {src ? <AvatarImage src={src} alt={name || "User avatar"} /> : null}
      <AvatarFallback>{getInitials(name)}</AvatarFallback>
    </Avatar>
  );
}
