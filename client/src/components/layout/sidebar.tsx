import { BriefcaseBusiness, GitBranch, Home, Mail, X } from "lucide-react";
import { NavLink } from "react-router-dom";
import { cn } from "../../lib/utils";

const links = [
  { to: "/", label: "About Me", icon: Home },
  { to: "/projects", label: "All projects", icon: BriefcaseBusiness },
  { to: "/about", label: "My Career Journey", icon: GitBranch },
  { to: "/contact", label: "Contact", icon: Mail }
];

interface SidebarProps {
  collapsed: boolean;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

export function Sidebar({ collapsed, mobileOpen, onCloseMobile }: SidebarProps) {
  return (
    <>
      <aside
        className={cn(
          "hidden fixed left-0 top-16 bottom-0 z-40 border-r border-white/5 bg-slate-950/60 transition-all duration-300 lg:flex lg:flex-col",
          collapsed ? "lg:w-24" : "lg:w-72"
        )}
      >
        <SidebarInner collapsed={collapsed} onNavigate={onCloseMobile} />
      </aside>

      {mobileOpen ? (
        <div className="fixed inset-0 z-40 bg-slate-950/70 backdrop-blur-sm lg:hidden">
          <aside className="mt-16 h-[calc(100%-4rem)] w-72 border-r border-white/10 bg-slate-950/95 p-5">
            <div className="mb-8 flex items-center justify-between">
              <p className="font-display text-lg font-semibold text-white">Navigation</p>
              <button
                type="button"
                onClick={onCloseMobile}
                aria-label="Close navigation"
                className="rounded-full border border-white/10 p-2 text-white"
              >
                <X className="size-4" />
              </button>
            </div>
            <SidebarInner collapsed={false} onNavigate={onCloseMobile} />
          </aside>
        </div>
      ) : null}
    </>
  );
}

function SidebarInner({
  collapsed,
  onNavigate
}: {
  collapsed: boolean;
  onNavigate: () => void;
}) {
  return (
    <div className="flex h-full flex-col p-4">
      <nav className="space-y-2">
        {links.map((link) => {
          const Icon = link.icon;

          return (
            <NavLink
              key={link.to}
              to={link.to}
              onClick={onNavigate}
              className={({ isActive }) =>
                cn(
                  "group relative flex items-center gap-3 rounded-2xl border border-transparent px-4 py-3 text-sm text-slate-400 transition hover:border-white/10 hover:bg-white/[0.04] hover:text-white",
                  isActive && "border-white/10 bg-white/[0.07] text-white",
                  collapsed && "justify-center px-3"
                )
              }
            >
              <Icon className="size-4 shrink-0" />
              {!collapsed ? <span>{link.label}</span> : null}
              {collapsed ? (
                <span className="pointer-events-none absolute left-[calc(100%+0.75rem)] top-1/2 hidden -translate-y-1/2 whitespace-nowrap rounded-full border border-white/10 bg-slate-950 px-3 py-1 text-xs text-white shadow-lg group-hover:block">
                  {link.label}
                </span>
              ) : null}
            </NavLink>
          );
        })}
      </nav>
    </div>
  );
}
