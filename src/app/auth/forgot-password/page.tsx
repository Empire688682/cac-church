"use client";
import React, { useState } from "react";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleReset = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-[var(--navy-950)] text-white flex flex-col items-center justify-center p-4 relative overflow-hidden">
      {/* Decorative vectors */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-gold-500/5 rounded-full blur-3xl pointer-events-none -translate-x-20 -translate-y-20" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl pointer-events-none translate-x-20 translate-y-20" />

      {/* Box card container */}
      <div className="w-full max-w-md bg-[var(--navy-900)] border border-white/5 rounded-3xl p-6 md:p-8 shadow-2xl relative z-10 animate-fade-in-up">
        {/* Logo */}
        <div className="text-center mb-6">
          <Link href="/" className="inline-flex items-center gap-2 mb-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center text-navy-900 font-extrabold text-lg">
              ✝
            </div>
            <span className="font-extrabold text-lg tracking-tight text-white">{siteConfig.shortName}</span>
          </Link>
          <h2 className="text-xl font-bold text-white tracking-tight">Restore Credentials</h2>
          <p className="text-xs text-white/55 mt-1">Get back in to check your tithes and welfare balances.</p>
        </div>

        {!success ? (
          <form onSubmit={handleReset} className="space-y-4">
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

            <Button type="submit" variant="primary" fullWidth disabled={loading}>
              {loading ? "Locating account..." : "🔑 Request Password Reset Link"}
            </Button>
          </form>
        ) : (
          <div className="text-center space-y-4 py-4 animate-scale-in">
            <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 text-3xl flex items-center justify-center mx-auto">
              ✉
            </div>
            <div>
              <h3 className="text-lg font-bold text-white">Reset Link Transmitted!</h3>
              <p className="text-xs text-white/60 mt-1">
                An email has been dispatched to <strong className="text-white">{email}</strong> with standard security reset protocols.
              </p>
            </div>
            <Link
              href="/auth/login"
              className="inline-block w-full py-2 bg-white text-navy-950 font-bold rounded-xl text-center hover:bg-gold-100 text-xs transition-colors"
            >
              Return to login page
            </Link>
          </div>
        )}

        {/* Back link */}
        {!success && (
          <p className="text-center text-xs font-semibold text-white/50 mt-6 pt-4 border-t border-white/5">
            Remembered your secrets?{" "}
            <Link href="/auth/login" className="text-gold-400 hover:underline">Log In</Link>
          </p>
        )}
      </div>
    </div>
  );
}
