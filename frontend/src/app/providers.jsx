import { useEffect, useState } from "react";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { queryClient } from "@/lib/queryClient";
import { ThemeProvider } from "./themeProvider";
import { AuthProvider } from "@/features/auth/authContext";

function useIsMobile() {
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== "undefined" ? window.innerWidth < 768 : false
  );

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const onChange = (e) => setIsMobile(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return isMobile;
}

export function AppProviders({ children }) {
  const isMobile = useIsMobile();

  return (
    <ThemeProvider>
      <QueryClientProvider client={queryClient}>

        <AuthProvider>
          <TooltipProvider>
            {children}
            <Toaster
              position={isMobile ? "top-center" : "bottom-right"}
              toastOptions={{
                className: "text-sm font-sans",
              }}
            />
          </TooltipProvider>
        </AuthProvider>

      </QueryClientProvider>
    </ThemeProvider>

  );
}