"use client";
import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { portalConfig, siteConfig } from "@/config/site";
import Button from "@/components/ui/Button";

export default function RegisterPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [group, setGroup] = useState("youth");

  const handleNext = (e: React.FormEvent) => {
    e.preventDefault();
    if (step < 2) {
      setStep(2);
    } else {
      setLoading(true);
      setTimeout(() => { setLoading(false); setStep(3); }, 1200);
    }
  };

  const handleFinalize = () => router.push(`/portal/${group}`);

  const steps = [
    { id: 1, label: "Account" },
    { id: 2, label: "Fellowship" },
    { id: 3, label: "Done" },
  ];

  return (
    <div
      className="min-h-screen flex items-center justify-center p-4 sm:p-6 relative overflow-hidden"
      style={{ background: "var(--color-bg)" }}
    >
      {/* Decorative blobs */}
      <div
        className="absolute top-[-10%] right-[-5%] w-72 sm:w-96 h-72 sm:h-96 rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(201,150,12,0.12) 0%, transparent 70%)",
          filter: "blur(40px)",
        }}
      />
      <div
        className="absolute bottom-[-10%] left-[-5%] w-72 sm:w-96 h-72 sm:h-96 rounded-full pointer-events-none"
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
        {/* Gold top accent line */}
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
              Join the Fellowship
            </h1>
            <p className="text-sm" style={{ color: "var(--color-text-muted)" }}>
              Create your CAC digital congregation account
            </p>
          </div>

          {/* Step Progress */}
          {step < 3 && (
            <div className="flex items-center justify-center gap-0 mb-8">
              {steps.filter(s => s.id < 3).map((s, i, arr) => (
                <React.Fragment key={s.id}>
                  <div className="flex flex-col items-center gap-1">
                    <div
                      className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all duration-300"
                      style={
                        step >= s.id
                          ? { background: "linear-gradient(135deg,#C9960C,#E5AA0E)", color: "#050d1a" }
                          : { background: "var(--color-surface-raised)", color: "var(--color-text-faint)", border: "1.5px solid var(--color-border)" }
                      }
                    >
                      {step > s.id ? "✓" : s.id}
                    </div>
                    <span
                      className="text-[10px] font-bold uppercase tracking-wide"
                      style={{ color: step >= s.id ? "var(--color-gold)" : "var(--color-text-faint)" }}
                    >
                      {s.label}
                    </span>
                  </div>
                  {i < arr.length - 1 && (
                    <div
                      className="flex-1 h-0.5 mx-2 mb-5 transition-all duration-300"
                      style={{
                        background: step > s.id
                          ? "linear-gradient(90deg,#C9960C,#E5AA0E)"
                          : "var(--color-border)",
                        maxWidth: "80px",
                      }}
                    />
                  )}
                </React.Fragment>
              ))}
            </div>
          )}

          {/* ── Step 1: Credentials ── */}
          {step === 1 && (
            <form onSubmit={handleNext} className="space-y-5">
              {/* Full name */}
              <div>
                <label
                  htmlFor="reg-name"
                  className="block text-xs font-bold uppercase tracking-wide mb-1.5"
                  style={{ color: "var(--color-text-muted)" }}
                >
                  Full Legal Name
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-base" style={{ color: "var(--color-text-muted)" }}>👤</span>
                  <input
                    id="reg-name"
                    type="text"
                    placeholder="e.g. Adebayo Olamide"
                    value={name}
                    onChange={e => setName(e.target.value)}
                    required
                    className="form-input pl-10 w-full"
                    style={{ height: "2.75rem" }}
                  />
                </div>
              </div>

              {/* Email */}
              <div>
                <label
                  htmlFor="reg-email"
                  className="block text-xs font-bold uppercase tracking-wide mb-1.5"
                  style={{ color: "var(--color-text-muted)" }}
                >
                  Email Address
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-base" style={{ color: "var(--color-text-muted)" }}>✉️</span>
                  <input
                    id="reg-email"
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
                <label
                  htmlFor="reg-password"
                  className="block text-xs font-bold uppercase tracking-wide mb-1.5"
                  style={{ color: "var(--color-text-muted)" }}
                >
                  Password
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-base" style={{ color: "var(--color-text-muted)" }}>🔑</span>
                  <input
                    id="reg-password"
                    type={showPass ? "text" : "password"}
                    placeholder="Create a strong password"
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    required
                    className="form-input pl-10 pr-12 w-full"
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
                {password.length > 0 && (
                  <div className="mt-2 flex gap-1">
                    {[1,2,3,4].map(n => (
                      <div
                        key={n}
                        className="flex-1 h-1 rounded-full transition-all duration-300"
                        style={{
                          background: password.length >= n * 3
                            ? n <= 2 ? "#ef4444" : n === 3 ? "#f59e0b" : "#10b981"
                            : "var(--color-border)",
                        }}
                      />
                    ))}
                  </div>
                )}
              </div>

              <Button type="submit" variant="primary" fullWidth size="lg">
                Continue to Fellowship Details →
              </Button>
            </form>
          )}

          {/* ── Step 2: Fellowship ── */}
          {step === 2 && (
            <form onSubmit={handleNext} className="space-y-5">
              <div>
                <label
                  htmlFor="reg-group"
                  className="block text-xs font-bold uppercase tracking-wide mb-2"
                  style={{ color: "var(--color-text-muted)" }}
                >
                  Select Fellowship Department
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-56 overflow-y-auto pr-1">
                  {Object.entries(portalConfig)
                    .filter(([key]) => key !== "admin" && key !== "executives")
                    .map(([key, val]) => (
                      <button
                        key={key}
                        type="button"
                        onClick={() => setGroup(key)}
                        className="flex items-center gap-3 p-3 rounded-xl text-left transition-all duration-200"
                        style={{
                          background: group === key ? "rgba(201,150,12,0.12)" : "var(--color-surface-raised)",
                          border: group === key ? "1.5px solid rgba(201,150,12,0.6)" : "1.5px solid var(--color-border)",
                          color: "var(--color-text)",
                        }}
                      >
                        <span className="text-2xl">{val.emoji}</span>
                        <div>
                          <p className="text-sm font-bold" style={{ color: "var(--color-text)" }}>{val.label}</p>
                          <p className="text-xs" style={{ color: "var(--color-text-muted)" }}>{val.ageRange}</p>
                        </div>
                        {group === key && (
                          <span className="ml-auto text-xs font-bold" style={{ color: "var(--color-gold)" }}>✓</span>
                        )}
                      </button>
                    ))}
                </div>
              </div>

              <div
                className="p-3 rounded-xl text-xs leading-relaxed"
                style={{
                  background: "rgba(201,150,12,0.06)",
                  border: "1px solid rgba(201,150,12,0.2)",
                  color: "var(--color-text-muted)",
                }}
              >
                ⚠️ Department placement is verified. You&apos;ll be added to local welfare networks automatically.
              </div>

              <div className="flex gap-3">
                <Button type="button" variant="outline" size="lg" onClick={() => setStep(1)}>
                  ← Back
                </Button>
                <Button type="submit" variant="primary" size="lg" fullWidth disabled={loading}>
                  {loading ? (
                    <span className="flex items-center gap-2">
                      <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
                      Creating Account…
                    </span>
                  ) : "Finalize Signup ✓"}
                </Button>
              </div>
            </form>
          )}

          {/* ── Step 3: Success ── */}
          {step === 3 && (
            <div className="text-center space-y-5 py-4 animate-scale-in">
              <div
                className="w-20 h-20 rounded-full flex items-center justify-center text-4xl mx-auto"
                style={{
                  background: "rgba(16,185,129,0.12)",
                  border: "2px solid rgba(16,185,129,0.3)",
                }}
              >
                ✓
              </div>
              <div>
                <h2 className="text-2xl font-extrabold mb-1" style={{ color: "var(--color-text)" }}>
                  Welcome, {name.split(" ")[0]}! 🎉
                </h2>
                <p className="text-sm" style={{ color: "var(--color-text-muted)" }}>
                  Your fellowship account is ready. You&apos;re now part of the digital CAC congregation.
                </p>
              </div>
              <Button type="button" variant="primary" size="lg" fullWidth onClick={handleFinalize}>
                Enter Member Portal 🚀
              </Button>
            </div>
          )}

          {/* Footer link */}
          {step < 3 && (
            <p
              className="text-center text-xs font-semibold mt-6 pt-5"
              style={{
                color: "var(--color-text-muted)",
                borderTop: "1px solid var(--color-border)",
              }}
            >
              Already registered?{" "}
              <Link
                href="/auth/login"
                className="font-bold hover:underline"
                style={{ color: "var(--color-gold)" }}
              >
                Log In
              </Link>
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
