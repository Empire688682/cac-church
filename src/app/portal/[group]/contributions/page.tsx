"use client";
import React, { useState, useEffect } from "react";
import type { PortalRole } from "@/config/site";
import { portalConfig, contributionTypes } from "@/config/site";
import { formatNaira, generateRef } from "@/lib/utils/currency";
import { formatDate } from "@/lib/utils/date";
import type { Contribution, User } from "@/types";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import ReceiptModal from "@/components/ui/ReceiptModal";
import { mockUsers } from "@/lib/mock/data";

interface PageProps {
  params: Promise<{ group: string }>;
}

export default function ContributionsPage({ params }: PageProps) {
  const resolvedParams = React.use(params);
  const role = resolvedParams.group as PortalRole;
  const isAdmin = role === "admin";

  // Shared state
  const [loading, setLoading] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedContribution, setSelectedContribution] = useState<Contribution | null>(null);

  // Member-specific state
  const [myContributions, setMyContributions] = useState<Contribution[]>([]);
  const [simAmount, setSimAmount] = useState("");
  const [simTitle, setSimTitle] = useState("June Anniversary Dues");
  const [simNotes, setSimNotes] = useState("Anniversary fund support");

  // Admin-specific state
  const [allContributions, setAllContributions] = useState<any[]>([]);
  const [userSearch, setUserSearch] = useState("");
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  
  // Admin Add Form
  const [addTitle, setAddTitle] = useState("June Youth Anniversary Contribution");
  const [addAmount, setAddAmount] = useState("");
  const [addDesc, setAddDesc] = useState("Youth Department general dues");
  const [addDate, setAddDate] = useState(() => new Date().toISOString().split("T")[0]);

  // Admin Edit Form
  const [editContribution, setEditContribution] = useState<any | null>(null);
  const [editTitle, setEditTitle] = useState("");
  const [editAmount, setEditAmount] = useState("");
  const [editDesc, setEditDesc] = useState("");
  const [editDate, setEditDate] = useState("");
  const [editModalOpen, setEditModalOpen] = useState(false);

  // Fetch functions
  const fetchMyContributions = async () => {
    try {
      const res = await fetch("/api/contributions/user");
      const data = await res.json();
      if (data.contributions) {
        setMyContributions(data.contributions);
      }
    } catch (err) {
      console.error("Failed to fetch member contributions", err);
    }
  };

  const fetchAllContributions = async () => {
    try {
      const res = await fetch("/api/admin/contributions");
      const data = await res.json();
      if (data.contributions) {
        setAllContributions(data.contributions);
      }
    } catch (err) {
      console.error("Failed to fetch admin contributions", err);
    }
  };

  useEffect(() => {
    if (isAdmin) {
      fetchAllContributions();
    } else {
      fetchMyContributions();
    }
  }, [role, isAdmin]);

  // Member simulate payment
  const handleSimulatePayment = async (e: React.FormEvent) => {
    e.preventDefault();
    const parsedAmount = parseFloat(simAmount);
    if (isNaN(parsedAmount) || parsedAmount <= 0) return;

    setLoading(true);

    // Prepare simulated contribution
    const mockSessionUserIdMatch = document.cookie.match(/(?:^|; )cac_session_user_id=([^;]*)/);
    const mockSessionUserId = mockSessionUserIdMatch ? mockSessionUserIdMatch[1] : "u1";
    const activeUser = mockUsers.find(u => u.id === mockSessionUserId) || mockUsers[0];

    const tempContribution: Contribution = {
      id: `c-sim-${Date.now()}`,
      userId: activeUser.id,
      userName: activeUser.name,
      type: "anniversary",
      typeLabel: simTitle,
      amount: parsedAmount,
      date: new Date().toISOString().split("T")[0],
      reference: generateRef(),
      notes: simNotes,
      verified: true,
      group: role,
    };

    setTimeout(() => {
      setMyContributions(prev => [tempContribution, ...prev]);
      setSelectedContribution(tempContribution);
      setModalOpen(true);
      setSimAmount("");
      setSimNotes("");
      setLoading(false);
    }, 800);
  };

  // Admin Actions
  const handleAddContribution = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedUser) {
      alert("Please search and select a user first");
      return;
    }
    const amt = parseFloat(addAmount);
    if (isNaN(amt) || amt <= 0) {
      alert("Please enter a valid amount");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/contributions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId: selectedUser.id,
          amount: amt,
          title: addTitle,
          description: addDesc,
          date: addDate,
        }),
      });

      if (res.ok) {
        alert("Contribution created successfully!");
        setAddAmount("");
        setAddDesc("");
        setSelectedUser(null);
        setUserSearch("");
        fetchAllContributions();
      } else {
        const err = await res.json();
        alert(`Error: ${err.error || "Failed to create"}`);
      }
    } catch (err) {
      console.error(err);
      alert("Network error");
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateContribution = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editContribution) return;
    const amt = parseFloat(editAmount);
    if (isNaN(amt) || amt <= 0) {
      alert("Please enter a valid amount");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(`/api/contributions/${editContribution.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          amount: amt,
          title: editTitle,
          description: editDesc,
          date: editDate,
        }),
      });

      if (res.ok) {
        alert("Contribution updated successfully!");
        setEditModalOpen(false);
        setEditContribution(null);
        fetchAllContributions();
      } else {
        const err = await res.json();
        alert(`Error: ${err.error || "Failed to update"}`);
      }
    } catch (err) {
      console.error(err);
      alert("Network error");
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteContribution = async (id: string) => {
    if (!confirm("Are you sure you want to delete this contribution record? (Soft delete)")) return;

    try {
      const res = await fetch(`/api/contributions/${id}`, {
        method: "DELETE",
      });

      if (res.ok) {
        alert("Record deleted successfully!");
        fetchAllContributions();
      } else {
        const err = await res.json();
        alert(`Error: ${err.error || "Failed to delete"}`);
      }
    } catch (err) {
      console.error(err);
      alert("Network error");
    }
  };

  const startEdit = (c: any) => {
    setEditContribution(c);
    setEditTitle(c.title || c.typeLabel);
    setEditAmount(c.amount.toString());
    setEditDesc(c.description || c.notes || "");
    setEditDate(c.date);
    setEditModalOpen(true);
  };

  const handleOpenReceipt = (c: Contribution) => {
    setSelectedContribution(c);
    setModalOpen(true);
  };

  // Filter users based on search
  const filteredUsers = userSearch.trim()
    ? mockUsers.filter(
        (u) =>
          u.role !== "admin" &&
          (u.name.toLowerCase().includes(userSearch.toLowerCase()) ||
            u.email.toLowerCase().includes(userSearch.toLowerCase()))
      )
    : [];

  // Calculate totals
  const totalContributed = myContributions.reduce((acc, c) => acc + c.amount, 0);

  if (isAdmin) {
    return (
      <div className="flex flex-col gap-6 animate-fade-in-up">
        {/* Admin Header */}
        <div>
          <h1 className="text-2xl font-extrabold text-[var(--color-text)]">Anniversary Contributions Manager</h1>
          <p className="text-xs text-[var(--color-text-muted)]">Administrative console to add, edit, or remove member payment logs.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Admin Left Column: Create contribution */}
          <div className="lg:col-span-1 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 h-fit flex flex-col gap-4 shadow-sm">
            <div>
              <h3 className="font-bold text-[var(--color-text)] text-sm">Add New Contribution</h3>
              <p className="text-xs text-[var(--color-text-muted)]">Search a member first, then record their dues payment.</p>
            </div>

            {/* Live User Search */}
            <div className="relative">
              <label className="block text-[10px] font-bold text-[var(--color-text-muted)] uppercase mb-1">
                🔎 Search Member
              </label>
              <Input
                type="text"
                placeholder="Type member name or email..."
                value={userSearch}
                onChange={(e) => {
                  setUserSearch(e.target.value);
                  if (selectedUser) setSelectedUser(null);
                }}
              />

              {/* Search Dropdown list */}
              {filteredUsers.length > 0 && !selectedUser && (
                <div className="absolute left-0 right-0 top-full mt-1.5 max-h-52 overflow-y-auto z-10 bg-[var(--color-surface-raised)] border border-[var(--color-border)] rounded-xl shadow-xl p-1 divide-y divide-white/5">
                  {filteredUsers.map((u) => (
                    <button
                      key={u.id}
                      type="button"
                      onClick={() => {
                        setSelectedUser(u);
                        setUserSearch(u.name);
                      }}
                      className="w-full text-left p-2.5 hover:bg-[var(--color-gold)]/10 text-xs font-semibold text-[var(--color-text)] rounded-lg transition-colors flex items-center justify-between"
                    >
                      <span>{u.name}</span>
                      <span className="text-[10px] text-[var(--color-text-muted)] capitalize">{u.role}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Selected User Display */}
            {selectedUser && (
              <div className="bg-[var(--color-bg-alt)] border border-[var(--color-border)] rounded-xl p-3 flex items-center justify-between">
                <div className="min-w-0">
                  <p className="text-xs font-bold text-[var(--color-text)] truncate">{selectedUser.name}</p>
                  <p className="text-[10px] text-[var(--color-text-muted)] truncate">{selectedUser.email}</p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedUser(null);
                    setUserSearch("");
                  }}
                  className="text-xs font-bold text-red-500 hover:underline"
                >
                  Clear
                </button>
              </div>
            )}

            <form onSubmit={handleAddContribution} className="space-y-4">
              <div>
                <label className="block text-[10px] font-bold text-[var(--color-text-muted)] uppercase mb-1">
                  Anniversary Title
                </label>
                <Input
                  type="text"
                  value={addTitle}
                  onChange={(e) => setAddTitle(e.target.value)}
                  required
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold text-[var(--color-text-muted)] uppercase mb-1">
                  Amount (₦)
                </label>
                <Input
                  type="number"
                  placeholder="₦5,000"
                  value={addAmount}
                  onChange={(e) => setAddAmount(e.target.value)}
                  required
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold text-[var(--color-text-muted)] uppercase mb-1">
                  Description / Dues Info
                </label>
                <Input
                  type="text"
                  placeholder="e.g. Anniversary dues batch 1"
                  value={addDesc}
                  onChange={(e) => setAddDesc(e.target.value)}
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] font-bold text-[var(--color-text-muted)] uppercase mb-1">
                    Payment Date
                  </label>
                  <Input
                    type="date"
                    value={addDate}
                    onChange={(e) => setAddDate(e.target.value)}
                    required
                  />
                </div>
                <div className="flex items-end">
                  <Button type="submit" variant="primary" fullWidth disabled={loading || !selectedUser}>
                    Save Dues
                  </Button>
                </div>
              </div>
            </form>
          </div>

          {/* Admin Right Column: Dues history table */}
          <div className="lg:col-span-2 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 flex flex-col gap-4 overflow-hidden shadow-sm">
            <div>
              <h3 className="font-bold text-[var(--color-text)]">Ledger Administration</h3>
              <p className="text-xs text-[var(--color-text-muted)]">Complete list of registered youth and department contributions.</p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="border-b border-[var(--color-border)] text-xs text-[var(--color-text-subtle)] uppercase">
                    <th className="py-2.5 font-bold">Member</th>
                    <th className="py-2.5 font-bold">Title</th>
                    <th className="py-2.5 font-bold">Date</th>
                    <th className="py-2.5 font-bold text-right">Amount</th>
                    <th className="py-2.5 font-bold text-center">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {allContributions.map((c) => (
                    <tr key={c.id} className="hover:bg-white/5 transition-colors group">
                      <td className="py-3">
                        <p className="font-bold text-[var(--color-text)] leading-tight">{c.userName}</p>
                        <p className="text-[10px] text-[var(--color-text-muted)] capitalize">{c.group}</p>
                      </td>
                      <td className="py-3 font-semibold text-[var(--color-text-subtle)]">
                        {c.title || c.typeLabel}
                        {(c.description || c.notes) && (
                          <span className="block text-[10px] font-normal text-[var(--color-text-muted)] truncate max-w-[150px]">
                            {c.description || c.notes}
                          </span>
                        )}
                      </td>
                      <td className="py-3 text-xs text-[var(--color-text-muted)]">{formatDate(c.date)}</td>
                      <td className="py-3 font-bold text-emerald-500 text-right">{formatNaira(c.amount)}</td>
                      <td className="py-3 text-center">
                        <div className="flex items-center justify-center gap-1.5">
                          <button
                            onClick={() => startEdit(c)}
                            className="px-2.5 py-1 rounded bg-[var(--color-gold)]/10 text-[var(--color-gold)] hover:bg-[var(--color-gold)] hover:text-navy-950 text-[10px] font-bold transition-colors"
                          >
                            Edit
                          </button>
                          <button
                            onClick={() => handleDeleteContribution(c.id)}
                            className="px-2.5 py-1 rounded bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white text-[10px] font-bold transition-colors"
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                  {allContributions.length === 0 && (
                    <tr>
                      <td colSpan={5} className="py-6 text-center text-xs text-[var(--color-text-muted)]">
                        No contributions records exist.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Edit Modal Popup */}
        {editModalOpen && editContribution && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setEditModalOpen(false)} />
            <div className="relative z-10 w-full max-w-md bg-[var(--color-surface)] border border-[var(--color-border)] rounded-3xl p-6 shadow-2xl flex flex-col gap-4 animate-scale-in">
              <div>
                <h3 className="font-bold text-[var(--color-text)] text-lg">Edit Contribution Record</h3>
                <p className="text-xs text-[var(--color-text-muted)]">Correct payment records for {editContribution.userName}</p>
              </div>

              <form onSubmit={handleUpdateContribution} className="space-y-4">
                <div>
                  <label className="block text-[10px] font-bold text-[var(--color-text-muted)] uppercase mb-1">
                    Anniversary Title
                  </label>
                  <Input
                    type="text"
                    value={editTitle}
                    onChange={(e) => setEditTitle(e.target.value)}
                    required
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-[var(--color-text-muted)] uppercase mb-1">
                    Amount (₦)
                  </label>
                  <Input
                    type="number"
                    value={editAmount}
                    onChange={(e) => setEditAmount(e.target.value)}
                    required
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-[var(--color-text-muted)] uppercase mb-1">
                    Description / Dues Info
                  </label>
                  <Input
                    type="text"
                    value={editDesc}
                    onChange={(e) => setEditDesc(e.target.value)}
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-[var(--color-text-muted)] uppercase mb-1">
                    Payment Date
                  </label>
                  <Input
                    type="date"
                    value={editDate}
                    onChange={(e) => setEditDate(e.target.value)}
                    required
                  />
                </div>

                <div className="flex gap-3 justify-end pt-2">
                  <button
                    type="button"
                    onClick={() => setEditModalOpen(false)}
                    className="btn btn-outline btn-md"
                  >
                    Cancel
                  </button>
                  <Button type="submit" variant="primary" disabled={loading}>
                    Save Changes
                  </Button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    );
  }

  // Member View
  return (
    <div className="flex flex-col gap-6 animate-fade-in-up">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-extrabold text-[var(--color-text)]">My Contributions</h1>
        <p className="text-xs text-[var(--color-text-muted)]">Track your payments toward the upcoming CAC Youth Anniversary.</p>
      </div>

      {/* Stats Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          { label: "My Total Contribution Dues", value: formatNaira(totalContributed), color: "text-emerald-500", labelColor: "bg-emerald-500/10 text-emerald-500" },
          { label: "Anniversary Ledger Dues Status", value: "Active", color: "text-amber-500", labelColor: "bg-amber-500/10 text-amber-500" },
          { label: "Account Verification Status", value: "Verified Profile", color: "text-blue-500", labelColor: "bg-blue-500/10 text-blue-500" },
        ].map((item, i) => (
          <div key={i} className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 shadow-sm">
            <span className={`inline-block text-[10px] font-bold uppercase px-2 py-0.5 rounded ${item.labelColor} mb-2`}>
              {item.label}
            </span>
            <p className={`text-2xl font-extrabold tracking-tight ${item.color}`}>{item.value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Give / Simulate Form */}
        <div className="lg:col-span-1 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 h-fit flex flex-col gap-4 shadow-sm">
          <div>
            <h3 className="font-bold text-[var(--color-text)] text-sm">Simulate Anniversary Payment</h3>
            <p className="text-xs text-[var(--color-text-muted)]">Run a simulated payment to generate a printable receipt.</p>
          </div>

          <form onSubmit={handleSimulatePayment} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-[var(--color-text-muted)] uppercase mb-1">
                Anniversary Title
              </label>
              <Input
                type="text"
                value={simTitle}
                onChange={(e) => setSimTitle(e.target.value)}
                required
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[var(--color-text-muted)] uppercase mb-1">
                Amount (₦)
              </label>
              <Input
                type="number"
                placeholder="Enter amount, e.g. 5000"
                value={simAmount}
                onChange={(e) => setSimAmount(e.target.value)}
                required
                min="100"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[var(--color-text-muted)] uppercase mb-1">
                Notes (Optional)
              </label>
              <Input
                type="text"
                placeholder="e.g. Anniversary dues batch 1"
                value={simNotes}
                onChange={(e) => setSimNotes(e.target.value)}
              />
            </div>

            <Button type="submit" variant="primary" fullWidth disabled={loading}>
              {loading ? "Simulating Payment..." : "🎁 Give Now & Print Receipt"}
            </Button>
          </form>
        </div>

        {/* Dues History Ledger Table */}
        <div className="lg:col-span-2 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 flex flex-col gap-4 overflow-hidden shadow-sm">
          <div>
            <h3 className="font-bold text-[var(--color-text)]">Contributions Ledger</h3>
            <p className="text-xs text-[var(--color-text-muted)]">Your official verified payments ledger.</p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-[var(--color-border)] text-xs text-[var(--color-text-subtle)] uppercase">
                  <th className="py-2.5 font-bold">Category</th>
                  <th className="py-2.5 font-bold">Date</th>
                  <th className="py-2.5 font-bold text-right">Amount</th>
                  <th className="py-2.5 font-bold text-center">Receipt</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {myContributions.map((c) => (
                  <tr key={c.id} className="hover:bg-white/5 transition-colors group">
                    <td className="py-3">
                      <p className="font-bold text-[var(--color-text)] leading-tight">{c.title || c.typeLabel}</p>
                      {(c.description || c.notes) && (
                        <p className="text-[10px] text-[var(--color-text-muted)] truncate max-w-[200px] mt-0.5">
                          {c.description || c.notes}
                        </p>
                      )}
                    </td>
                    <td className="py-3 text-xs text-[var(--color-text-muted)]">{formatDate(c.date)}</td>
                    <td className="py-3 font-bold text-emerald-500 text-right">{formatNaira(c.amount)}</td>
                    <td className="py-3 text-center">
                      <button
                        onClick={() => handleOpenReceipt(c)}
                        className="px-3 py-1 rounded bg-gold-500/10 text-gold-500 border border-gold-500/25 text-xs font-bold hover:bg-gold-500 hover:text-navy-950 transition-colors"
                      >
                        Receipt 🖨️
                      </button>
                    </td>
                  </tr>
                ))}
                {myContributions.length === 0 && (
                  <tr>
                    <td colSpan={4} className="py-6 text-center text-xs text-[var(--color-text-muted)]">
                      No contributions recorded yet.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Printable Receipt Modal */}
      <ReceiptModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        contribution={selectedContribution}
      />
    </div>
  );
}
