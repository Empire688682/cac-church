"use client";
import React, { useState } from "react";
import { contributionTypes } from "@/config/site";
import { formatNaira, generateRef } from "@/lib/utils/currency";
import type { Contribution } from "@/types";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import ReceiptModal from "@/components/ui/ReceiptModal";

export default function GivePage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [amount, setAmount] = useState("");
  const [contribType, setContribType] = useState<keyof typeof contributionTypes>("tithe");
  const [notes, setNotes] = useState("");

  const [loading, setLoading] = useState(false);
  const [receipt, setReceipt] = useState<Contribution | null>(null);
  const [receiptOpen, setReceiptOpen] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const parsedAmount = parseFloat(amount);
    if (isNaN(parsedAmount) || parsedAmount <= 0) return;

    setLoading(true);

    setTimeout(() => {
      const generatedContribution: Contribution = {
        id: `c-give-${Date.now()}`,
        userId: "guest-user",
        userName: name || "Anonymous Donor",
        type: contribType,
        typeLabel: contributionTypes[contribType].label,
        amount: parsedAmount,
        date: new Date().toISOString().split("T")[0],
        reference: generateRef(),
        notes: notes || undefined,
        verified: true,
        group: "youth",
      };

      setReceipt(generatedContribution);
      setReceiptOpen(true);

      // Reset
      setName("");
      setEmail("");
      setAmount("");
      setNotes("");
      setLoading(false);
    }, 1500);
  };

  return (
    <div className="bg-[var(--navy-950)] text-white min-h-screen py-16 px-4 md:px-8 flex flex-col gap-12 animate-fade-in-up">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto flex flex-col gap-4">
        <span className="text-xs font-bold uppercase tracking-widest text-gold-500">Secure Giving</span>
        <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight">Support God&apos;s Work</h1>
        <p className="text-sm text-white/70">
          &quot;Each of you should give what you have decided in your heart to give, not reluctantly or under compulsion, for God loves a cheerful giver.&quot; — 2 Corinthians 9:7
        </p>
      </div>

      {/* Checkout Form */}
      <div className="max-w-md mx-auto w-full bg-[var(--navy-900)] border border-white/5 p-6 rounded-3xl shadow-2xl relative">
        <h3 className="font-bold text-lg mb-4 text-white">Online Contributions Form</h3>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-[10px] font-bold text-white/50 uppercase mb-1">Your Full Name</label>
            <Input
              type="text"
              placeholder="e.g. Ngozi Chidinma"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <div>
            <label className="block text-[10px] font-bold text-white/50 uppercase mb-1">Email Address</label>
            <Input
              type="email"
              placeholder="e.g. chidinma@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-[10px] font-bold text-white/50 uppercase mb-1">Category</label>
              <select
                value={contribType}
                onChange={(e) => setContribType(e.target.value as keyof typeof contributionTypes)}
                className="w-full h-10 px-3 rounded-xl border border-white/10 bg-[var(--navy-950)] text-white text-sm font-semibold outline-none focus:border-gold-500 transition-colors"
              >
                {Object.entries(contributionTypes).map(([key, val]) => (
                  <option key={key} value={key} className="bg-[var(--navy-950)]">
                    {val.icon} {val.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[10px] font-bold text-white/50 uppercase mb-1">Amount (₦)</label>
              <Input
                type="number"
                placeholder="₦5,000"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                required
                min="100"
              />
            </div>
          </div>

          <div>
            <label className="block text-[10px] font-bold text-white/50 uppercase mb-1">Payment Notes (Optional)</label>
            <Input
              type="text"
              placeholder="e.g. Building expansion seed"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
            />
          </div>

          <Button type="submit" variant="primary" fullWidth disabled={loading}>
            {loading ? "Simulating Secure Transaction..." : "🎁 Make Secure Contribution"}
          </Button>
        </form>
      </div>

      {/* Receipt Modal */}
      <ReceiptModal
        open={receiptOpen}
        onClose={() => setReceiptOpen(false)}
        contribution={receipt}
      />
    </div>
  );
}
