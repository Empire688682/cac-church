"use client";
import Link from "next/link";
import { useState, useEffect } from "react";
import { portalConfig } from "@/config/site";
import { mockSermons, mockEvents, testimonials, churchStats } from "@/lib/mock/data";
import { formatDate, daysUntil } from "@/lib/utils/date";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";

// ─── Animated Counter ────────────────────────────────────────
function Counter({ value, suffix }: { value: number; suffix: string }) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    let start = 0;
    const step = Math.ceil(value / 60);
    const timer = setInterval(() => {
      start += step;
      if (start >= value) { setCount(value); clearInterval(timer); }
      else setCount(start);
    }, 20);
    return () => clearInterval(timer);
  }, [value]);
  return <span>{count.toLocaleString()}{suffix}</span>;
}

// ─── Portal Role Card ────────────────────────────────────────
function PortalCard({ roleKey, cfg }: { roleKey: string; cfg: typeof portalConfig[keyof typeof portalConfig] }) {
  return (
    <Link
      href={`/portal/${roleKey}`}
      className="group relative overflow-hidden rounded-2xl p-6 flex flex-col gap-3 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl"
      style={{
        background: `linear-gradient(135deg, ${cfg.bgFrom}22, ${cfg.bgTo}11)`,
        border: `1px solid ${cfg.bgFrom}33`,
      }}
    >
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{ background: `radial-gradient(circle at top left, ${cfg.bgFrom}20, transparent 70%)` }}
      />
      <div
        className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl shadow-lg relative z-10"
        style={{ background: `linear-gradient(135deg, ${cfg.bgFrom}, ${cfg.bgTo})` }}
      >
        {cfg.emoji}
      </div>
      <div className="relative z-10">
        <h3 className="font-bold text-[var(--color-text)] text-lg">{cfg.label}</h3>
        <p className="text-xs text-[var(--color-text-muted)] mt-0.5">{cfg.ageRange}</p>
        <p className="text-sm text-[var(--color-text-muted)] mt-2 leading-relaxed line-clamp-2">{cfg.description}</p>
      </div>
      <div className="flex items-center gap-1 text-sm font-semibold relative z-10 mt-auto" style={{ color: cfg.bgFrom }}>
        Enter Portal
        <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
        </svg>
      </div>
    </Link>
  );
}

