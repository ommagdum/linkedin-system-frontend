import {
  Home,
  Search,
  Users,
  User,
  Sun,
  Moon,
  Monitor,
  LogOut,
  ChevronDown,
} from "lucide-react";
import { NavLink, useNavigate } from "react-router-dom";
import { useQueryClient } from "@tanstack/react-query";
import { cn } from "cn";
import { clearSession } from "@/lib/session";
import { useTheme } from "@/app/themeProvider";
import { ROUTES, profilePath } from "@/routes/routes";
import { BrandMark } from "@/components/layout/BrandMark";
import { UserAvatar } from "@/components/shared/UserAvatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const NAV_ITEMS = [
  { label: "Feed", to: ROUTES.feed, icon: Home },
  { label: "Search", to: ROUTES.search, icon: Search },
  { label: "Network", to: ROUTES.network, icon: Users },
  { label: "Profile", to: profilePath("me"), icon: User },
];

const THEME_OPTIONS = [
  { value: "light", label: "Light", icon: Sun },
  { value: "dark", label: "Dark", icon: Moon },
  { value: "system", label: "System", icon: Monitor },
];

export function LeftRail({ userName = "Account" }) {
  const { theme, setTheme } = useTheme();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  function handleLogout() {
    clearSession();
    queryClient.clear();
    navigate(ROUTES.login, { replace: true });
  }

  return (
    <aside className="sticky top-0 hidden h-screen w-[68px] shrink-0 flex-col justify-between px-2 py-6 md:flex lg:w-[212px] lg:px-4">
      <div className="flex flex-col gap-6">
        <div className="flex justify-center lg:justify-start lg:px-2">
          <BrandMark showWordmark={false} className="lg:hidden" />
          <BrandMark showWordmark className="hidden lg:flex" />
        </div>

        <nav aria-label="Primary" className="flex flex-col gap-1">
          {NAV_ITEMS.map(({ label, to, icon: Icon }) => (
            <NavLink
              key={label}
              to={to}
              aria-label={label}
              className={({ isActive }) =>
                cn(
                  "flex items-center justify-center gap-3 rounded-full px-3 py-2.5 text-sm transition-colors lg:justify-start",
                  isActive
                    ? "bg-ember-tint font-medium text-ember-tint-text"
                    : "font-normal text-body hover:bg-surface hover:text-ink"
                )
              }
            >
              <Icon className="size-5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
              <span className="hidden lg:inline">{label}</span>
            </NavLink>
          ))}
        </nav>
      </div>

      <div className="flex flex-col gap-3">
        {/* Three-state theme switch */}
        <div
          role="group"
          aria-label="Theme"
          className="hidden items-center justify-between rounded-full border border-border-hairline bg-surface p-1 lg:flex"
        >
          {THEME_OPTIONS.map(({ value, label, icon: Icon }) => (
            <button
              key={value}
              type="button"
              onClick={() => setTheme(value)}
              aria-label={`${label} theme`}
              aria-pressed={theme === value}
              className={cn(
                "flex flex-1 items-center justify-center rounded-full py-1.5 transition-colors",
                theme === value
                  ? "bg-canvas text-ink shadow-xs"
                  : "text-muted-text hover:text-ink"
              )}
            >
              <Icon className="size-3.5" aria-hidden="true" />
            </button>
          ))}
        </div>

        {/* Account menu */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button
              type="button"
              aria-label="Account menu"
              className="flex w-full items-center justify-center gap-2.5 rounded-full p-1.5 text-left transition-colors hover:bg-surface lg:justify-between lg:px-2"
            >
              <span className="flex items-center gap-2.5 min-w-0">
                <UserAvatar name={userName} size={32} />
                <span className="hidden truncate text-sm font-medium text-ink lg:inline">
                  {userName}
                </span>
              </span>
              <ChevronDown
                className="hidden size-4 shrink-0 text-muted-text lg:block"
                aria-hidden="true"
              />
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start" className="w-48">
            <DropdownMenuItem onSelect={() => navigate(profilePath("me"))}>
              <User className="size-4" aria-hidden="true" />
              View profile
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              onSelect={handleLogout}
              className="text-error focus:text-error focus:bg-error-tint"
            >
              <LogOut className="size-4" aria-hidden="true" />
              Log out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        <p className="hidden px-2 font-mono text-[11px] uppercase tracking-wide text-muted-text lg:block">
          Ember • v0.1
        </p>
      </div>
    </aside>
  );
}
