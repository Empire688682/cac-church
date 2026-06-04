"use client";
import { useState, useEffect } from "react";

export default function ThemeToggle({ className }: { className?: string }) {
  const [dark, setDark] = useState(true); // default dark

  useEffect(() => {
    const saved = localStorage.getItem("cac-theme");
    // Only respect saved preference; default to dark for this app
    const isDark = saved !== "light";
    setDark(isDark);
    document.documentElement.setAttribute("data-theme", isDark ? "dark" : "light");
    document.documentElement.classList.toggle("dark", isDark);
  }, []);

  function toggle() {
    const next = !dark;
    setDark(next);
    localStorage.setItem("cac-theme", next ? "dark" : "light");
    document.documentElement.setAttribute("data-theme", next ? "dark" : "light");
    document.documentElement.classList.toggle("dark", next);
  }

  return (
    <button
      id="theme-toggle"
      onClick={toggle}
      aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
      title={dark ? "Switch to light mode" : "Switch to dark mode"}
      style={{ width: "3.5rem", height: "1.75rem" }}
      className={`
        relative rounded-full border transition-all duration-300 flex-shrink-0 focus:outline-none
        focus-visible:ring-2 focus-visible:ring-[var(--color-gold)] focus-visible:ring-offset-2
        focus-visible:ring-offset-[var(--color-bg)]
        ${dark
          ? "bg-[var(--color-surface-raised)] border-white/10"
          : "bg-amber-100 border-amber-200"
        }
        ${className ?? ""}
      `}
    >
      {/* Track icons */}
      <span className="absolute inset-0 flex items-center justify-between px-1.5 pointer-events-none">
        {/* Sun — left side */}
        <svg
          className={`w-3.5 h-3.5 transition-opacity duration-200 ${dark ? "opacity-25" : "opacity-80 text-amber-500"}`}
          fill="currentColor" viewBox="0 0 24 24"
        >
          <circle cx="12" cy="12" r="5" />
          <path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
        </svg>
        {/* Moon — right side */}
        <svg
          className={`w-3.5 h-3.5 transition-opacity duration-200 ${dark ? "opacity-80 text-gold-300" : "opacity-25"}`}
          fill="currentColor" viewBox="0 0 24 24"
        >
          <path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" />
        </svg>
      </span>

      {/* Sliding thumb */}
      <span
        style={{ left: dark ? "30px" : "2px" }}
        className={`
          absolute top-0.5 w-6 h-6 rounded-full shadow-md transition-all duration-300
          ${dark
            ? "bg-gradient-to-br from-gold-400 to-gold-600"
            : "bg-white"
          }
        `}
      />
    </button>
  );
}

