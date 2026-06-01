"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils/cn";
import ThemeToggle from "@/components/ui/ThemeToggle";

const navLinks = [
  { label: "Home",    href: "/" },
  { label: "About",   href: "/about" },
  { label: "Sermons", href: "/sermons" },
  { label: "Events",  href: "/events" },
  { label: "Give",    href: "/give" },
  { label: "Prayer",  href: "/prayer" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const pathname     = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => { setMobileOpen(false); }, [pathname]);

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-40 transition-all duration-300",
          scrolled
            ? "bg-[var(--navy-900)]/95 backdrop-blur-md shadow-navy border-b border-white/5"
            : "bg-transparent"
        )}
      >
        <nav className="container-app flex items-center justify-between h-16 lg:h-18">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center text-navy-900 font-black text-sm shadow-gold group-hover:shadow-gold-lg transition-all">
              ✝
            </div>
            <div className="leading-tight">
              <div className="text-white font-bold text-base tracking-tight group-hover:text-gold-300 transition-colors">
                {siteConfig.shortName}
              </div>
              <div className="text-white/50 text-[10px] tracking-widest uppercase hidden sm:block">
                Christ Apostolic Church
              </div>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map(link => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "px-3.5 py-2 rounded-lg text-sm font-medium transition-all",
                  pathname === link.href
                    ? "text-gold-300 bg-white/8"
                    : "text-white/70 hover:text-white hover:bg-white/8"
                )}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Right side */}
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Link
              href="/auth/login"
              id="member-login-btn"
              className="hidden sm:flex btn btn-primary btn-sm animate-pulse-gold"
            >
              Member Login
            </Link>
            {/* Hamburger */}
            <button
              id="mobile-menu-btn"
              className="lg:hidden w-9 h-9 rounded-lg flex items-center justify-center text-white/70 hover:text-white hover:bg-white/10 transition-all"
              onClick={() => setMobileOpen(o => !o)}
              aria-label="Toggle menu"
            >
              <span className="sr-only">Menu</span>
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                {mobileOpen
                  ? <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  : <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                }
              </svg>
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-30 lg:hidden">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setMobileOpen(false)} />
          <div className="absolute top-16 left-0 right-0 bg-navy-900 border-b border-white/10 animate-slide-right px-4 py-4">
            <div className="flex flex-col gap-1">
              {navLinks.map(link => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "px-4 py-3 rounded-xl text-base font-medium transition-all",
                    pathname === link.href
                      ? "text-gold-300 bg-white/8"
                      : "text-white/70 hover:text-white hover:bg-white/8"
                  )}
                >
                  {link.label}
                </Link>
              ))}
              <Link href="/auth/login" className="btn btn-primary btn-md mt-3 w-full">
                Member Login
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
