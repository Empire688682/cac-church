"use client";
import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { portalConfig, siteConfig } from "@/config/site";
import type { PortalRole } from "@/config/site";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) return;

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      // Default to youth on manual submit for standard flow
      router.push("/portal/youth");
    }, 1000);
  };

  const handleQuickLogin = (role: PortalRole) => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      router.push(`/portal/${role}`);
    }, 500);
  };

  return (
    <div className="min-h-screen bg-[var(--navy-950)] text-white flex flex-col items-center justify-center p-4 relative overflow-hidden">
      {/* Decorative gradients */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-gold-500/5 rounded-full blur-3xl pointer-events-none -translate-x-20 -translate-y-20" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl pointer-events-none translate-x-20 translate-y-20" />

      {/* Main card */}
      <div className="w-full max-w-md bg-[var(--navy-900)] border border-white/5 rounded-3xl p-6 md:p-8 shadow-2xl relative z-10 animate-fade-in-up">
        {/* Header */}
        <div className="text-center mb-6">
          <Link href="/" className="inline-flex items-center gap-2 mb-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center text-navy-900 font-extrabold text-lg">
              ✝
            </div>
            <span className="font-extrabold text-lg tracking-tight text-white">{siteConfig.shortName}</span>
          </Link>
          <h2 className="text-xl font-bold text-white tracking-tight">Welcome Back to Fellowship</h2>
          <p className="text-xs text-white/55 mt-1">Access the secure CAC Member Portal</p>
        </div>

        {/* Form */}
        <form onSubmit={handleLogin} className="space-y-4 mb-6">
          <div>
            <label className="block text-[10px] font-bold text-white/50 uppercase mb-1">Email Address</label>
            <Input
              type="email"
              placeholder="e.g. member@cacchurch.ng"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div>
            <label className="block text-[10px] font-bold text-white/50 uppercase mb-1">Secret Password</label>
            <Input
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <div className="flex items-center justify-between text-xs font-semibold">
            <label className="flex items-center gap-1.5 cursor-pointer text-white/60 hover:text-white transition-colors">
              <input type="checkbox" className="rounded border-white/10 bg-white/5 accent-gold-500" />
              <span>Remember me</span>
            </label>
            <Link href="/auth/forgot-password" className="text-gold-400 hover:underline">Forgot password?</Link>
          </div>

          <Button type="submit" variant="primary" fullWidth disabled={loading}>
            {loading ? "Verifying Credentials..." : "Access My Dashboard"}
          </Button>
        </form>

        {/* Divider */}
        <div className="relative flex py-2 items-center mb-6">
          <div className="flex-grow border-t border-white/5"></div>
          <span className="flex-shrink mx-3 text-[10px] font-bold uppercase tracking-wider text-white/30">Quick Demo Access</span>
          <div className="flex-grow border-t border-white/5"></div>
        </div>

        {/* Demo Roles Grid */}
        <div className="grid grid-cols-2 gap-2 max-h-48 overflow-y-auto pr-1">
          {Object.entries(portalConfig).map(([key, val]) => (
            <button
              key={key}
              onClick={() => handleQuickLogin(key as PortalRole)}
              disabled={loading}
              className="flex items-center gap-2 p-2.5 rounded-xl border border-white/5 hover:border-gold-500/40 bg-white/5 hover:bg-gold-500/10 text-left transition-all group shrink-0"
            >
              <span className="text-lg group-hover:scale-115 transition-transform">{val.emoji}</span>
              <div className="min-w-0 flex-1">
                <p className="text-xs font-bold text-white group-hover:text-gold-400 transition-colors leading-tight truncate">{val.label}</p>
                <p className="text-[9px] text-white/45 truncate mt-0.5">{val.ageRange}</p>
              </div>
            </button>
          ))}
        </div>

        {/* Register link */}
        <p className="text-center text-xs font-semibold text-white/50 mt-6 pt-4 border-t border-white/5">
          New to the fellowship?{" "}
          <Link href="/auth/register" className="text-gold-400 hover:underline">Create Account</Link>
        </p>
      </div>
    </div>
  );
}
