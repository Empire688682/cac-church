import React from "react";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { mockUsers } from "@/lib/mock/data";

export default function AboutPage() {
  // Find Pastor / Admin users to show as leadership staff
  const staff = mockUsers.filter((u) => u.role === "executives" || u.role === "admin");

  return (
    <div className="bg-[var(--color-bg)] text-[var(--color-text)] min-h-screen py-16 px-4 md:px-8 flex flex-col gap-16 animate-fade-in-up">
      {/* Hero Banner Header */}
      <div className="relative text-center max-w-3xl mx-auto flex flex-col gap-4">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-64 bg-gold-500/5 rounded-full blur-3xl pointer-events-none" />
        <span className="inline-block text-xs font-bold uppercase tracking-widest text-[var(--color-gold)]">
          Who We Are
        </span>
        <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight text-[var(--color-text)]">
          Our History, Mission & Leadership
        </h1>
        <p className="text-sm md:text-base text-[var(--color-text-muted)] leading-relaxed">
          Building spiritual lives and creating positive communities through the steadfast Word of God and deep Christian fellowship.
        </p>
      </div>

      {/* History & Foundation Section */}
      <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 items-center border-t border-[var(--color-border)] pt-12">
        <div className="space-y-4">
          <h2 className="text-2xl font-extrabold text-[var(--color-text)]">Our Foundations & Legacy</h2>
          <p className="text-xs md:text-sm text-[var(--color-text-muted)] leading-relaxed">
            Christ Apostolic Church (CAC) is the first Pentecostal church in Nigeria, tracing its origins directly to the revival of 1918 under the legendary Apostle Joseph Ayo Babalola. What began as a spiritual prayer fellowship rapidly ignited a nationwide revival characterized by signs, wonders, and healing.
          </p>
          <p className="text-xs md:text-sm text-[var(--color-text-muted)] leading-relaxed">
            For nearly a century, our assembly has stood firm on the pillars of fervent prayers, deep scripture exposure, and local welfare, empowering generation after generation of believers.
          </p>
        </div>
        <div className="rounded-3xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 h-64 flex items-center justify-center relative overflow-hidden group">
          <div className="absolute inset-0 bg-gradient-to-br from-gold-500/10 to-transparent group-hover:scale-105 transition-transform duration-500" />
          <span className="text-6xl group-hover:rotate-6 transition-transform">🏛️</span>
        </div>
      </div>

      {/* Mission / Vision Cards */}
      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { title: "Our Mission", text: "To preach the gospel of Jesus Christ to all nations, establishing robust assemblies anchored in fervent prayer and sound biblical teaching.", icon: "🎯" },
          { title: "Our Vision", text: "To raise a generation of purpose-driven, Spirit-filled believers who stand as moral beacons and active stewards in local communities.", icon: "✨" },
          { title: "Core Values", text: "Fervent Prayer, Spiritual Integrity, Accountability, Community Care, and Generous Welfare Support for all fellowship branches.", icon: "🛡️" },
        ].map((v, i) => (
          <div key={i} className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 flex flex-col gap-3 hover:border-gold-500/40 transition-colors">
            <span className="text-3xl">{v.icon}</span>
            <h3 className="font-bold text-[var(--color-text)] text-base mt-2">{v.title}</h3>
            <p className="text-xs text-[var(--color-text-muted)] leading-relaxed">{v.text}</p>
          </div>
        ))}
      </div>

      {/* Leadership Grid */}
      <div className="max-w-5xl mx-auto flex flex-col gap-8 border-t border-[var(--color-border)] pt-12 w-full">
        <div className="text-center md:text-left">
          <h2 className="text-2xl font-extrabold text-[var(--color-text)]">Fellowship Pastoral Leadership</h2>
          <p className="text-xs text-[var(--color-text-muted)] mt-1">Dedicated shepherds guiding our congregation's spiritual growth.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {staff.map((s) => (
            <div key={s.id} className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 flex items-center gap-4 group hover:border-gold-500/20 transition-all">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-gold-400 to-gold-600 text-navy-950 flex items-center justify-center font-extrabold text-xl group-hover:scale-105 transition-transform shadow-gold">
                {s.initials}
              </div>
              <div className="min-w-0">
                <h4 className="font-bold text-[var(--color-text)] text-sm truncate">{s.name}</h4>
                <p className="text-xs text-[var(--color-text-muted)] truncate capitalize mt-0.5">{s.occupation}</p>
                <span className="inline-block text-[9px] font-bold uppercase px-2 py-0.5 rounded bg-gold-500/10 text-[var(--color-gold)] mt-2">
                  {s.role}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
