import { Outlet } from "react-router-dom";
import { useState } from "react";
import { Navbar } from "./navbar";
import { Sidebar } from "./sidebar";

export function PageShell() {
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(true);

  return (
    <div className="min-h-screen bg-aurora text-white">
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.06),transparent_30%)]" />
      <Navbar
        mobileNavOpen={mobileNavOpen}
        sidebarCollapsed={sidebarCollapsed}
        onToggleMobileNav={() => setMobileNavOpen((current) => !current)}
        onToggleSidebar={() => setSidebarCollapsed((current) => !current)}
      />
      <div className="relative flex pt-16">
        <Sidebar
          collapsed={sidebarCollapsed}
          mobileOpen={mobileNavOpen}
          onCloseMobile={() => setMobileNavOpen(false)}
        />
        <main
          className={`min-w-0 flex-1 overflow-y-auto ${
            sidebarCollapsed ? "lg:ml-24" : "lg:ml-72"
          }`}
        >
          <Outlet />
        </main>
      </div>
    </div>
  );
}
