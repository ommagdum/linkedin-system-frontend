import { Home, Search, Users, User } from "lucide-react";
import { Link, NavLink } from "react-router-dom";
import { cn } from "cn";
import { ROUTES, profilePath } from "@/routes/routes";
import { BrandMark } from "@/components/layout/BrandMark";
import { UserAvatar } from "@/components/shared/UserAvatar";

const NAV_ITEMS = [
  { label: "Feed", to: ROUTES.feed, icon: Home },
  { label: "Search", to: ROUTES.search, icon: Search },
  { label: "Network", to: ROUTES.network, icon: Users },
  { label: "Profile", to: profilePath("me"), icon: User },
];

export function MobileTopBar({ userName = "Account" }) {
  return (
    <header className="sticky top-0 z-20 flex h-14 items-center justify-between border-b border-border-hairline bg-canvas/95 px-4 backdrop-blur-sm md:hidden">
      <Link to={ROUTES.feed} aria-label="Ember home">
        <BrandMark showWordmark />
      </Link>
      <div className="flex items-center gap-2">
        <Link
          to={ROUTES.search}
          aria-label="Search"
          className="flex size-10 items-center justify-center rounded-full text-body hover:bg-surface hover:text-ink"
        >
          <Search className="size-5" strokeWidth={1.75} aria-hidden="true" />
        </Link>
        <Link to={profilePath("me")} aria-label="Profile">
          <UserAvatar name={userName} size={32} />
        </Link>
      </div>
    </header>
  );
}

export function MobileBottomBar() {
  return (
    <nav
      aria-label="Mobile navigation"
      className="fixed inset-x-0 bottom-0 z-20 flex border-t border-border-hairline bg-canvas/95 backdrop-blur-sm md:hidden"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      {NAV_ITEMS.map(({ label, to, icon: Icon }) => (
        <NavLink
          key={label}
          to={to}
          aria-label={label}
          className={({ isActive }) =>
            cn(
              "flex min-h-[44px] flex-1 flex-col items-center justify-center gap-0.5 py-2 text-[11px] font-medium transition-colors",
              isActive ? "text-ember-text" : "text-muted-text"
            )
          }
        >
          <Icon className="size-5" strokeWidth={1.75} aria-hidden="true" />
          <span>{label}</span>
        </NavLink>
      ))}
    </nav>
  );
}
