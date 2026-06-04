"use client";
import React, { useState, useEffect } from "react";
import { mockSermons } from "@/lib/mock/data";
import type { Sermon } from "@/types";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";

export default function PublicSermonsPage() {
  const [sermons, setSermons] = useState<Sermon[]>([]);
  const [search, setSearch] = useState("");
  const [activeSermon, setActiveSermon] = useState<Sermon | null>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    setSermons(mockSermons);
  }, []);

  const handlePlay = (s: Sermon) => {
    setActiveSermon(s);
    setPlaying(true);
  };

  const filtered = sermons.filter(
    (s) =>
      s.title.toLowerCase().includes(search.toLowerCase()) ||
      s.preacher.toLowerCase().includes(search.toLowerCase()) ||
      s.topic.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="bg-[var(--color-bg)] text-[var(--color-text)] min-h-screen py-16 px-4 md:px-8 flex flex-col gap-12 animate-fade-in-up">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto flex flex-col gap-4">
        <span className="text-xs font-bold uppercase tracking-widest text-[var(--color-gold)]">Audio Sermons</span>
        <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight text-[var(--color-text)]">Browse Past Teachings</h1>
        <p className="text-sm text-[var(--color-text-muted)]">Listen to high-quality audio recordings, scriptures readings, and spirit-filled messages anytime, anywhere.</p>
      </div>

      {/* Search Filter bar */}
      <div className="max-w-md mx-auto w-full">
        <Input
          type="text"
          placeholder="Search sermons by speaker, topic, keyword..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Sermons Grid */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full">
        {filtered.map((s) => (
          <div
            key={s.id}
            className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 flex flex-col gap-4 group hover:border-[var(--color-gold)]/20 transition-all shadow-sm hover:shadow-md"
          >
            {/* Visual Thumbnail */}
            <div className="relative rounded-xl h-44 bg-gradient-to-br from-[var(--color-bg-alt)] to-[var(--color-surface)] flex items-center justify-center border border-[var(--color-border)] overflow-hidden shrink-0">
              <span className="text-4xl group-hover:scale-110 transition-transform select-none">🎙️</span>
              <div className="absolute top-2 right-2 px-2 py-0.5 bg-black/60 rounded text-[10px] font-bold text-white">
                {s.duration}
              </div>
            </div>

            <div className="flex-1 flex flex-col gap-2">
              <div className="flex items-center gap-1.5 flex-wrap">
                <span className="inline-block text-[9px] font-extrabold uppercase px-1.5 py-0.5 rounded bg-gold-500/10 text-[var(--color-gold)] border border-gold-500/25">
                  {s.topic}
                </span>
                <span className="text-[10px] text-[var(--color-text-muted)]">{s.date}</span>
              </div>

              <div>
                <h3 className="font-bold text-sm leading-snug text-[var(--color-text)] line-clamp-1 group-hover:text-[var(--color-gold)] transition-colors">
                  {s.title}
                </h3>
                <p className="text-xs font-semibold text-[var(--color-text-muted)] mt-0.5">{s.preacher}</p>
              </div>

              <p className="text-xs text-[var(--color-text-muted)] line-clamp-2 leading-relaxed flex-1">
                {s.description}
              </p>

              <div className="text-[10px] text-[var(--color-text-muted)] border-t border-[var(--color-border)] pt-2 mt-1 truncate">
                📖 {s.scriptureRef}
              </div>
            </div>

            <Button variant="outline" fullWidth onClick={() => handlePlay(s)}>
              Play Sermon 🎧
            </Button>
          </div>
        ))}
      </div>

      {/* Integrated Sticky Player */}
      {activeSermon && (
        <div className="fixed bottom-0 left-0 right-0 z-40 bg-slate-950/95 border-t border-white/10 p-4 flex flex-col md:flex-row md:items-center justify-between gap-4 backdrop-blur-lg text-white">
          <div className="flex items-center gap-3">
            <span className="text-2xl">🎵</span>
            <div className="min-w-0">
              <h4 className="text-xs font-bold truncate">{activeSermon.title}</h4>
              <p className="text-[10px] text-white/50 truncate mt-0.5">{activeSermon.preacher}</p>
            </div>
          </div>

          <div className="flex items-center gap-4 max-w-md w-full mx-auto justify-center">
            <button
              onClick={() => setPlaying(!playing)}
              className="w-8 h-8 rounded-full bg-gold-500 text-navy-950 font-bold flex items-center justify-center hover:bg-gold-400 transition-transform scale-105 active:scale-95 shrink-0"
            >
              {playing ? "⏸" : "▶"}
            </button>
            <div className="flex-1 h-1 bg-white/10 rounded-full overflow-hidden relative">
              <div className="absolute left-0 top-0 bottom-0 bg-gold-500 rounded-full transition-all duration-300 w-1/3" />
            </div>
            <span className="text-[10px] text-white/50 font-mono shrink-0">{activeSermon.duration}</span>
          </div>

          <button
            onClick={() => setActiveSermon(null)}
            className="text-xs font-bold text-white/40 hover:text-white shrink-0"
          >
            ✕ Close Player
          </button>
        </div>
      )}
    </div>
  );
}