export default function HomePage() {
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setActiveTestimonial(p => (p + 1) % testimonials.length), 4000);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="overflow-x-hidden">

      {/* ══════════ HERO ══════════ */}
      <section className="bg-hero min-h-screen flex items-center relative overflow-hidden">
        {/* Glows */}
        <div className="hero-glow w-[600px] h-[600px] bg-gold-500/10 -top-40 -right-40" />
        <div className="hero-glow w-[400px] h-[400px] bg-blue-500/8 bottom-0 -left-20" />
        {/* Floating crosses */}
        <div className="absolute top-1/4 right-1/4 text-gold-500/10 text-8xl animate-float select-none">✝</div>
        <div className="absolute bottom-1/4 right-1/3 text-gold-500/5 text-5xl animate-float delay-300 select-none">✝</div>

        <div className="container-app relative z-10 pt-28 pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">

            {/* ── Left column: Church info card ── */}
            <div className="order-2 lg:order-1 animate-fade-in-up delay-200">
              <div className="relative rounded-3xl overflow-hidden border border-white/10 bg-white/5 backdrop-blur-sm p-8 flex flex-col gap-6">
                {/* Gold accent bar */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-gold-500 via-gold-300 to-gold-600" />

                {/* Cross icon */}
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center text-navy-900 text-3xl font-black shadow-gold">
                  ✝
                </div>

                <div>
                  <h2 className="text-2xl font-black text-white mb-1">Christ Apostolic Church</h2>
                  <p className="text-white/60 text-sm leading-relaxed">
                    A Spirit-filled community rooted in faith, love, and God&apos;s transforming power —
                    reaching souls and building lives for over 90 years.
                  </p>
                </div>

                {/* Service schedule */}
                <div className="space-y-2.5">
                  <p className="text-xs font-bold text-gold-400 uppercase tracking-widest">Service Schedule</p>
                  {[
                    { day: "Sunday",    time: "7:00 AM & 10:30 AM", label: "Worship Service" },
                    { day: "Wednesday", time: "6:00 PM",            label: "Bible Study"     },
                    { day: "Friday",    time: "6:00 PM",            label: "Prayer Night"    },
                  ].map(s => (
                    <div key={s.day} className="flex items-center justify-between py-2.5 border-b border-white/8 last:border-0">
                      <div>
                        <span className="text-white font-semibold text-sm">{s.day}</span>
                        <span className="text-white/40 text-xs ml-2">{s.label}</span>
                      </div>
                      <span className="text-gold-300 text-sm font-bold">{s.time}</span>
                    </div>
                  ))}
                </div>

                {/* Quick stats */}
                <div className="grid grid-cols-3 gap-3 pt-2">
                  {churchStats.slice(0, 3).map(s => (
                    <div key={s.label} className="text-center bg-white/5 rounded-xl p-3">
                      <div className="text-xl font-black text-gradient-gold">
                        <Counter value={s.value} suffix={s.suffix} />
                      </div>
                      <p className="text-[10px] text-white/50 mt-0.5 uppercase tracking-wide">{s.label}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* ── Right column: Headline + CTA ── */}
            <div className="order-1 lg:order-2">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gold-500/15 border border-gold-500/30 text-gold-300 text-sm font-semibold mb-8 animate-fade-in">
                <span className="w-2 h-2 rounded-full bg-gold-400 animate-pulse" />
                Welcome to Christ Apostolic Church
              </div>

              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black text-white leading-[1.05] tracking-tight animate-fade-in-up">
                A Place of
                <span className="block text-gradient-gold">Faith, Family</span>
                &amp; Transformation
              </h1>

              <p className="mt-6 text-lg text-white/60 max-w-xl leading-relaxed animate-fade-in-up delay-200">
                Join our Spirit-filled community where lives are changed, destinies are fulfilled,
                and God&apos;s word is proclaimed with power and love.
              </p>

              <div className="flex flex-wrap gap-4 mt-8 animate-fade-in-up delay-300">
                <Link href="/auth/login" className="btn btn-primary btn-lg animate-pulse-gold">
                  🔑 Access Member Portal
                </Link>
                <Link href="/about" className="btn btn-outline btn-lg border-white/20 text-white hover:border-gold-400 hover:text-gold-300">
                  Learn More →
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/30 animate-bounce">
          <span className="text-xs">Scroll</span>
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </section>

      {/* ══════════ STATS ══════════ */}
      <section className="py-16 bg-[var(--color-surface)] border-y border-[var(--color-border)]">
        <div className="container-app">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {churchStats.map((s, i) => (
              <div key={s.label} className={`text-center animate-fade-in-up delay-${(i + 1) * 100}`}>
                <div className="text-4xl font-black text-gradient-gold">
                  <Counter value={s.value} suffix={s.suffix} />
                </div>
                <p className="text-sm text-[var(--color-text-muted)] mt-1 font-medium">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════ PORTALS ══════════ */}
      <section className="py-20 bg-[var(--color-bg)]">
        <div className="container-app">
          <div className="text-center mb-12">
            <span className="badge badge-gold mb-3">Member Portals</span>
            <h2 className="text-3xl sm:text-4xl font-black text-[var(--color-text)]">Access Your Department</h2>
            <p className="text-[var(--color-text-muted)] mt-3 max-w-lg mx-auto">
              Each group has its own secure dashboard for contributions, attendance, events, and more.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {Object.entries(portalConfig)
              .filter(([k]) => k !== "admin")
              .map(([key, cfg]) => (
                <PortalCard key={key} roleKey={key} cfg={cfg} />
              ))}
          </div>
          <div className="text-center mt-8">
            <Link href="/auth/login" className="btn btn-navy btn-md">
              🔐 Sign in to your portal
            </Link>
          </div>
        </div>
      </section>

      {/* ══════════ LATEST SERMONS ══════════ */}
      <section className="py-20 bg-[var(--color-surface)]">
        <div className="container-app">
          <div className="flex items-end justify-between mb-10">
            <div>
              <span className="badge badge-gold mb-2">Messages</span>
              <h2 className="text-3xl font-black text-[var(--color-text)]">Latest Sermons</h2>
            </div>
            <Link href="/sermons" className="text-sm text-gold-500 hover:text-gold-400 font-semibold transition-colors hidden sm:block">
              View all →
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {mockSermons.slice(0, 3).map((s, i) => (
              <Card key={s.id} variant="interactive" padding="none" className={`animate-fade-in-up delay-${(i + 1) * 100} overflow-hidden`}>
                <div className="h-40 bg-gradient-to-br from-navy-800 to-navy-600 relative flex items-center justify-center">
                  <div className="text-5xl opacity-30">🎙️</div>
                  <div className="absolute bottom-3 right-3 bg-black/60 text-white text-xs px-2 py-1 rounded-md font-mono">
                    {s.duration}
                  </div>
                  <div className="absolute top-3 left-3 badge badge-gold text-xs">{s.topic}</div>
                </div>
                <div className="p-4">
                  <p className="text-xs text-[var(--color-text-muted)] mb-1">{formatDate(s.date)} • {s.preacher}</p>
                  <h3 className="font-bold text-[var(--color-text)] leading-tight mb-2">{s.title}</h3>
                  <p className="text-xs text-[var(--color-text-subtle)] italic">{s.scriptureRef}</p>
                  <div className="flex items-center justify-between mt-3">
                    <span className="text-xs text-[var(--color-text-muted)]">🎧 {s.listenCount} listens</span>
                    <button className="text-gold-500 hover:text-gold-400 text-xs font-semibold transition-colors">
                      Listen →
                    </button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
          <div className="text-center mt-6 sm:hidden">
            <Link href="/sermons" className="btn btn-outline btn-sm">View All Sermons</Link>
          </div>
        </div>
      </section>

      {/* ══════════ UPCOMING EVENTS ══════════
          Uses bg-hero (dark navy gradient) so text stays white in both themes */}
      <section className="py-20 bg-hero">
        <div className="container-app">
          <div className="flex items-end justify-between mb-10">
            <div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gold-500/15 border border-gold-500/30 text-gold-300 text-xs font-semibold mb-2">
                📅 Events
              </span>
              <h2 className="text-3xl font-black text-white">Upcoming Programmes</h2>
            </div>
            <Link href="/events" className="text-sm text-gold-400 hover:text-gold-300 font-semibold hidden sm:block">
              View all →
            </Link>
          </div>

          <div className="space-y-4">
            {mockEvents.slice(0, 4).map((ev, i) => {
              const days = daysUntil(ev.date);
              return (
                <div
                  key={ev.id}
                  className={`flex items-center gap-5 p-4 rounded-2xl bg-white/5 border border-white/8 hover:bg-white/10 transition-all cursor-pointer animate-fade-in-up delay-${(i + 1) * 100}`}
                >
                  <div className="text-center w-14 shrink-0">
                    <div className="text-2xl font-black text-gold-400">{days}</div>
                    <div className="text-[10px] text-white/40 uppercase tracking-wide">days away</div>
                  </div>
                  <div className="h-10 w-px bg-white/10" />
                  <div className="flex-1 min-w-0">
                    <h3 className="font-bold text-white truncate">{ev.title}</h3>
                    <p className="text-sm text-white/50 truncate">{ev.venue} • {ev.time}</p>
                  </div>
                  <div className="hidden sm:flex flex-col items-end gap-1 shrink-0">
                    <span className="badge badge-gold text-xs">{ev.category}</span>
                    <span className="text-xs text-white/40">{ev.rsvpCount} attending</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ══════════ TESTIMONIALS ══════════ */}
      <section className="py-20 bg-[var(--color-bg)]">
        <div className="container-app">
          <div className="text-center mb-12">
            <span className="badge badge-gold mb-3">Testimonies</span>
            <h2 className="text-3xl font-black text-[var(--color-text)]">What Members Say</h2>
          </div>
          <div className="max-w-2xl mx-auto">
            <div className="card p-8 text-center relative animate-scale-in">
              <div className="text-5xl text-gold-500 font-serif mb-4 leading-none">&ldquo;</div>
              <p className="text-lg text-[var(--color-text)] leading-relaxed italic mb-6">
                {testimonials[activeTestimonial].text}
              </p>
              <div className="flex items-center justify-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center text-navy-900 font-bold text-sm">
                  {testimonials[activeTestimonial].name[0]}
                </div>
                <div className="text-left">
                  <p className="font-bold text-sm text-[var(--color-text)]">{testimonials[activeTestimonial].name}</p>
                  <p className="text-xs text-[var(--color-text-muted)] capitalize">{testimonials[activeTestimonial].role} Department</p>
                </div>
              </div>
            </div>
            <div className="flex justify-center gap-2 mt-5">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActiveTestimonial(i)}
                  className={`h-2 rounded-full transition-all ${i === activeTestimonial ? "bg-gold-500 w-6" : "w-2 bg-[var(--color-border)]"}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ══════════ GIVE CTA ══════════ */}
      <section className="py-20 relative overflow-hidden bg-hero">
        <div className="hero-glow w-[500px] h-[500px] bg-gold-500/15 -top-20 right-0" />
        <div className="container-app relative z-10 text-center">
          <h2 className="text-3xl sm:text-5xl font-black text-white mb-4">
            Support God&apos;s Work
          </h2>
          <p className="text-white/60 max-w-md mx-auto mb-8 text-lg">
            Your giving enables us to reach more lives, build God&apos;s kingdom, and bless our community.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link href="/give" className="btn btn-primary btn-xl animate-pulse-gold">
              💛 Give Online
            </Link>
            <Link href="/prayer" className="btn btn-outline btn-xl border-white/20 text-white hover:border-gold-400">
              🙏 Prayer Wall
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
