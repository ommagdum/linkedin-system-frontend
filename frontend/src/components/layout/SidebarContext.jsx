import { createContext, useContext, useState } from "react";

const SidebarContext = createContext(null);

export function SidebarProvider({ children }) {
  const [sidebarContent, setSidebarContent] = useState(null);

  return (
    <SidebarContext.Provider value={{ sidebarContent, setSidebarContent }}>
      {children}
    </SidebarContext.Provider>
  );
}

export function useRightSidebar() {
  const ctx = useContext(SidebarContext);
  if (!ctx) {
    throw new Error("useRightSidebar must be used inside SidebarProvider");
  }
  return ctx;
}
