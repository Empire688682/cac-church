import React from "react";
import { cn } from "@/lib/utils/cn";
import type { PortalRole } from "@/config/site";

const roleColors: Record<string, string> = {
  youth:      "bg-red-500",
  mothers:    "bg-pink-500",
  fathers:    "bg-blue-700",
  workers:    "bg-emerald-700",
  children:   "bg-amber-500",
  executives: "bg-violet-600",
  admin:      "bg-navy-900",
};

interface AvatarProps {
  name: string;
  role?: PortalRole | string;
  size?: "xs" | "sm" | "md" | "lg" | "xl";
  src?: string;
  className?: string;
}

const sizeMap = {
  xs: "w-6 h-6 text-xs",
  sm: "w-8 h-8 text-xs",
  md: "w-10 h-10 text-sm",
  lg: "w-12 h-12 text-base",
  xl: "w-16 h-16 text-lg",
};

function getInitials(name: string): string {
  return name
    .split(" ")
    .slice(0, 2)
    .map(n => n[0])
    .join("")
    .toUpperCase();
}

export default function Avatar({ name, role, size = "md", src, className }: AvatarProps) {
  const color = role ? (roleColors[role] ?? "bg-navy-800") : "bg-navy-800";
  const initials = getInitials(name);

  return (
    <div
      className={cn(
        "rounded-full flex items-center justify-center font-semibold text-white shrink-0 select-none overflow-hidden",
        color,
        sizeMap[size],
        className
      )}
    >
      {src ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={src} alt={name} className="w-full h-full object-cover" />
      ) : (
        initials
      )}
    </div>
  );
}
