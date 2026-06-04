import React from "react";
import { cn } from "@/lib/utils/cn";
import Link from "next/link";
import { redirect } from "next/navigation";
import type { PortalRole } from "@/config/site";
import { portalConfig, contributionTypes } from "@/config/site";
import {
  getMockUserByRole,
  getDashboardStats,
  monthlyContributions,
  weeklyAttendance,
  mockAnnouncements,
  mockEvents,
  mockContributions,
} from "@/lib/mock/data";
import { formatNaira } from "@/lib/utils/currency";
import { formatDate } from "@/lib/utils/date";
import { requirePortalAccess } from "@/lib/auth/guards";
import DashboardCharts from "@/components/ui/DashboardCharts";

interface PageProps {
  params: Promise<{ group: string }>;
}

export default async function PortalDashboardPage({ params }: PageProps) {
  const { group } = await params;
  const role = group as PortalRole;

  // Verify group is valid
  if (!portalConfig[role]) {
    redirect("/portal/youth");
  }

  // Authorize / fetch mock session
  await requirePortalAccess(role);

  const user = getMockUserByRole(role);
  const stats = getDashboardStats(role);
  const cfg = portalConfig[role];

  // Filter announcements & events for this specific group or "all"
  const groupAnnouncements = mockAnnouncements.filter(
    (a) => a.targetGroups === "all" || (Array.isArray(a.targetGroups) && a.targetGroups.includes(role))
  );

  const groupEvents = mockEvents.filter(
    (e) => e.targetGroups === "all" || (Array.isArray(e.targetGroups) && e.targetGroups.includes(role))
  );

  // Filter contributions by this group
  const groupContributionsList = mockContributions
    .filter((c) => c.group === role)
    .slice(0, 4);

  // Chart data
  const contributionChartData = monthlyContributions.map((m) => ({
    label: m.month,
    value: Math.floor(m.amount * (role === "admin" ? 12 : role === "executives" ? 8 : role === "fathers" ? 5 : role === "mothers" ? 4 : 2)),
  }));

  const attendanceChartData = weeklyAttendance.map((w) => ({
    label: w.week,
    value: w.percentage,
  }));

  return (
    <div className="flex flex-col gap-6 animate-fade-in-up">
      {/* Welcome Banner */}
      <div
        className="relative rounded-3xl p-6 md:p-8 overflow-hidden text-white border border-white/10"
        style={{
          background: `linear-gradient(135deg, ${cfg.bgFrom} 0%, ${cfg.bgTo} 100%)`,
        }}
      >
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-2xl translate-x-20 -translate-y-20 pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-white/20 text-white backdrop-blur-md mb-3 border border-white/10">
              {cfg.emoji} {cfg.label} Fellowship
            </span>
            <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight">
              Shalom, {user.name}!
            </h1>
            <p className="text-white/80 text-sm mt-1 max-w-xl">
              &quot;Commit your actions to the Lord, and your plans will succeed.&quot; — Proverbs 16:3. Welcome back to your dashboard.
            </p>
          </div>
          <div className="flex flex-wrap gap-2 shrink-0">
            <Link
              href={`/portal/${role}/contributions`}
              className="px-4 py-2 bg-white text-navy-950 font-bold rounded-xl hover:bg-gold-100 transition-colors text-sm"
            >
              Give Online
            </Link>
            <Link
              href={`/portal/${role}/attendance`}
              className="px-4 py-2 bg-black/25 text-white border border-white/20 font-bold rounded-xl hover:bg-black/35 transition-colors text-sm"
            >
              QR Check-in
            </Link>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          {
            label: "Monthly Giving",
            value: formatNaira(stats.thisMonthContribution),
            desc: "This month's contributions",
            icon: "💳",
            color: "text-emerald-500",
          },
          {
            label: "Total Contributed",
            value: formatNaira(stats.totalContributed),
            desc: "Year-to-date total",
            icon: "📈",
            color: "text-amber-500",
          },
          {
            label: "Attendance Rate",
            value: `${stats.attendanceRate}%`,
            desc: "Average attendance (12 wks)",
            icon: "✓",
            color: "text-blue-500",
          },
          {
            label: "Events Attended",
            value: stats.eventsAttended,
            desc: "YTD fellowship events",
            icon: "🎉",
            color: "text-purple-500",
          },
        ].map((stat, i) => (
          <div
            key={i}
            className="rounded-2xl p-5 border border-[var(--color-border)] bg-[var(--color-surface)] shadow-sm hover:shadow-md transition-all group flex items-start gap-4"
          >
            <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-lg shrink-0 group-hover:scale-110 transition-transform">
              {stat.icon}
            </div>
            <div className="min-w-0">
              <span className="text-xs font-semibold text-[var(--color-text-muted)] uppercase tracking-wider block">
                {stat.label}
              </span>
              <span className="text-xl md:text-2xl font-bold text-[var(--color-text)] block mt-0.5 tracking-tight">
                {stat.value}
              </span>
              <span className="text-xs text-[var(--color-text-subtle)] truncate block mt-0.5">
                {stat.desc}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Contributions Chart */}
        <div className="xl:col-span-2 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-bold text-[var(--color-text)]">Contribution History</h3>
              <p className="text-xs text-[var(--color-text-muted)]">Monthly breakdown of your giving</p>
            </div>
            <span className="text-xs font-bold px-2.5 py-1 rounded bg-emerald-500/10 text-emerald-500">
              Active YTD
            </span>
          </div>
          {/* DashboardCharts is a client component — it owns the formatter functions */}
          <DashboardCharts
            contributionData={contributionChartData}
            attendanceData={attendanceChartData}
            roleColor={cfg.color}
          />
        </div>

        {/* Quick Actions & Attendance Rate */}
        <div className="flex flex-col gap-6">
          {/* Quick Actions */}
          <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5">
            <h3 className="font-bold text-[var(--color-text)] mb-3">Quick Actions</h3>
            <div className="grid grid-cols-2 gap-2">
              {[
                { label: "Pay Tithe", href: `/portal/${role}/contributions`, icon: "🙏", bg: "bg-amber-500/10 text-amber-500 border-amber-500/25" },
                { label: "Check-in", href: `/portal/${role}/attendance`, icon: "📱", bg: "bg-blue-500/10 text-blue-500 border-blue-500/25" },
                { label: "Prayer", href: `/prayer`, icon: "🔥", bg: "bg-red-500/10 text-red-500 border-red-500/25" },
                { label: "Welfare", href: `/portal/${role}/welfare`, icon: "❤️", bg: "bg-pink-500/10 text-pink-500 border-pink-500/25" },
              ].map((act, i) => (
                <Link
                  key={i}
                  href={act.href}
                  className={`flex flex-col items-center justify-center p-4 rounded-xl border text-center transition-all hover:scale-[1.02] active:scale-95 ${act.bg}`}
                >
                  <span className="text-2xl mb-1">{act.icon}</span>
                  <span className="text-xs font-semibold">{act.label}</span>
                </Link>
              ))}
            </div>
          </div>

          {/* Weekly Attendance Rate — rendered inside DashboardCharts above */}
          <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 flex flex-col gap-3">
            <div>
              <h3 className="font-bold text-[var(--color-text)]">Recent Attendance</h3>
              <p className="text-xs text-[var(--color-text-muted)]">Weekly attendance rate over the last 12 weeks</p>
            </div>
            <DashboardCharts
              contributionData={[]}
              attendanceData={attendanceChartData}
              roleColor={cfg.color}
            />
          </div>
        </div>
      </div>

      {/* Main Content Info Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Announcements */}
        <div className="lg:col-span-2 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-bold text-[var(--color-text)]">Announcements</h3>
              <p className="text-xs text-[var(--color-text-muted)]">Recent updates and announcements for you</p>
            </div>
            <Link
              href={`/portal/${role}/announcements`}
              className="text-xs font-bold text-gold-500 hover:text-gold-400 transition-colors"
            >
              View All →
            </Link>
          </div>

          <div className="flex flex-col gap-3 divide-y divide-white/5">
            {groupAnnouncements.slice(0, 3).map((ann, i) => (
              <div key={ann.id} className={cn("pt-3 flex gap-3 items-start", i === 0 && "pt-0 border-none")}>
                <div className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-sm shrink-0">
                  📢
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className={`text-[10px] font-bold uppercase px-1.5 py-0.5 rounded ${
                      ann.priority === "urgent"
                        ? "bg-red-500/10 text-red-500 border border-red-500/25 animate-pulse"
                        : ann.priority === "high"
                        ? "bg-amber-500/10 text-amber-500 border border-amber-500/25"
                        : "bg-blue-500/10 text-blue-500 border border-blue-500/25"
                    }`}>
                      {ann.priority}
                    </span>
                    <span className="text-[10px] text-[var(--color-text-subtle)]">{formatDate(ann.publishedAt)}</span>
                  </div>
                  <h4 className="text-sm font-bold text-[var(--color-text)] mt-1 truncate">{ann.title}</h4>
                  <p className="text-xs text-[var(--color-text-muted)] mt-0.5 line-clamp-2 leading-relaxed">{ann.body}</p>
                </div>
              </div>
            ))}
            {groupAnnouncements.length === 0 && (
              <p className="text-xs text-[var(--color-text-muted)] text-center py-6">No active announcements</p>
            )}
          </div>
        </div>

        {/* Upcoming Events */}
        <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-bold text-[var(--color-text)]">Upcoming Events</h3>
              <p className="text-xs text-[var(--color-text-muted)]">Mark your calendar for these fellowships</p>
            </div>
            <Link
              href={`/portal/${role}/events`}
              className="text-xs font-bold text-gold-500 hover:text-gold-400 transition-colors"
            >
              See All →
            </Link>
          </div>

          <div className="flex flex-col gap-3">
            {groupEvents.slice(0, 3).map((event) => (
              <div key={event.id} className="p-3 rounded-xl bg-white/5 border border-white/5 hover:border-white/10 transition-colors flex items-start gap-3">
                <div className="flex flex-col items-center justify-center w-10 h-10 rounded-lg bg-gold-500 text-navy-950 text-center shrink-0">
                  <span className="text-[10px] uppercase font-bold leading-none">
                    {new Date(event.date).toLocaleString("en-US", { month: "short" })}
                  </span>
                  <span className="text-sm font-extrabold leading-none mt-0.5">
                    {new Date(event.date).getDate()}
                  </span>
                </div>
                <div className="min-w-0 flex-1">
                  <h4 className="text-xs font-bold text-[var(--color-text)] truncate">{event.title}</h4>
                  <p className="text-[10px] text-[var(--color-text-muted)] mt-0.5 truncate">{event.venue}</p>
                  <p className="text-[9px] font-bold text-gold-400 mt-1">{event.time}</p>
                </div>
              </div>
            ))}
            {groupEvents.length === 0 && (
              <p className="text-xs text-[var(--color-text-muted)] text-center py-6">No upcoming events scheduled</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
