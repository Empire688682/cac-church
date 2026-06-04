"use client";
import React, { useState, useEffect } from "react";
import type { PortalRole } from "@/config/site";
import { portalConfig } from "@/config/site";
import { mockEvents } from "@/lib/mock/data";
import { formatDate } from "@/lib/utils/date";
import type { ChurchEvent } from "@/types";
import Button from "@/components/ui/Button";

interface PageProps {
  params: Promise<{ group: string }>;
}

export default function EventsPage({ params }: PageProps) {
  const resolvedParams = React.use(params);
  const role = resolvedParams.group as PortalRole;

  const [events, setEvents] = useState<ChurchEvent[]>([]);

  useEffect(() => {
    async function load() {
      const list = mockEvents.filter(
        (e) => e.targetGroups === "all" || (Array.isArray(e.targetGroups) && e.targetGroups.includes(role))
      );

      try {
        const res = await fetch("/api/content/feed");
        if (res.ok) {
          const data = await res.json();
          const dynamicEvents: ChurchEvent[] = (data.feed ?? [])
            .filter((c: any) => c.type === "event")
            .map((c: any) => {
              const eventDateStr = c.scheduledFor || c.publishDate || new Date().toISOString();
              let eventTime = "6:00 PM";
              try {
                eventTime = new Date(eventDateStr).toLocaleTimeString("en-US", {
                  hour: "numeric",
                  minute: "2-digit",
                  hour12: true,
                });
              } catch {}

              return {
                id: c.id,
                title: c.title,
                description: c.body,
                date: eventDateStr,
                endDate: eventDateStr,
                time: eventTime,
                venue: "CAC Main Auditorium",
                category: "Special Fellowship",
                targetGroups: c.targetType === "all" ? "all" : [role],
                rsvpCount: 0,
                maxAttendees: 150,
                isRsvped: false,
              };
            });

          setEvents([...dynamicEvents, ...list]);
          return;
        }
      } catch {
        // fallback
      }
      setEvents(list);
    }
    load();
  }, [role]);

  const handleToggleRsvp = (id: string) => {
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
    <div className="flex flex-col gap-6 animate-fade-in-up">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-extrabold text-[var(--color-text)]">Upcoming Events</h1>
        <p className="text-xs text-[var(--color-text-muted)]">Register, RSVP, and plan ahead for upcoming fellowships, retreats, and special events.</p>
      </div>

      {/* Events Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {events.map((event) => {
          const eventDate = new Date(event.date);
          return (
            <div
              key={event.id}
              className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col group"
            >
              {/* Header colored banner */}
              <div className="h-2 bg-gradient-to-r from-gold-500 to-amber-600" />

              <div className="p-5 flex flex-col flex-1 gap-4">
                {/* Date & Title */}
                <div className="flex gap-3 items-start">
                  <div className="flex flex-col items-center justify-center w-12 h-12 rounded-xl bg-gold-500 text-navy-950 font-bold text-center shrink-0">
                    <span className="text-[10px] uppercase font-bold leading-none">
                      {eventDate.toLocaleString("en-US", { month: "short" })}
                    </span>
                    <span className="text-lg font-extrabold leading-none mt-0.5">
                      {eventDate.getDate()}
                    </span>
                  </div>

                  <div className="min-w-0">
                    <span className="inline-block text-[9px] font-extrabold uppercase px-1.5 py-0.5 rounded bg-white/5 border border-white/5 text-[var(--color-text-subtle)] mb-1">
                      {event.category}
                    </span>
                    <h3 className="font-bold text-sm text-[var(--color-text)] leading-snug truncate group-hover:text-gold-500 transition-colors">
                      {event.title}
                    </h3>
                  </div>
                </div>

                <p className="text-xs text-[var(--color-text-muted)] leading-relaxed line-clamp-3 flex-1">
                  {event.description}
                </p>

                {/* Event Metadata details */}
                <div className="space-y-1.5 text-xs text-[var(--color-text-subtle)] bg-white/5 border border-white/5 rounded-xl p-3">
                  <div className="flex items-center gap-2">
                    <span>🕒</span>
                    <span className="font-medium">{event.time}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span>📍</span>
                    <span className="font-medium truncate">{event.venue}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span>👥</span>
                    <span className="font-medium">
                      {event.rsvpCount} Attending
                    </span>
                  </div>
                </div>

                {/* Action button */}
                <Button
                  variant={event.isRsvped ? "outline" : "primary"}
                  fullWidth
                  onClick={() => handleToggleRsvp(event.id)}
                >
                  {event.isRsvped ? "✓ RSVP Confirmed" : "Register / RSVP"}
                </Button>
              </div>
            </div>
          );
        })}
        {events.length === 0 && (
          <div className="col-span-full py-12 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] text-center text-xs text-[var(--color-text-muted)]">
            No upcoming events scheduled.
          </div>
        )}
      </div>
    </div>
  );
}
