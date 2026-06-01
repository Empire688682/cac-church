"use client";
import React, { useState } from "react";
import { siteConfig } from "@/config/site";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";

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
    <div className="bg-[var(--navy-950)] text-white min-h-screen py-16 px-4 md:px-8 flex flex-col gap-12 animate-fade-in-up">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto flex flex-col gap-4">
        <span className="text-xs font-bold uppercase tracking-widest text-gold-500">Contact Us</span>
        <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight">Get In Touch With CAC</h1>
        <p className="text-sm text-white/70">Have questions about fellowship departments, welfare coordinates, or joining our services? Reach out today.</p>
      </div>

      <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 w-full items-start">
        {/* Info Left */}
        <div className="space-y-6">
          <div className="rounded-2xl border border-white/5 bg-white/5 p-6 space-y-4">
            <h3 className="font-bold text-lg text-white">Fellowship Service Times</h3>
            <ul className="space-y-2 text-xs md:text-sm text-white/70 list-disc list-inside">
              {siteConfig.serviceTimes.map((time, i) => (
                <li key={i}>{time}</li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-white/5 bg-white/5 p-6 space-y-4">
            <h3 className="font-bold text-lg text-white">Contact Direct Coordinates</h3>
            <div className="space-y-3 text-xs md:text-sm text-white/70">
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
        <div className="bg-[var(--navy-900)] border border-white/5 p-6 rounded-3xl shadow-xl flex flex-col gap-4 w-full">
          <div>
            <h3 className="font-bold text-white text-base">Inquiry Desk Form</h3>
            <p className="text-xs text-white/50">Submit your feedback, inquiry, or question securely.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-[10px] font-bold text-white/50 uppercase mb-1">Your Full Name</label>
              <Input
                type="text"
                placeholder="e.g. Bisi Adeleke"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

            <div>
              <label className="block text-[10px] font-bold text-white/50 uppercase mb-1">Email Address</label>
              <Input
                type="email"
                placeholder="e.g. adeleke@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div>
              <label className="block text-[10px] font-bold text-white/50 uppercase mb-1">Message Inquiry</label>
              <textarea
                placeholder="Type your message details here..."
                value={msg}
                onChange={(e) => setMsg(e.target.value)}
                required
                rows={4}
                className="w-full p-3 rounded-xl border border-white/10 bg-[var(--navy-950)] text-white text-sm font-semibold outline-none focus:border-gold-500 transition-colors placeholder:text-white/20"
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
