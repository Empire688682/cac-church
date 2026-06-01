import React from "react";
import { cn } from "@/lib/utils/cn";

type BadgeVariant = "gold" | "navy" | "success" | "warning" | "error" | "purple" | "pink" | "gray";

interface BadgeProps {
  children: React.ReactNode;
  variant?: BadgeVariant;
  className?: string;
  dot?: boolean;
}

const variantMap: Record<BadgeVariant, string> = {
  gold:    "badge-gold",
  navy:    "badge-navy",
  success: "badge-success",
  warning: "badge-warning",
  error:   "badge-error",
  purple:  "badge-purple",
  pink:    "badge-pink",
  gray:    "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300",
};

export default function Badge({ children, variant = "gray", className, dot }: BadgeProps) {
  return (
    <span className={cn("badge", variantMap[variant], className)}>
      {dot && (
        <span className="w-1.5 h-1.5 rounded-full bg-current" />
      )}
      {children}
    </span>
  );
}

export function PriorityBadge({ priority }: { priority: string }) {
  const map: Record<string, BadgeVariant> = {
    urgent: "error",
    high:   "warning",
    normal: "navy",
    low:    "gray",
  };
  return <Badge variant={map[priority] ?? "gray"} dot>{priority.charAt(0).toUpperCase() + priority.slice(1)}</Badge>;
}

export function StatusBadge({ status }: { status: string }) {
  const map: Record<string, BadgeVariant> = {
    pending:   "warning",
    approved:  "success",
    disbursed: "navy",
    rejected:  "error",
    active:    "success",
    inactive:  "gray",
    verified:  "success",
  };
  return <Badge variant={map[status] ?? "gray"}>{status.charAt(0).toUpperCase() + status.slice(1)}</Badge>;
}
