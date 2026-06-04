import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { portalConfig, siteConfig } from "@/config/site";
import type { PortalRole } from "@/config/site";
import NotificationBell from "@/components/ui/NotificationBell";
import ThemeToggle from "@/components/ui/ThemeToggle";
import Avatar from "@/components/ui/Avatar";
import { getMockUserByRole, mockUsers } from "@/lib/mock/data";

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
  
  const [activeUser, setActiveUser] = useState(() => getMockUserByRole(role));

  useEffect(() => {
    const match = document.cookie.match(/(?:^|; )cac_session_user_id=([^;]*)/);
    const id = match ? match[1] : "";
    const found = mockUsers.find(u => u.id === id);
    if (found) {
      setActiveUser(found);
    } else {
      // Fallback
      setActiveUser(getMockUserByRole(role));
    }
  }, [role]);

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
      <div className="flex items-center gap-3 shrink-0">
        {/* Role tag */}
        <span
          className="hidden sm:flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold text-white"
          style={{ background: cfg.bgFrom + "33", border: `1px solid ${cfg.bgFrom}55`, color: cfg.bgFrom }}
        >
          {cfg.emoji} {cfg.label}
        </span>

        {/* User Session Switcher */}
        <select
          value={activeUser.id}
          onChange={(e) => {
            const userId = e.target.value;
            document.cookie = `cac_session_user_id=${userId}; path=/; max-age=31536000`;
            const selectedUser = mockUsers.find(u => u.id === userId);
            if (selectedUser) {
              window.location.href = `/portal/${selectedUser.role}`;
            } else {
              window.location.reload();
            }
          }}
          className="text-[11px] border border-[var(--color-border)] bg-[var(--color-surface-raised)] text-[var(--color-text)] rounded-lg px-2 py-1 font-semibold focus:outline-none cursor-pointer"
        >
          {mockUsers.map((u) => (
            <option key={u.id} value={u.id}>
              {u.name} ({u.role === "admin" ? "Admin" : u.role})
            </option>
          ))}
        </select>

        <ThemeToggle />
        <NotificationBell />

        {/* User avatar */}
        <div className="flex items-center gap-2 pl-2 border-l border-[var(--color-border)]">
          <Avatar name={activeUser.name} role={role} size="sm" />
          <div className="hidden md:block">
            <p className="text-xs font-semibold text-[var(--color-text)] leading-tight">{activeUser.name.split(" ")[0]}</p>
            <p className="text-[10px] text-[var(--color-text-muted)] capitalize">{activeUser.role}</p>
          </div>
        </div>
      </div>
    </header>
  );
}
