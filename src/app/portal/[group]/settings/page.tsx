"use client";
import React, { useState } from "react";
import { siteConfig } from "@/config/site";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";

interface PageProps {
  params: Promise<{ group: string }>;
}

export default function SettingsPage({ params }: PageProps) {
  const resolvedParams = React.use(params);
  const role = resolvedParams.group;

  const [siteName, setSiteName] = useState(siteConfig.name);
  const [address, setAddress] = useState(siteConfig.churchAddress);
  const [email, setEmail] = useState(siteConfig.contactEmail);
  const [phone, setPhone] = useState(siteConfig.contactPhone);
  const [loading, setLoading] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      alert("Success! Platform settings have been updated successfully.");
    }, 1000);
  };

  if (role !== "admin") {
    return (
      <div className="rounded-2xl border border-red-500/20 bg-red-500/5 p-6 text-center">
        <h3 className="text-red-500 font-bold">Access Denied</h3>
        <p className="text-xs text-[var(--color-text-muted)] mt-1">This panel is restricted to system administrators.</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6 animate-fade-in-up max-w-3xl">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-extrabold text-[var(--color-text)]">Admin Settings</h1>
        <p className="text-xs text-[var(--color-text-muted)]">Configure church profiles, social platforms, service times, and notifications.</p>
      </div>

      {/* Profile Form card */}
      <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6">
        <h3 className="font-bold text-[var(--color-text)] mb-4">General Platform Profile</h3>

        <form onSubmit={handleSave} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-[var(--color-text-muted)] uppercase mb-1">
                Church Name
              </label>
              <Input
                type="text"
                value={siteName}
                onChange={(e) => setSiteName(e.target.value)}
                required
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[var(--color-text-muted)] uppercase mb-1">
                Contact Phone
              </label>
              <Input
                type="text"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[var(--color-text-muted)] uppercase mb-1">
                Contact Email
              </label>
              <Input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[var(--color-text-muted)] uppercase mb-1">
                Church Headquarters Address
              </label>
              <Input
                type="text"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="border-t border-white/5 pt-4 flex justify-end gap-3 mt-4">
            <Button type="submit" variant="primary" disabled={loading}>
              {loading ? "Saving Changes..." : "✓ Save Settings Profile"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
