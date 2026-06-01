"use client";
import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { portalConfig, siteConfig } from "@/config/site";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";

export default function RegisterPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);

  // Form fields
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [group, setGroup] = useState("youth");

  const handleNext = (e: React.FormEvent) => {
    e.preventDefault();
    if (step < 2) {
      setStep(prev => prev + 1);
    } else {
      setLoading(true);
      setTimeout(() => {
        setLoading(false);
        setStep(3);
      }, 1000);
    }
  };

  const handleFinalize = () => {
    router.push(`/portal/${group}`);
  };

  return (
    <div className="min-h-screen bg-[var(--navy-950)] text-white flex flex-col items-center justify-center p-4 relative overflow-hidden">
      {/* Visual background accents */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gold-500/5 rounded-full blur-3xl pointer-events-none translate-x-20 -translate-y-20" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl pointer-events-none -translate-x-20 translate-y-20" />

      {/* Register container */}
      <div className="w-full max-w-md bg-[var(--navy-900)] border border-white/5 rounded-3xl p-6 md:p-8 shadow-2xl relative z-10 animate-fade-in-up">
        {/* Header */}
        <div className="text-center mb-6">
          <Link href="/" className="inline-flex items-center gap-2 mb-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center text-navy-900 font-extrabold text-lg">
              ✝
            </div>
            <span className="font-extrabold text-lg tracking-tight text-white">{siteConfig.shortName}</span>
          </Link>
          <h2 className="text-xl font-bold text-white tracking-tight">Create Fellowship Account</h2>
          <p className="text-xs text-white/55 mt-1">Join the digital congregation platform</p>
        </div>

        {/* Progress Tracker */}
        {step < 3 && (
          <div className="flex items-center gap-3 mb-6 bg-white/5 border border-white/5 p-3 rounded-2xl">
            {[1, 2].map((s) => (
              <div key={s} className="flex-1 flex items-center gap-2">
                <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold ${
                  step >= s ? "bg-gold-500 text-navy-950" : "bg-white/10 text-white/40"
                }`}>
                  {s}
                </span>
                <span className={`text-[10px] font-bold ${
                  step >= s ? "text-white" : "text-white/40"
                }`}>
                  {s === 1 ? "Credentials" : "Fellowship"}
                </span>
              </div>
            ))}
          </div>
        )}

        {/* Step 1 Form */}
        {step === 1 && (
          <form onSubmit={handleNext} className="space-y-4">
            <div>
              <label className="block text-[10px] font-bold text-white/50 uppercase mb-1">Full Legal Name</label>
              <Input
                type="text"
                placeholder="e.g. Adebayo Olamide"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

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
              <label className="block text-[10px] font-bold text-white/50 uppercase mb-1">Password</label>
              <Input
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <Button type="submit" variant="primary" fullWidth>
              Next Step: Fellowship Details →
            </Button>
          </form>
        )}

        {/* Step 2 Form */}
        {step === 2 && (
          <form onSubmit={handleNext} className="space-y-4">
            <div>
              <label className="block text-[10px] font-bold text-white/50 uppercase mb-1">
                Select Fellowship Department
              </label>
              <select
                value={group}
                onChange={(e) => setGroup(e.target.value)}
                className="w-full h-10 px-3 rounded-xl border border-white/10 bg-[var(--navy-950)] text-white text-sm font-semibold outline-none focus:border-gold-500 transition-colors"
              >
                {Object.entries(portalConfig)
                  .filter(([key]) => key !== "admin" && key !== "executives")
                  .map(([key, val]) => (
                    <option key={key} value={key} className="bg-[var(--navy-950)]">
                      {val.emoji} {val.label} Fellowship ({val.ageRange})
                    </option>
                  ))}
              </select>
            </div>

            <p className="text-[10px] text-white/40 leading-relaxed bg-white/5 border border-white/5 p-3 rounded-xl">
              ⚠️ Note: Department placement is checked during validation. You will be automatically added to local welfare networks.
            </p>

            <div className="flex gap-2">
              <Button type="button" variant="outline" fullWidth onClick={() => setStep(1)}>
                ← Back
              </Button>
              <Button type="submit" variant="primary" fullWidth disabled={loading}>
                {loading ? "Creating Account..." : "Finalize Signup ✓"}
              </Button>
            </div>
          </form>
        )}

        {/* Step 3: Success Screen */}
        {step === 3 && (
          <div className="text-center space-y-4 py-4 animate-scale-in">
            <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 text-3xl flex items-center justify-center mx-auto">
              ✓
            </div>
            <div>
              <h3 className="text-lg font-bold text-white">Fellowship Verified!</h3>
              <p className="text-xs text-white/60 mt-1">
                Welcome, {name}. Your account is fully set up in the digital congregation.
              </p>
            </div>
            <Button type="button" variant="primary" fullWidth onClick={handleFinalize}>
              Enter Member Portal 🚀
            </Button>
          </div>
        )}

        {/* Sign in redirect */}
        {step < 3 && (
          <p className="text-center text-xs font-semibold text-white/50 mt-6 pt-4 border-t border-white/5">
            Already registered?{" "}
            <Link href="/auth/login" className="text-gold-400 hover:underline">Log In</Link>
          </p>
        )}
      </div>
    </div>
  );
}
