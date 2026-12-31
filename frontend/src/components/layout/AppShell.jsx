import { Outlet } from "react-router-dom";
import { LeftRail } from "@/components/layout/LeftRail";
import { MobileBottomBar, MobileTopBar } from "@/components/layout/MobileNav";
import { SidebarProvider, useRightSidebar } from "@/components/layout/SidebarContext";

function ShellInner() {
  const { sidebarContent } = useRightSidebar();

  return (
    <div className="min-h-screen bg-canvas text-ink overflow-x-hidden">
      <MobileTopBar />

      <div className="mx-auto flex w-full max-w-[1200px] justify-center">
        <LeftRail />

        <main className="min-h-screen w-full max-w-[640px] flex-1 pb-20 md:border-x md:border-border-hairline md:pb-0">
          <Outlet />
        </main>

        <aside className="sticky top-0 hidden h-screen w-[348px] shrink-0 overflow-y-auto px-6 py-6 lg:block">
          {sidebarContent}
        </aside>
      </div>

      <MobileBottomBar />
    </div>
  );
}

export function AppShell() {
  return (
    <SidebarProvider>
      <ShellInner />
    </SidebarProvider>
  );
}
