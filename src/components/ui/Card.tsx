"use client";
import React from "react";
import { cn } from "@/lib/utils/cn";

interface CardProps {
  children: React.ReactNode;
  className?: string;
  variant?: "default" | "glass" | "stat" | "interactive" | "elevated";
  padding?: "none" | "sm" | "md" | "lg";
  onClick?: () => void;
}

const paddingMap = {
  none: "",
  sm:   "p-4",
  md:   "p-6",
  lg:   "p-8",
};

export default function Card({
  children,
  className,
  variant = "default",
  padding = "md",
  onClick,
}: CardProps) {
  const base = cn(
    variant === "glass"       && "card-glass",
    variant === "stat"        && "card-stat",
    variant === "interactive" && "card card-interactive",
    variant === "elevated"    && "card shadow-lg",
    variant === "default"     && "card",
    paddingMap[padding],
    className
  );

  if (onClick) {
    return (
      <div className={cn(base, "cursor-pointer")} onClick={onClick} role="button" tabIndex={0}
        onKeyDown={e => e.key === "Enter" && onClick()}>
        {children}
      </div>
    );
  }

  return <div className={base}>{children}</div>;
}

export function CardHeader({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={cn("flex items-center justify-between mb-4", className)}>
      {children}
    </div>
  );
}

export function CardTitle({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <h3 className={cn("text-base font-semibold text-[var(--color-text)]", className)}>
      {children}
    </h3>
  );
}
