"use client";
import React, { useState, useEffect } from "react";
import type { PortalRole } from "@/config/site";
import { mockSermons } from "@/lib/mock/data";
import type { Sermon } from "@/types";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";

interface PageProps {
  params: Promise<{ group: string }>;
}

export default function SermonsPage({ params }: PageProps) {
  const resolvedParams = React.use(params);
  const role = resolvedParams.group as PortalRole;

  const [sermons, setSermons] = useState<Sermon[]>([]);
  const [search, setSearch] = useState("");
  const [selectedSermon, setSelectedSermon] = useState<Sermon | null>(null);

  // Audio player state
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(15); // Percentage
  const [elapsed, setElapsed] = useState(240); // 4 minutes in seconds

  useEffect(() => {
    setSermons(mockSermons);
  }, []);

  // Update progress timer mock
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isPlaying && selectedSermon) {
      interval = setInterval(() => {
        setElapsed((prev) => {
          const totalStr = selectedSermon.duration;
          const [m, s] = totalStr.split(":").map(Number);
          const totalSecs = m * 60 + s;

          if (prev >= totalSecs) {
            setIsPlaying(false);
            return 0;
          }
          const nextVal = prev + 1;
          setProgress(Math.floor((nextVal / totalSecs) * 100));
          return nextVal;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isPlaying, selectedSermon]);

  const handlePlaySermon = (sermon: Sermon) => {
    setSelectedSermon(sermon);
    setIsPlaying(true);
    setProgress(0);
    setElapsed(0);
  };

  const handleTogglePlay = () => {
    setIsPlaying((p) => !p);
  };

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  };

  const filtered = sermons.filter(
    (s) =>
      s.title.toLowerCase().includes(search.toLowerCase()) ||
      s.preacher.toLowerCase().includes(search.toLowerCase()) ||
      s.topic.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="flex flex-col gap-6 animate-fade-in-up pb-24">
      {/* Header & Search */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-[var(--color-text)]">Sermons Library</h1>
          <p className="text-xs text-[var(--color-text-muted)]">Listen to spiritual sermons, series, and teachings from our pastors.</p>
        </div>
        <div className="w-full md:w-64">
          <Input
            type="text"
            placeholder="Search by topic, speaker..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      {/* Sermons Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {filtered.map((s) => (
          <div
            key={s.id}
            className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 shadow-sm hover:shadow-md transition-all flex flex-col gap-4 group"
          >
            {/* Visual Thumbnail simulation */}
            <div className="relative rounded-xl h-40 bg-gradient-to-br from-navy-950 to-navy-800 border border-white/5 flex items-center justify-center overflow-hidden shrink-0">
              <span className="text-4xl filter grayscale group-hover:grayscale-0 transition-all select-none">🎙️</span>
              <div className="absolute top-2 right-2 px-2 py-0.5 bg-black/50 text-[10px] text-white rounded font-bold">
                {s.duration}
              </div>
            </div>

            <div className="flex-1 flex flex-col gap-2">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="inline-block text-[9px] font-extrabold uppercase px-1.5 py-0.5 rounded bg-gold-500/10 text-gold-500 border border-gold-500/25">
                  {s.topic}
                </span>
                {s.series && (
                  <span className="inline-block text-[9px] text-[var(--color-text-subtle)] truncate max-w-[120px]">
                    Series: {s.series}
                  </span>
                )}
              </div>

              <div>
                <h3 className="font-bold text-sm text-[var(--color-text)] leading-snug group-hover:text-gold-500 transition-colors line-clamp-1">
                  {s.title}
                </h3>
                <p className="text-xs font-semibold text-[var(--color-text-muted)] mt-0.5">
                  {s.preacher}
                </p>
              </div>

              <p className="text-xs text-[var(--color-text-subtle)] line-clamp-2 leading-relaxed flex-1">
                {s.description}
              </p>

              <div className="text-[10px] font-semibold text-[var(--color-text-muted)] font-mono border-t border-white/5 pt-2 mt-1">
                📖 {s.scriptureRef}
              </div>
            </div>

            <Button variant="outline" fullWidth onClick={() => handlePlaySermon(s)}>
              Listen Now 🎧
            </Button>
          </div>
        ))}
        {filtered.length === 0 && (
          <div className="col-span-full py-12 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] text-center text-xs text-[var(--color-text-muted)]">
            No sermons matched your search filters.
          </div>
        )}
      </div>

      {/* Floating Audio Player Drawer */}
      {selectedSermon && (
        <div className="fixed bottom-0 left-0 right-0 z-40 bg-slate-950/95 border-t border-white/10 text-white p-4 md:px-8 shadow-2xl backdrop-blur-lg flex flex-col md:flex-row md:items-center justify-between gap-4 animate-slide-left">
          {/* Sermon Info */}
          <div className="flex items-center gap-3 min-w-0 md:w-1/4">
            <div className="w-10 h-10 rounded-lg bg-gold-500 text-navy-950 flex items-center justify-center font-bold text-xl shrink-0">
              🎵
            </div>
            <div className="min-w-0">
              <h4 className="text-xs font-bold truncate">{selectedSermon.title}</h4>
              <p className="text-[10px] text-white/50 truncate mt-0.5">{selectedSermon.preacher}</p>
            </div>
            <button
              onClick={() => setSelectedSermon(null)}
              className="md:hidden ml-auto text-white/40 hover:text-white"
            >
              ✕
            </button>
          </div>

          {/* Player controls */}
          <div className="flex-1 flex flex-col gap-1 items-center max-w-xl mx-auto w-full">
            <div className="flex items-center gap-4">
              <button className="text-white/40 hover:text-white transition-colors" disabled>⏮</button>
              <button
                onClick={handleTogglePlay}
                className="w-8 h-8 rounded-full bg-gold-500 hover:bg-gold-400 text-navy-950 font-bold flex items-center justify-center transition-all scale-105 active:scale-95"
              >
                {isPlaying ? "⏸" : "▶"}
              </button>
              <button className="text-white/40 hover:text-white transition-colors" disabled>⏭</button>
            </div>

            <div className="flex items-center gap-2 w-full text-[10px] font-semibold text-white/50">
              <span>{formatTime(elapsed)}</span>
              <div className="flex-1 h-1 bg-white/10 rounded-full overflow-hidden relative cursor-pointer group">
                <div
                  className="absolute left-0 top-0 bottom-0 bg-gold-500 rounded-full transition-all duration-300"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <span>{selectedSermon.duration}</span>
            </div>
          </div>

          {/* Close / Action controls */}
          <div className="hidden md:flex items-center justify-end gap-3 w-1/4">
            <span className="text-[10px] font-bold text-emerald-400">⚡ Streaming High Quality</span>
            <button
              onClick={() => setSelectedSermon(null)}
              className="text-white/40 hover:text-white text-sm"
              title="Close player"
            >
              ✕ Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
