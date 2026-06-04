"use client";
import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { portalConfig, siteConfig } from "@/config/site";
import type { PortalRole } from "@/config/site";
import Button from "@/components/ui/Button";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) return;
    setLoading(true);
    setTimeout(() => { setLoading(false); router.push("/portal/youth"); }, 1000);
  };

  const handleQuickLogin = (role: PortalRole) => {
    setLoading(true);
    setTimeout(() => { setLoading(false); router.push(`/portal/${role}`); }, 500);
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center p-4 sm:p-6 relative overflow-hidden"
      style={{ background: "var(--color-bg)" }}
    >
      {/* Decorative blobs */}
      <div
        className="absolute top-[-10%] left-[-5%] w-72 sm:w-96 h-72 sm:h-96 rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(201,150,12,0.12) 0%, transparent 70%)",
          filter: "blur(40px)",
        }}
      />
      <div
        className="absolute bottom-[-10%] right-[-5%] w-72 sm:w-96 h-72 sm:h-96 rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(30,74,133,0.15) 0%, transparent 70%)",
          filter: "blur(40px)",
        }}
      />

      {/* Card */}
      <div
        className="relative z-10 w-full max-w-md rounded-3xl shadow-2xl overflow-hidden animate-fade-in-up"
        style={{
          background: "var(--color-surface)",
          border: "1.5px solid var(--color-border)",
        }}
      >
        {/* Gold top accent */}
        <div className="h-1 w-full" style={{ background: "linear-gradient(90deg, #C9960C, #E5AA0E, #C9960C)" }} />

        <div className="p-6 sm:p-8">
          {/* Header */}
          <div className="text-center mb-7">
            <Link href="/" className="inline-flex items-center gap-2.5 mb-4 group">
              <div
                className="w-11 h-11 rounded-full flex items-center justify-center font-black text-xl shadow-lg group-hover:scale-110 transition-transform"
                style={{
                  background: "linear-gradient(135deg, #C9960C, #E5AA0E)",
                  color: "#050d1a",
                }}
              >
                ✝
              </div>
              <span className="font-extrabold text-xl tracking-tight" style={{ color: "var(--color-text)" }}>
                {siteConfig.shortName}
              </span>
            </Link>
            <h1
              className="text-2xl sm:text-3xl font-extrabold tracking-tight mb-1"
              style={{ color: "var(--color-text)" }}
            >
              Welcome Back
            </h1>
            <p className="text-sm" style={{ color: "var(--color-text-muted)" }}>
              Access the secure CAC Member Portal
            </p>
          </div>

          {/* Login Form */}
          <form onSubmit={handleLogin} className="space-y-5 mb-6">
            {/* Email */}
            <div>
              <label
                htmlFor="login-email"
                className="block text-xs font-bold uppercase tracking-wide mb-1.5"
                style={{ color: "var(--color-text-muted)" }}
              >
                Email Address
              </label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-base" style={{ color: "var(--color-text-muted)" }}>
                  ✉️
                </span>
                <input
                  id="login-email"
                  type="email"
                  placeholder="member@cacchurch.ng"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  required
                  className="form-input pl-10 w-full"
                  style={{ height: "2.75rem" }}
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label
                  htmlFor="login-password"
                  className="block text-xs font-bold uppercase tracking-wide"
                  style={{ color: "var(--color-text-muted)" }}
                >
                  Password
                </label>
                <Link
                  href="/auth/forgot-password"
                  className="text-xs font-bold hover:underline"
                  style={{ color: "var(--color-gold)" }}
                >
                  Forgot password?
                </Link>
              </div>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-base" style={{ color: "var(--color-text-muted)" }}>
                  🔒
                </span>
                <input
                  id="login-password"
                  type={showPass ? "text" : "password"}
                  placeholder="••••••••"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  required
                  className="form-input pl-10 pr-14 w-full"
                  style={{ height: "2.75rem" }}
                />
                <button
                  type="button"
                  onClick={() => setShowPass(p => !p)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-bold px-2 py-0.5 rounded transition-colors"
                  style={{ color: "var(--color-text-muted)" }}
                  aria-label="Toggle password visibility"
                >
                  {showPass ? "HIDE" : "SHOW"}
                </button>
              </div>
            </div>

            {/* Remember me */}
            <label className="flex items-center gap-2.5 cursor-pointer select-none w-fit">
              <input
                type="checkbox"
                id="remember-me"
                className="w-4 h-4 rounded cursor-pointer accent-[#C9960C]"
              />
              <span className="text-sm font-medium" style={{ color: "var(--color-text-muted)" }}>
                Remember me
              </span>
            </label>

            <Button type="submit" variant="primary" fullWidth size="lg" disabled={loading}>
              {loading ? (
                <span className="flex items-center gap-2">
                  <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
                  Verifying…
                </span>
              ) : "Access My Dashboard"}
            </Button>
          </form>

          {/* Divider */}
          <div className="flex items-center gap-3 mb-5">
            <div className="flex-1 h-px" style={{ background: "var(--color-border)" }} />
            <span
              className="text-[10px] font-bold uppercase tracking-widest whitespace-nowrap"
              style={{ color: "var(--color-text-faint)" }}
            >
              Quick Demo Access
            </span>
            <div className="flex-1 h-px" style={{ background: "var(--color-border)" }} />
          </div>

          {/* Demo roles grid */}
          <div className="grid grid-cols-2 gap-2 max-h-52 overflow-y-auto pr-1">
            {Object.entries(portalConfig).map(([key, val]) => (
              <button
                key={key}
                onClick={() => handleQuickLogin(key as PortalRole)}
                disabled={loading}
                className="flex items-center gap-2.5 p-2.5 rounded-xl text-left transition-all duration-200 group"
                style={{
                  background: "var(--color-surface-raised)",
                  border: "1.5px solid var(--color-border)",
                  cursor: loading ? "not-allowed" : "pointer",
                  opacity: loading ? 0.5 : 1,
                }}
                onMouseEnter={e => {
                  (e.currentTarget as HTMLButtonElement).style.borderColor = "rgba(201,150,12,0.5)";
                  (e.currentTarget as HTMLButtonElement).style.background = "rgba(201,150,12,0.07)";
                }}
                onMouseLeave={e => {
                  (e.currentTarget as HTMLButtonElement).style.borderColor = "var(--color-border)";
                  (e.currentTarget as HTMLButtonElement).style.background = "var(--color-surface-raised)";
                }}
              >
                <span className="text-xl flex-shrink-0">{val.emoji}</span>
                <div className="min-w-0">
                  <p className="text-xs font-bold truncate" style={{ color: "var(--color-text)" }}>
                    {val.label}
                  </p>
                  <p className="text-[10px] truncate mt-0.5" style={{ color: "var(--color-text-muted)" }}>
                    {val.ageRange}
                  </p>
                </div>
              </button>
            ))}
          </div>

          {/* Register link */}
          <p
            className="text-center text-xs font-semibold mt-6 pt-5"
            style={{
              color: "var(--color-text-muted)",
              borderTop: "1px solid var(--color-border)",
            }}
          >
            New to the fellowship?{" "}
            <Link
              href="/auth/register"
              className="font-bold hover:underline"
              style={{ color: "var(--color-gold)" }}
            >
              Create Account
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
