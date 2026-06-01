"use client";
import React from "react";
import { cn } from "@/lib/utils/cn";

type Variant = "primary" | "navy" | "outline" | "ghost" | "danger" | "success";
type Size    = "sm" | "md" | "lg" | "xl";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  loading?: boolean;
  icon?: React.ReactNode;
  iconRight?: React.ReactNode;
  fullWidth?: boolean;
}

const variantClasses: Record<Variant, string> = {
  primary: "btn-primary",
  navy:    "btn-navy",
  outline: "btn-outline",
  ghost:   "btn-ghost",
  danger:  "btn-danger",
  success: "bg-emerald-600 text-white hover:bg-emerald-700 hover:-translate-y-0.5 transition-all",
};

const sizeClasses: Record<Size, string> = {
  sm: "btn-sm",
  md: "btn-md",
  lg: "btn-lg",
  xl: "btn-xl",
};

export default function Button({
  variant  = "primary",
  size     = "md",
  loading  = false,
  icon,
  iconRight,
  fullWidth = false,
  children,
  className,
  disabled,
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        "btn",
        variantClasses[variant],
        sizeClasses[size],
        fullWidth && "w-full",
        className
      )}
      disabled={disabled || loading}
      {...props}
    >
      {loading ? (
        <span className="inline-block w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
      ) : icon}
      {children}
      {!loading && iconRight}
    </button>
  );
}
