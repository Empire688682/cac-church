"use client";
import React, { useState } from "react";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";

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
    <div className="bg-[var(--navy-950)] text-white min-h-screen py-16 px-4 md:px-8 flex flex-col gap-12 animate-fade-in-up">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto flex flex-col gap-4">
        <span className="text-xs font-bold uppercase tracking-widest text-gold-500">Prayer Fellowship</span>
        <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight">The Congregation Prayer Wall</h1>
        <p className="text-sm text-white/70">
          &quot;For where two or three gather in my name, there am I with them.&quot; — Matthew 18:20. Post requests or join in intercession.
        </p>
      </div>

      <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8 w-full items-start">
        {/* Form */}
        <div className="lg:col-span-1 bg-[var(--navy-900)] border border-white/5 p-6 rounded-3xl shadow-xl flex flex-col gap-4">
          <div>
            <h3 className="font-bold text-white text-base">Submit Request</h3>
            <p className="text-xs text-white/50">Add your request to the public prayer ledger</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-[10px] font-bold text-white/50 uppercase mb-1">Your Name</label>
              <Input
                type="text"
                placeholder="e.g. Adebayo Olamide"
                value={name}
                onChange={(e) => setName(e.target.value)}
                disabled={anonymous}
                required={!anonymous}
              />
            </div>

            <div className="flex items-center gap-1.5 text-xs font-semibold">
              <label className="flex items-center gap-1.5 cursor-pointer text-white/60 hover:text-white transition-colors">
                <input
                  type="checkbox"
                  checked={anonymous}
                  onChange={(e) => setAnonymous(e.target.checked)}
                  className="rounded border-white/10 bg-white/5 accent-gold-500"
                />
                <span>Submit anonymously</span>
              </label>
            </div>

            <div>
              <label className="block text-[10px] font-bold text-white/50 uppercase mb-1">Prayer Request</label>
              <textarea
                placeholder="Type your prayer request here..."
                value={request}
                onChange={(e) => setRequest(e.target.value)}
                required
                rows={4}
                className="w-full p-3 rounded-xl border border-white/10 bg-[var(--navy-950)] text-white text-sm font-semibold outline-none focus:border-gold-500 transition-colors placeholder:text-white/20"
              />
            </div>

            <Button type="submit" variant="primary" fullWidth disabled={loading}>
              {loading ? "Posting to wall..." : "🔥 Post Prayer Request"}
            </Button>
          </form>
        </div>

        {/* Wall */}
        <div className="lg:col-span-2 flex flex-col gap-4">
          <h3 className="font-bold text-lg text-white mb-2">Intercession Ledger</h3>

          <div className="flex flex-col gap-4">
            {requests.map((r) => (
              <div
                key={r.id}
                className="p-5 rounded-2xl border border-white/5 bg-white/5 hover:border-gold-500/25 transition-all flex flex-col gap-3 group"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-8 h-8 rounded-full bg-gold-500 text-navy-950 font-bold flex items-center justify-center text-xs">
                      {r.name.charAt(0)}
                    </span>
                    <span className="font-bold text-xs text-white">{r.name}</span>
                  </div>
                  <span className="text-[10px] text-white/40">{r.date}</span>
                </div>

                <p className="text-xs text-white/75 leading-relaxed">
                  {r.request}
                </p>

                <div className="border-t border-white/5 pt-3 flex justify-between items-center mt-1">
                  <span className="text-[10px] text-white/40 font-semibold font-mono">
                    🙏 {r.prayersCount} prayers offered
                  </span>

                  <button
                    onClick={() => handleToggleRsvp && handlePray(r.id)}
                    className={`px-3 py-1 rounded text-xs font-bold transition-all border ${
                      r.hasPrayed
                        ? "bg-gold-500 text-navy-950 border-transparent"
                        : "bg-white/5 text-white/70 border-white/10 hover:bg-white/10"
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
