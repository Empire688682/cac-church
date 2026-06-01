"use client";
import React, { useState, useEffect } from "react";
import type { PortalRole } from "@/config/site";
import { portalConfig } from "@/config/site";
import { mockAttendance, getMockUserByRole } from "@/lib/mock/data";
import { formatDate } from "@/lib/utils/date";
import type { AttendanceRecord } from "@/types";
import Button from "@/components/ui/Button";
import QRModal from "@/components/ui/QRModal";

interface PageProps {
  params: Promise<{ group: string }>;
}

export default function AttendancePage({ params }: PageProps) {
  const resolvedParams = React.use(params);
  const role = resolvedParams.group as PortalRole;

  const [records, setRecords] = useState<AttendanceRecord[]>([]);
  const [qrOpen, setQrOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [qrValue, setQrValue] = useState("");

  const user = getMockUserByRole(role);

  useEffect(() => {
    // Load attendance records for this group
    const list = mockAttendance.filter((a) => a.group === role);
    setRecords(list);
  }, [role]);

  const handleLaunchQR = () => {
    // Generate standard QR payload for marking attendance
    const payload = JSON.stringify({
      user: user.id,
      name: user.name,
      group: role,
      timestamp: Date.now(),
      service: "Sunday Service",
    });
    setQrValue(payload);
    setQrOpen(true);
  };

  const handleSimulateCheckin = () => {
    setLoading(true);
    setQrOpen(false);

    setTimeout(() => {
      const newRecord: AttendanceRecord = {
        id: `a-new-${Date.now()}`,
        userId: user.id,
        date: new Date().toISOString().split("T")[0],
        serviceType: "Sunday Morning",
        checkedInAt: new Date().toISOString().split(".")[0],
        method: "QR",
        present: true,
        group: role,
      };

      setRecords((prev) => [newRecord, ...prev]);
      setLoading(false);
      alert(`Success! Checked-in successfully for Sunday Morning service.`);
    }, 1500);
  };

  const totalPresent = records.filter((r) => r.present).length;
  const totalExcused = records.filter((r) => !r.present).length;
  const attendanceRate = records.length > 0 ? Math.round((totalPresent / records.length) * 100) : 0;

  return (
    <div className="flex flex-col gap-6 animate-fade-in-up">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-[var(--color-text)]">Attendance</h1>
          <p className="text-xs text-[var(--color-text-muted)]">Mark service attendance via QR code or view past service logs.</p>
        </div>
        <Button variant="primary" onClick={handleLaunchQR} disabled={loading}>
          {loading ? "Checking in..." : "📷 Scan QR Attendance"}
        </Button>
      </div>

      {/* Stats Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          { label: "My Attendance Rate", value: `${attendanceRate}%`, desc: "Target rate: 90%+", color: "text-emerald-500", labelColor: "bg-emerald-500/10 text-emerald-500" },
          { label: "Total Present Services", value: `${totalPresent} / ${records.length}`, desc: "Services attended YTD", color: "text-blue-500", labelColor: "bg-blue-500/10 text-blue-500" },
          { label: "Total Absent Services", value: `${totalExcused}`, desc: "Unattended or online-only", color: "text-red-500", labelColor: "bg-red-500/10 text-red-500" },
        ].map((item, i) => (
          <div key={i} className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 shadow-sm">
            <span className={`inline-block text-[10px] font-bold uppercase px-2 py-0.5 rounded ${item.labelColor} mb-2`}>
              {item.label}
            </span>
            <p className={`text-2xl font-extrabold tracking-tight ${item.color}`}>{item.value}</p>
            <p className="text-[10px] text-[var(--color-text-subtle)] mt-1">{item.desc}</p>
          </div>
        ))}
      </div>

      {/* Attendance Log Table */}
      <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 flex flex-col gap-4 overflow-hidden">
        <div>
          <h3 className="font-bold text-[var(--color-text)]">Service Attendance Log</h3>
          <p className="text-xs text-[var(--color-text-muted)]">Ledger showing all check-ins for Sunday services and midweek fellowships.</p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-[var(--color-border)] text-xs text-[var(--color-text-subtle)] uppercase">
                <th className="py-2.5 font-bold">Service Type</th>
                <th className="py-2.5 font-bold">Date</th>
                <th className="py-2.5 font-bold">Checked In At</th>
                <th className="py-2.5 font-bold">Method</th>
                <th className="py-2.5 font-bold text-center">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {records.map((r) => (
                <tr key={r.id} className="hover:bg-white/5 transition-colors">
                  <td className="py-3 font-bold text-[var(--color-text)]">{r.serviceType}</td>
                  <td className="py-3 text-xs text-[var(--color-text-subtle)]">{formatDate(r.date)}</td>
                  <td className="py-3 text-xs text-[var(--color-text-muted)]">
                    {r.checkedInAt ? new Date(r.checkedInAt).toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" }) : "—"}
                  </td>
                  <td className="py-3 text-xs">
                    <span className={`px-2 py-0.5 rounded font-bold ${
                      r.method === "QR"
                        ? "bg-amber-500/10 text-amber-500 border border-amber-500/25"
                        : r.method === "Manual"
                        ? "bg-purple-500/10 text-purple-500 border border-purple-500/25"
                        : "bg-blue-500/10 text-blue-500 border border-blue-500/25"
                    }`}>
                      {r.method}
                    </span>
                  </td>
                  <td className="py-3 text-center">
                    <span className={`inline-flex items-center gap-1 text-xs font-bold ${
                      r.present ? "text-emerald-500" : "text-red-500"
                    }`}>
                      {r.present ? "● Present" : "○ Absent"}
                    </span>
                  </td>
                </tr>
              ))}
              {records.length === 0 && (
                <tr>
                  <td colSpan={5} className="py-6 text-center text-xs text-[var(--color-text-muted)]">
                    No attendance records found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* QR Code attendance modal */}
      <QRModal
        open={qrOpen}
        onClose={() => setQrOpen(false)}
        value={qrValue}
        title="Check-In Scanner"
      />

      {/* Demo Floating simulator button for QR scan completion */}
      {qrOpen && (
        <div className="fixed bottom-6 right-6 z-50 animate-bounce">
          <button
            onClick={handleSimulateCheckin}
            className="px-4 py-2 bg-emerald-500 hover:bg-emerald-600 text-white font-bold rounded-xl shadow-lg text-sm border border-white/20"
          >
            ✓ Simulate Successful QR Scan
          </button>
        </div>
      )}
    </div>
  );
}
