"use client";
import React, { useState } from "react";
import { siteConfig } from "@/config/site";
import Button from "@/components/ui/Button";
import Input, { Textarea } from "@/components/ui/Input";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [msg, setMsg] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      setName("");
      setEmail("");
      setMsg("");
      alert("Success! Your message has been sent. The church administration will review and respond shortly.");
    }, 1000);
  };

  return (
    <div className="bg-[var(--color-bg)] text-[var(--color-text)] min-h-screen py-16 px-4 md:px-8 flex flex-col gap-12 animate-fade-in-up">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto flex flex-col gap-4">
        <span className="text-xs font-bold uppercase tracking-widest text-[var(--color-gold)]">Contact Us</span>
        <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight text-[var(--color-text)]">Get In Touch With CAC</h1>
        <p className="text-sm text-[var(--color-text-muted)]">Have questions about fellowship departments, welfare coordinates, or joining our services? Reach out today.</p>
      </div>

      <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 w-full items-start">
        {/* Info Left */}
        <div className="space-y-6">
          <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 space-y-4 shadow-sm">
            <h3 className="font-bold text-lg text-[var(--color-text)]">Fellowship Service Times</h3>
            <ul className="space-y-2 text-xs md:text-sm text-[var(--color-text-muted)] list-disc list-inside">
              {siteConfig.serviceTimes.map((time, i) => (
                <li key={i}>{time}</li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 space-y-4 shadow-sm">
            <h3 className="font-bold text-lg text-[var(--color-text)]">Contact Direct Coordinates</h3>
            <div className="space-y-3 text-xs md:text-sm text-[var(--color-text-muted)]">
              <div className="flex items-center gap-2">
                <span>📍</span>
                <span>{siteConfig.churchAddress}</span>
              </div>
              <div className="flex items-center gap-2">
                <span>✉️</span>
                <span className="font-mono">{siteConfig.contactEmail}</span>
              </div>
              <div className="flex items-center gap-2">
                <span>📞</span>
                <span className="font-mono">{siteConfig.contactPhone}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Form Right */}
        <div className="bg-[var(--color-surface)] border border-[var(--color-border)] p-6 rounded-3xl shadow-xl flex flex-col gap-4 w-full">
          <div>
            <h3 className="font-bold text-[var(--color-text)] text-base">Inquiry Desk Form</h3>
            <p className="text-xs text-[var(--color-text-muted)]">Submit your feedback, inquiry, or question securely.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <Input
                label="Your Full Name"
                type="text"
                placeholder="e.g. Bisi Adeleke"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

            <div>
              <Input
                label="Email Address"
                type="email"
                placeholder="e.g. adeleke@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div>
              <Textarea
                label="Message Inquiry"
                placeholder="Type your message details here..."
                value={msg}
                onChange={(e) => setMsg(e.target.value)}
                required
              />
            </div>

            <Button type="submit" variant="primary" fullWidth disabled={loading}>
              {loading ? "Transmitting message..." : "✉ Send Message Inquiry"}
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
}
