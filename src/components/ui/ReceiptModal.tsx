"use client";
import Modal from "./Modal";
import Button from "./Button";
import type { Contribution } from "@/types";
import { formatNaira } from "@/lib/utils/currency";
import { formatDate } from "@/lib/utils/date";
import { siteConfig } from "@/config/site";

interface ReceiptModalProps {
  open: boolean;
  onClose: () => void;
  contribution: Contribution | null;
}

export default function ReceiptModal({ open, onClose, contribution }: ReceiptModalProps) {
  if (!contribution) return null;

  function handlePrint() {
    window.print();
  }

  return (
    <Modal open={open} onClose={onClose} title="Contribution Receipt" maxWidth="sm">
      <div className="p-6">
        {/* Receipt card */}
        <div id="receipt-content" className="border-2 border-dashed border-[var(--color-border)] rounded-2xl p-6 mb-4 print-receipt">
          {/* Header */}
          <div className="text-center mb-5">
            <div className="w-12 h-12 rounded-full bg-navy-900 flex items-center justify-center text-gold-400 font-bold text-xl mx-auto mb-2">✝</div>
            <h3 className="font-bold text-lg text-[var(--color-text)]">{siteConfig.name}</h3>
            <p className="text-xs text-[var(--color-text-muted)]">{siteConfig.churchAddress}</p>
            <div className="mt-2 h-0.5 bg-gradient-to-r from-transparent via-gold-500 to-transparent" />
          </div>

          {/* Receipt title */}
          <div className="text-center mb-4">
            <span className="badge badge-success text-sm font-bold px-4 py-1">OFFICIAL RECEIPT</span>
          </div>

          {/* Details */}
          <div className="space-y-3 text-sm">
            {[
              { label: "Receipt No.",      value: contribution.reference },
              { label: "Date",             value: formatDate(contribution.date) },
              { label: "Member Name",      value: contribution.userName },
              { label: "Type",             value: contribution.typeLabel },
              { label: "Amount",           value: formatNaira(contribution.amount), highlight: true },
              { label: "Status",           value: contribution.verified ? "Verified ✓" : "Pending" },
            ].map(row => (
              <div key={row.label} className="flex justify-between items-center py-1.5 border-b border-[var(--color-border-muted)]">
                <span className="text-[var(--color-text-muted)] font-medium">{row.label}</span>
                <span className={row.highlight
                  ? "font-bold text-lg text-gold-600"
                  : "font-semibold text-[var(--color-text)]"
                }>{row.value}</span>
              </div>
            ))}
          </div>

          {/* Footer */}
          <div className="mt-5 text-center">
            <p className="text-xs text-[var(--color-text-muted)]">Thank you for your faithfulness to God&apos;s work.</p>
            <p className="text-xs text-[var(--color-text-subtle)] mt-1">&quot;Bring the whole tithe into the storehouse&quot; — Malachi 3:10</p>
          </div>
        </div>

        <div className="flex gap-3">
          <Button variant="outline" fullWidth onClick={onClose}>Close</Button>
          <Button variant="primary" fullWidth onClick={handlePrint}>🖨️ Print Receipt</Button>
        </div>
      </div>
    </Modal>
  );
}
