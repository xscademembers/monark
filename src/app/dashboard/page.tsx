"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import {
  Users,
  Phone,
  Mail,
  Clock,
  Search,
  RefreshCw,
  Download,
  Filter,
  Building2,
  TrendingUp,
  UserPlus,
  CalendarDays,
  LogOut,
  Lock,
} from "lucide-react";

interface Lead {
  _id: string;
  name: string;
  phone: string;
  email: string;
  config: string;
  source: string;
  status: string;
  createdAt: string;
}

const STATUS_COLORS: Record<string, string> = {
  new: "bg-blue-100 text-blue-700",
  contacted: "bg-yellow-100 text-yellow-700",
  interested: "bg-green-100 text-green-700",
  site_visit: "bg-purple-100 text-purple-700",
  converted: "bg-emerald-100 text-emerald-700",
  lost: "bg-red-100 text-red-700",
};

const STATUS_LABELS: Record<string, string> = {
  new: "New",
  contacted: "Contacted",
  interested: "Interested",
  site_visit: "Site Visit",
  converted: "Converted",
  lost: "Lost",
};

export default function Dashboard() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(false);
  const [checkingSession, setCheckingSession] = useState(true);
  const [authenticated, setAuthenticated] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [configFilter, setConfigFilter] = useState("all");
  const [error, setError] = useState("");

  const fetchLeads = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/leads", { credentials: "include" });
      if (res.status === 401) {
        setAuthenticated(false);
        return false;
      }
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        setError(
          data.error ||
            "Could not load leads. Check your database connection and restart the dev server."
        );
        return false;
      }
      const data = await res.json();
      setLeads(data.leads);
      setAuthenticated(true);
      setError("");
      return true;
    } catch {
      setError("Could not connect to the server.");
      return false;
    } finally {
      setLoading(false);
      setCheckingSession(false);
    }
  }, []);

  useEffect(() => {
    fetchLeads();
  }, [fetchLeads]);

  useEffect(() => {
    if (authenticated) {
      const interval = setInterval(fetchLeads, 30000);
      return () => clearInterval(interval);
    }
  }, [authenticated, fetchLeads]);

  async function handleLogin(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ username, password }),
      });

      if (!res.ok) {
        setError("Invalid username or password");
        setAuthenticated(false);
        return;
      }

      setAuthenticated(true);
      await fetchLeads();
    } catch {
      setError("Login failed. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  async function handleLogout() {
    await fetch("/api/admin/logout", {
      method: "POST",
      credentials: "include",
    });
    setAuthenticated(false);
    setLeads([]);
    setPassword("");
    setError("");
  }

  const filteredLeads = leads.filter((lead) => {
    const matchesSearch =
      !search ||
      lead.name.toLowerCase().includes(search.toLowerCase()) ||
      lead.phone.includes(search) ||
      lead.email.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === "all" || lead.status === statusFilter;
    const matchesConfig = configFilter === "all" || lead.config === configFilter;
    return matchesSearch && matchesStatus && matchesConfig;
  });

  const todayLeads = leads.filter(
    (l) => new Date(l.createdAt).toDateString() === new Date().toDateString()
  ).length;

  const thisWeekLeads = leads.filter((l) => {
    const d = new Date(l.createdAt);
    const now = new Date();
    const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
    return d >= weekAgo;
  }).length;

  const newLeads = leads.filter((l) => l.status === "new").length;

  function exportCSV() {
    const headers = ["Name", "Phone", "Email", "Configuration", "Status", "Source", "Date"];
    const rows = filteredLeads.map((l) => [
      l.name,
      l.phone,
      l.email,
      l.config,
      STATUS_LABELS[l.status] || l.status,
      l.source,
      new Date(l.createdAt).toLocaleString("en-IN"),
    ]);
    const csv = [headers, ...rows].map((r) => r.map((c) => `"${c}"`).join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `monark-leads-${new Date().toISOString().split("T")[0]}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }

  async function updateStatus(id: string, newStatus: string) {
    await fetch("/api/leads", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ id, status: newStatus }),
    });
    setLeads((prev) =>
      prev.map((l) => (l._id === id ? { ...l, status: newStatus } : l))
    );
  }

  if (checkingSession) {
    return (
      <div className="min-h-screen bg-cream flex items-center justify-center">
        <RefreshCw className="w-8 h-8 text-gold animate-spin" />
      </div>
    );
  }

  if (!authenticated) {
    return (
      <div className="min-h-screen bg-cream flex items-center justify-center px-4">
        <div className="w-full max-w-sm">
          <div className="text-center mb-8">
            <Image
              src="/images/logo/monark-logo.png"
              alt="Monark Windwave"
              width={80}
              height={80}
              className="mx-auto mb-4 h-16 w-auto"
            />
            <h1 className="text-2xl font-heading font-bold text-navy">
              Admin Dashboard
            </h1>
            <p className="text-muted-foreground text-sm mt-1">
              Sign in to view contact form leads
            </p>
          </div>

          <form
            onSubmit={handleLogin}
            className="bg-white p-6 rounded-2xl shadow-lg border border-border space-y-4"
          >
            <div>
              <label htmlFor="username" className="sr-only">
                Username
              </label>
              <input
                id="username"
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Username"
                autoComplete="username"
                required
                className="w-full h-11 px-4 rounded-lg border border-border text-sm focus:outline-none focus:ring-2 focus:ring-gold/50"
              />
            </div>
            <div>
              <label htmlFor="password" className="sr-only">
                Password
              </label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Password"
                autoComplete="current-password"
                required
                className="w-full h-11 px-4 rounded-lg border border-border text-sm focus:outline-none focus:ring-2 focus:ring-gold/50"
              />
            </div>
            {error && <p className="text-red-500 text-sm">{error}</p>}
            <button
              type="submit"
              disabled={loading}
              className="w-full h-11 gold-gradient text-white font-semibold rounded-lg text-sm disabled:opacity-60 flex items-center justify-center gap-2"
            >
              <Lock className="w-4 h-4" />
              {loading ? "Signing in..." : "Sign In"}
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-cream">
      <header className="bg-navy text-white sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Image
              src="/images/logo/monark-logo.png"
              alt="Monark Windwave"
              width={40}
              height={40}
              className="h-9 w-auto"
            />
            <div>
              <h1 className="text-lg font-heading font-bold">Admin Dashboard</h1>
              <p className="text-white/50 text-xs">Contact Form Leads</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={fetchLeads}
              disabled={loading}
              className="flex items-center gap-2 px-3 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-sm transition-colors"
            >
              <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin" : ""}`} />
              <span className="hidden sm:inline">Refresh</span>
            </button>
            <button
              onClick={exportCSV}
              className="flex items-center gap-2 px-3 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-sm transition-colors"
            >
              <Download className="w-4 h-4" />
              <span className="hidden sm:inline">Export CSV</span>
            </button>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-3 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-sm transition-colors"
            >
              <LogOut className="w-4 h-4" />
              <span className="hidden sm:inline">Logout</span>
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {error && (
          <div className="mb-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {error}
          </div>
        )}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <StatCard
            icon={Users}
            label="Total Leads"
            value={leads.length}
            color="bg-blue-50 text-blue-600"
          />
          <StatCard
            icon={UserPlus}
            label="Today"
            value={todayLeads}
            color="bg-green-50 text-green-600"
          />
          <StatCard
            icon={CalendarDays}
            label="This Week"
            value={thisWeekLeads}
            color="bg-purple-50 text-purple-600"
          />
          <StatCard
            icon={TrendingUp}
            label="New (Uncontacted)"
            value={newLeads}
            color="bg-orange-50 text-orange-600"
          />
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-border overflow-hidden">
          <div className="p-4 border-b border-border flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search by name, phone, or email..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full h-10 pl-9 pr-4 rounded-lg border border-border text-sm focus:outline-none focus:ring-2 focus:ring-gold/50"
              />
            </div>
            <div className="flex gap-2">
              <div className="relative">
                <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground" />
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="h-10 pl-8 pr-3 rounded-lg border border-border text-sm appearance-none bg-white focus:outline-none focus:ring-2 focus:ring-gold/50"
                >
                  <option value="all">All Status</option>
                  {Object.entries(STATUS_LABELS).map(([key, label]) => (
                    <option key={key} value={key}>
                      {label}
                    </option>
                  ))}
                </select>
              </div>
              <div className="relative">
                <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground" />
                <select
                  value={configFilter}
                  onChange={(e) => setConfigFilter(e.target.value)}
                  className="h-10 pl-8 pr-3 rounded-lg border border-border text-sm appearance-none bg-white focus:outline-none focus:ring-2 focus:ring-gold/50"
                >
                  <option value="all">All BHK</option>
                  <option value="3bhk">3 BHK</option>
                  <option value="4bhk">4 BHK</option>
                </select>
              </div>
            </div>
          </div>

          {filteredLeads.length === 0 ? (
            <div className="text-center py-16 text-muted-foreground">
              <Users className="w-12 h-12 mx-auto mb-3 opacity-30" />
              <p className="font-medium">No leads found</p>
              <p className="text-sm">
                {leads.length === 0
                  ? "Leads will appear here when visitors submit the enquiry form."
                  : "Try adjusting your search or filters."}
              </p>
            </div>
          ) : (
            <>
              <div className="hidden lg:block">
                <table className="w-full">
                  <thead>
                    <tr className="bg-cream/50 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                      <th className="px-4 py-3">Name</th>
                      <th className="px-4 py-3">Contact</th>
                      <th className="px-4 py-3">Config</th>
                      <th className="px-4 py-3">Status</th>
                      <th className="px-4 py-3">Date</th>
                      <th className="px-4 py-3">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {filteredLeads.map((lead) => (
                      <tr key={lead._id} className="hover:bg-cream/30 transition-colors">
                        <td className="px-4 py-3">
                          <p className="font-semibold text-navy text-sm">{lead.name}</p>
                          <p className="text-xs text-muted-foreground">{lead.source}</p>
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-1.5 text-sm text-navy">
                            <Phone className="w-3.5 h-3.5 text-gold" />
                            <a href={`tel:${lead.phone}`} className="hover:text-gold">
                              {lead.phone}
                            </a>
                          </div>
                          <div className="flex items-center gap-1.5 text-xs text-muted-foreground mt-0.5">
                            <Mail className="w-3 h-3" />
                            {lead.email}
                          </div>
                        </td>
                        <td className="px-4 py-3">
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-cream text-xs font-semibold text-navy">
                            <Building2 className="w-3 h-3" />
                            {lead.config === "3bhk" ? "3 BHK" : "4 BHK"}
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          <select
                            value={lead.status}
                            onChange={(e) => updateStatus(lead._id, e.target.value)}
                            className={`px-2.5 py-1 rounded-full text-xs font-semibold border-0 appearance-none cursor-pointer ${
                              STATUS_COLORS[lead.status] || "bg-gray-100 text-gray-700"
                            }`}
                          >
                            {Object.entries(STATUS_LABELS).map(([key, label]) => (
                              <option key={key} value={key}>
                                {label}
                              </option>
                            ))}
                          </select>
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                            <Clock className="w-3 h-3" />
                            {new Date(lead.createdAt).toLocaleDateString("en-IN", {
                              day: "numeric",
                              month: "short",
                              year: "numeric",
                            })}
                          </div>
                          <p className="text-[10px] text-muted-foreground/60 mt-0.5">
                            {new Date(lead.createdAt).toLocaleTimeString("en-IN", {
                              hour: "2-digit",
                              minute: "2-digit",
                            })}
                          </p>
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex gap-1.5">
                            <a
                              href={`tel:${lead.phone}`}
                              className="p-2 rounded-lg bg-green-50 text-green-600 hover:bg-green-100 transition-colors"
                              title="Call"
                            >
                              <Phone className="w-3.5 h-3.5" />
                            </a>
                            <a
                              href={`https://wa.me/${lead.phone.replace(/\D/g, "")}?text=${encodeURIComponent(`Hi ${lead.name}, thank you for your interest in Monark Windwave. We'd love to schedule a site visit for you.`)}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="p-2 rounded-lg bg-emerald-50 text-emerald-600 hover:bg-emerald-100 transition-colors"
                              title="WhatsApp"
                            >
                              <Mail className="w-3.5 h-3.5" />
                            </a>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="lg:hidden divide-y divide-border">
                {filteredLeads.map((lead) => (
                  <div key={lead._id} className="p-4 space-y-3">
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="font-semibold text-navy">{lead.name}</p>
                        <p className="text-xs text-muted-foreground mt-0.5">
                          {new Date(lead.createdAt).toLocaleDateString("en-IN", {
                            day: "numeric",
                            month: "short",
                            year: "numeric",
                            hour: "2-digit",
                            minute: "2-digit",
                          })}
                        </p>
                      </div>
                      <div className="flex gap-2">
                        <span className="px-2.5 py-1 rounded-full bg-cream text-xs font-semibold text-navy">
                          {lead.config === "3bhk" ? "3 BHK" : "4 BHK"}
                        </span>
                        <select
                          value={lead.status}
                          onChange={(e) => updateStatus(lead._id, e.target.value)}
                          className={`px-2.5 py-1 rounded-full text-xs font-semibold border-0 ${
                            STATUS_COLORS[lead.status] || "bg-gray-100 text-gray-700"
                          }`}
                        >
                          {Object.entries(STATUS_LABELS).map(([key, label]) => (
                            <option key={key} value={key}>
                              {label}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <a
                        href={`tel:${lead.phone}`}
                        className="flex-1 flex items-center justify-center gap-2 py-2 rounded-lg bg-green-50 text-green-700 text-sm font-medium"
                      >
                        <Phone className="w-4 h-4" />
                        Call
                      </a>
                      <a
                        href={`https://wa.me/${lead.phone.replace(/\D/g, "")}?text=${encodeURIComponent(`Hi ${lead.name}, thank you for your interest in Monark Windwave.`)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 flex items-center justify-center gap-2 py-2 rounded-lg bg-emerald-50 text-emerald-700 text-sm font-medium"
                      >
                        WhatsApp
                      </a>
                      <a
                        href={`mailto:${lead.email}`}
                        className="flex-1 flex items-center justify-center gap-2 py-2 rounded-lg bg-blue-50 text-blue-700 text-sm font-medium"
                      >
                        <Mail className="w-4 h-4" />
                        Email
                      </a>
                    </div>
                  </div>
                ))}
              </div>

              <div className="px-4 py-3 border-t border-border bg-cream/30 text-xs text-muted-foreground">
                Showing {filteredLeads.length} of {leads.length} leads
                {" · "}Auto-refreshes every 30s
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

function StatCard({
  icon: Icon,
  label,
  value,
  color,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: number;
  color: string;
}) {
  return (
    <div className="bg-white rounded-xl border border-border p-4">
      <div className="flex items-center gap-3">
        <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${color}`}>
          <Icon className="w-5 h-5" />
        </div>
        <div>
          <p className="text-2xl font-heading font-bold text-navy">{value}</p>
          <p className="text-xs text-muted-foreground">{label}</p>
        </div>
      </div>
    </div>
  );
}
