import { Github, Linkedin, Menu, PanelLeftClose, PanelLeftOpen } from "lucide-react";

interface NavbarProps {
  mobileNavOpen: boolean;
  sidebarCollapsed: boolean;
  onToggleMobileNav: () => void;
  onToggleSidebar: () => void;
}

export function Navbar({
  mobileNavOpen,
  sidebarCollapsed,
  onToggleMobileNav,
  onToggleSidebar
}: NavbarProps) {
  const socialLinks = [
    {
      href: "https://www.linkedin.com/in/robert-s-8498b21a7/",
      label: "LinkedIn",
      icon: Linkedin
    },
    {
      href: "https://dribbble.com/robert_sam",
      label: "Dribbble",
      icon: DribbbleIcon
    },
    {
      href: "http://github.com/bobTheBuilderCodes",
      label: "GitHub",
      icon: Github
    }
  ];

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/5 bg-slate-950/80 backdrop-blur-2xl">
      <div className="flex h-16 items-center justify-between px-5 md:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <button
            type="button"
            className="rounded-full border border-white/10 p-2 text-white lg:hidden"
            onClick={onToggleMobileNav}
            aria-label={mobileNavOpen ? "Close navigation" : "Open navigation"}
          >
            <Menu className="size-4" />
          </button>
          <button
            type="button"
            className="hidden rounded-full border border-white/10 p-2 text-white lg:inline-flex"
            onClick={onToggleSidebar}
            aria-label={sidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
          >
            {sidebarCollapsed ? (
              <PanelLeftOpen className="size-4" />
            ) : (
              <PanelLeftClose className="size-4" />
            )}
          </button>
          <div>
            <p className="font-display text-xl font-semibold tracking-tight text-white">
              Robert Sam
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden items-center gap-2 md:flex">
            {socialLinks.map(({ href, label, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-slate-300 transition hover:bg-white/10 hover:text-white"
              >
                <Icon className="size-4" />
              </a>
            ))}
          </div>
          <a
            href="/Robert-Sam-CV.txt"
            download="Robert-Sam-CV.txt"
            className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-white backdrop-blur-xl transition duration-300 hover:bg-white/10"
          >
            Download CV
          </a>
        </div>
      </div>
    </header>
  );
}

function DribbbleIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9" />
      <path d="M7 5.8c3.2 3.7 5.4 8 6.7 13" />
      <path d="M4.4 9.5c4.2-.3 8.1-.2 13.9 1.5" />
      <path d="M10.7 20.5c1.2-3.1 4.1-5.8 8.8-6" />
    </svg>
  );
}
