"use client";
import { usePathname } from "next/navigation";
import PortalSidebar from "@/components/layout/PortalSidebar";
import PortalTopbar from "@/components/layout/PortalTopbar";
import type { PortalRole } from "@/config/site";

export default function PortalLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname() || "";
  const segments = pathname.split("/").filter(Boolean);
  // Get segment after /portal (e.g. "youth" in /portal/youth/contributions)
  const role = (segments[1] || "youth") as PortalRole;

  return (
    <div className="flex h-screen overflow-hidden bg-[var(--color-bg)]">
      <PortalSidebar role={role} />
      <div className="flex-1 flex flex-col min-w-0 overflow-auto">
        <PortalTopbar role={role} />
        <main className="flex-1 p-6">{children}</main>
      </div>
    </div>
  );
}
