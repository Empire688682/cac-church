"use client";
import React, { useState, useEffect } from "react";
import { mockEvents } from "@/lib/mock/data";
import type { ChurchEvent } from "@/types";
import Button from "@/components/ui/Button";

export default function PublicEventsPage() {
  const [events, setEvents] = useState<ChurchEvent[]>([]);

  useEffect(() => {
    setEvents(mockEvents);
  }, []);

  const handleRsvp = (id: string) => {
    setEvents((prev) =>
      prev.map((e) => {
        if (e.id === id) {
          const active = !e.isRsvped;
          return {
            ...e,
            isRsvped: active,
            rsvpCount: active ? e.rsvpCount + 1 : e.rsvpCount - 1,
          };
        }
        return e;
      })
    );
  };

  return (
    <div className="bg-[var(--color-bg)] text-[var(--color-text)] min-h-screen py-16 px-4 md:px-8 flex flex-col gap-12 animate-fade-in-up">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto flex flex-col gap-4">
        <span className="text-xs font-bold uppercase tracking-widest text-[var(--color-gold)]">Upcoming Programs</span>
        <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight text-[var(--color-text)]">Calendar of Fellowships</h1>
        <p className="text-sm text-[var(--color-text-muted)]">Join us in praise, prayer, and fellowship across our weekly services, departmental conferences, and outreaches.</p>
      </div>

      {/* Events Grid */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full">
        {events.map((event) => {
          const evDate = new Date(event.date);
          return (
            <div
              key={event.id}
              className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] overflow-hidden flex flex-col hover:border-[var(--color-gold)]/40 transition-all group shadow-sm hover:shadow-md"
            >
              <div className="h-1.5 bg-gradient-to-r from-gold-500 to-amber-600" />

              <div className="p-5 flex flex-col flex-1 gap-4">
                {/* Date & Category */}
                <div className="flex gap-3 items-start">
                  <div className="flex flex-col items-center justify-center w-12 h-12 bg-gradient-to-br from-gold-400 to-gold-600 text-navy-950 font-bold text-center rounded-xl shrink-0 shadow-gold">
                    <span className="text-[10px] uppercase font-bold leading-none">
                      {evDate.toLocaleString("en-US", { month: "short" })}
                    </span>
                    <span className="text-lg font-extrabold leading-none mt-0.5">
                      {evDate.getDate()}
                    </span>
                  </div>

                  <div className="min-w-0">
                    <span className="inline-block text-[9px] font-extrabold uppercase px-1.5 py-0.5 rounded bg-[var(--color-bg-alt)] border border-[var(--color-border)] text-[var(--color-text-muted)] mb-1">
                      {event.category}
                    </span>
                    <h3 className="font-bold text-sm text-[var(--color-text)] truncate group-hover:text-[var(--color-gold)] transition-colors leading-tight">
                      {event.title}
                    </h3>
                  </div>
                </div>

                <p className="text-xs text-[var(--color-text-muted)] leading-relaxed line-clamp-3 flex-1">
                  {event.description}
                </p>

                {/* Metadata cards */}
                <div className="space-y-1.5 text-xs text-[var(--color-text-muted)] bg-[var(--color-bg-alt)] p-3 rounded-xl border border-[var(--color-border)]">
                  <div className="flex items-center gap-2">
                    <span>🕒 Time:</span>
                    <span className="font-medium text-[var(--color-text)]">{event.time}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span>📍 Venue:</span>
                    <span className="font-medium text-[var(--color-text)] truncate">{event.venue}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span>👥 RSVP:</span>
                    <span className="font-medium text-[var(--color-text)]">{event.rsvpCount} reserved</span>
                  </div>
                </div>

                {/* RSVP Trigger */}
                <Button
                  variant={event.isRsvped ? "outline" : "primary"}
                  fullWidth
                  onClick={() => handleRsvp(event.id)}
                >
                  {event.isRsvped ? "✓ Registered Successfully" : "Register / RSVP"}
                </Button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
