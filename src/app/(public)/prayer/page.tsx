"use client";
import React, { useState } from "react";
import Button from "@/components/ui/Button";
import Input, { Textarea } from "@/components/ui/Input";

interface PrayerRequest {
  id: string;
  name: string;
  request: string;
  date: string;
  prayersCount: number;
  hasPrayed: boolean;
}

export default function PrayerPage() {
  const [requests, setRequests] = useState<PrayerRequest[]>([
    { id: "p1", name: "Brother Tunde", request: "Praying for full recovery and healing for my mother who is undergoing surgery in Lagos this week.", date: "2026-05-28", prayersCount: 24, hasPrayed: false },
    { id: "p2", name: "Anonymous", request: "Seeking guidance and favor for a crucial job interview coming up on Monday morning. I believe God for breakthrough.", date: "2026-05-27", prayersCount: 18, hasPrayed: false },
    { id: "p3", name: "Sister Funmi", request: "Thanksgiving prayer for the safe delivery of our new baby boy. The family is filled with joy and grateful to God.", date: "2026-05-25", prayersCount: 32, hasPrayed: true },
  ]);

  const [name, setName] = useState("");
  const [request, setRequest] = useState("");
  const [anonymous, setAnonymous] = useState(false);
  const [loading, setLoading] = useState(false);

  const handlePray = (id: string) => {
    setRequests((prev) =>
      prev.map((r) => {
        if (r.id === id) {
          const active = !r.hasPrayed;
          return {
            ...r,
            hasPrayed: active,
            prayersCount: active ? r.prayersCount + 1 : r.prayersCount - 1,
          };
        }
        return r;
      })
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!request) return;

    setLoading(true);

    setTimeout(() => {
      const newReq: PrayerRequest = {
        id: `p-new-${Date.now()}`,
        name: anonymous ? "Anonymous" : name || "Believer",
        request,
        date: new Date().toISOString().split("T")[0],
        prayersCount: 1,
        hasPrayed: true,
      };

      setRequests((prev) => [newReq, ...prev]);
      setName("");
      setRequest("");
      setAnonymous(false);
      setLoading(false);
      alert("Success! Your prayer request has been pinned to the congregation prayer wall.");
    }, 1000);
  };

  return (
    <div className="bg-[var(--color-bg)] text-[var(--color-text)] min-h-screen py-16 px-4 md:px-8 flex flex-col gap-12 animate-fade-in-up">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto flex flex-col gap-4">
        <span className="text-xs font-bold uppercase tracking-widest text-[var(--color-gold)]">Prayer Fellowship</span>
        <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight text-[var(--color-text)]">The Congregation Prayer Wall</h1>
        <p className="text-sm text-[var(--color-text-muted)]">
          &quot;For where two or three gather in my name, there am I with them.&quot; — Matthew 18:20. Post requests or join in intercession.
        </p>
      </div>

      <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8 w-full items-start">
        {/* Form */}
        <div className="lg:col-span-1 bg-[var(--color-surface)] border border-[var(--color-border)] p-6 rounded-3xl shadow-xl flex flex-col gap-4">
          <div>
            <h3 className="font-bold text-[var(--color-text)] text-base">Submit Request</h3>
            <p className="text-xs text-[var(--color-text-muted)]">Add your request to the public prayer ledger</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <Input
                label="Your Name"
                type="text"
                placeholder="e.g. Adebayo Olamide"
                value={name}
                onChange={(e) => setName(e.target.value)}
                disabled={anonymous}
                required={!anonymous}
              />
            </div>

            <div className="flex items-center gap-1.5 text-xs font-semibold">
              <label className="flex items-center gap-1.5 cursor-pointer text-[var(--color-text-muted)] hover:text-[var(--color-text)] transition-colors">
                <input
                  type="checkbox"
                  checked={anonymous}
                  onChange={(e) => setAnonymous(e.target.checked)}
                  className="rounded border-[var(--color-border)] bg-[var(--color-surface-raised)] accent-[var(--color-gold)]"
                />
                <span>Submit anonymously</span>
              </label>
            </div>

            <div>
              <Textarea
                label="Prayer Request"
                placeholder="Type your prayer request here..."
                value={request}
                onChange={(e) => setRequest(e.target.value)}
                required
              />
            </div>

            <Button type="submit" variant="primary" fullWidth disabled={loading}>
              {loading ? "Posting to wall..." : "🔥 Post Prayer Request"}
            </Button>
          </form>
        </div>

        {/* Wall */}
        <div className="lg:col-span-2 flex flex-col gap-4">
          <h3 className="font-bold text-lg text-[var(--color-text)] mb-2">Intercession Ledger</h3>

          <div className="flex flex-col gap-4">
            {requests.map((r) => (
              <div
                key={r.id}
                className="p-5 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] hover:border-[var(--color-gold)]/25 transition-all flex flex-col gap-3 group"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-8 h-8 rounded-full bg-gradient-to-br from-gold-400 to-gold-600 text-navy-950 font-bold flex items-center justify-center text-xs">
                      {r.name.charAt(0)}
                    </span>
                    <span className="font-bold text-xs text-[var(--color-text)]">{r.name}</span>
                  </div>
                  <span className="text-[10px] text-[var(--color-text-muted)]">{r.date}</span>
                </div>

                <p className="text-xs text-[var(--color-text-muted)] leading-relaxed">
                  {r.request}
                </p>

                <div className="border-t border-[var(--color-border)] pt-3 flex justify-between items-center mt-1">
                  <span className="text-[10px] text-[var(--color-text-muted)] font-semibold font-mono">
                    🙏 {r.prayersCount} prayers offered
                  </span>

                  <button
                    onClick={() => handlePray(r.id)}
                    className={`px-3 py-1 rounded text-xs font-bold transition-all border ${
                      r.hasPrayed
                        ? "bg-[var(--color-gold)] text-navy-950 border-transparent"
                        : "bg-[var(--color-surface-raised)] text-[var(--color-text-muted)] border-[var(--color-border)] hover:bg-[var(--color-surface)]"
                    }`}
                  >
                    {r.hasPrayed ? "✓ Amen, Prayed!" : "Offer Amen"}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
