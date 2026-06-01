"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { portalConfig } from "@/config/site";
import type { PortalRole } from "@/config/site";
import NotificationBell from "@/components/ui/NotificationBell";
import ThemeToggle from "@/components/ui/ThemeToggle";
import Avatar from "@/components/ui/Avatar";
import { getMockUserByRole } from "@/lib/mock/data";

interface PortalTopbarProps {
  role: PortalRole;
}

function buildBreadcrumb(pathname: string, role: PortalRole) {
  const parts = pathname.replace(`/portal/${role}`, "").split("/").filter(Boolean);
  return [
    { label: "Portal", href: `/portal/${role}` },
    ...parts.map(p => ({
      label: p.charAt(0).toUpperCase() + p.slice(1),
      href: `/portal/${role}/${p}`,
    })),
  ];
}

export default function PortalTopbar({ role }: PortalTopbarProps) {
  const pathname = usePathname();
  const crumbs   = buildBreadcrumb(pathname, role);
  const cfg      = portalConfig[role];
  const user     = getMockUserByRole(role);

  return (
    <header className="h-16 border-b border-[var(--color-border)] bg-[var(--color-surface)] px-6 flex items-center justify-between gap-4 sticky top-0 z-10">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-1.5 text-sm min-w-0">
        {crumbs.map((c, i) => (
          <span key={c.href} className="flex items-center gap-1.5 min-w-0">
            {i > 0 && <span className="text-[var(--color-text-subtle)]">/</span>}
            {i === crumbs.length - 1 ? (
              <span className="font-semibold text-[var(--color-text)] truncate">{c.label}</span>
            ) : (
              <Link href={c.href} className="text-[var(--color-text-muted)] hover:text-[var(--color-text)] transition-colors truncate">
                {c.label}
              </Link>
            )}
          </span>
        ))}
      </nav>

      {/* Right actions */}
      <div className="flex items-center gap-2 shrink-0">
        {/* Role tag */}
        <span
          className="hidden sm:flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold text-white"
          style={{ background: cfg.bgFrom + "33", border: `1px solid ${cfg.bgFrom}55`, color: cfg.bgFrom }}
        >
          {cfg.emoji} {cfg.label}
        </span>

        <ThemeToggle />
        <NotificationBell />

        {/* User avatar */}
        <div className="flex items-center gap-2 pl-2 border-l border-[var(--color-border)]">
          <Avatar name={user.name} role={role} size="sm" />
          <div className="hidden md:block">
            <p className="text-xs font-semibold text-[var(--color-text)] leading-tight">{user.name.split(" ")[0]}</p>
            <p className="text-[10px] text-[var(--color-text-muted)] capitalize">{role}</p>
          </div>
        </div>
      </div>
    </header>
  );
}
