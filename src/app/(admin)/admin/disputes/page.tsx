"use client";

import { useState } from "react";
import {
  Search,
  MoreHorizontal,
  ChevronLeft,
  ChevronRight,
  Eye,
  CheckCircle2,
  XCircle,
  Clock,
  AlertTriangle,
  DollarSign,
  Loader2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn, formatPrice } from "@/lib/utils";
import { useDisputes } from "@/lib/hooks/useApi";

type StatusFilter = "all" | "open" | "investigating" | "resolved" | "rejected";

const STATUS_STYLES: Record<string, { bg: string; text: string; icon: any }> = {
  open: { bg: "bg-yellow-100", text: "text-yellow-700", icon: AlertTriangle },
  investigating: { bg: "bg-blue-100", text: "text-blue-700", icon: Clock },
  resolved: { bg: "bg-green-100", text: "text-green-700", icon: CheckCircle2 },
  rejected: { bg: "bg-red-100", text: "text-red-700", icon: XCircle },
};

export default function DisputesPage() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [selectedDispute, setSelectedDispute] = useState<string | null>(null);

  // Fetch disputes from API
  const { disputes, loading, error, refetch } = useDisputes({
    status: statusFilter !== "all" ? statusFilter : undefined,
  });

  // Filter by search
  const filteredDisputes = disputes.filter((dispute) => {
    const matchesSearch =
      !search ||
      dispute.id.toLowerCase().includes(search.toLowerCase()) ||
      dispute.order_id.toLowerCase().includes(search.toLowerCase()) ||
      dispute.reason.toLowerCase().includes(search.toLowerCase());
    return matchesSearch;
  });

  // Calculate stats
  const stats = {
    total: disputes.length,
    open: disputes.filter((d) => d.status === "open").length,
    investigating: disputes.filter((d) => d.status === "investigating").length,
    resolved: disputes.filter((d) => d.status === "resolved").length,
    rejected: disputes.filter((d) => d.status === "rejected").length,
  };

  if (error) {
    return (
      <div className="space-y-6">
        <div className="text-center py-8 text-destructive">
          Failed to load disputes: {error}
          <Button onClick={refetch} className="mt-4">
            Try Again
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold">Disputes</h1>
        <p className="text-muted-foreground">
          Manage customer disputes and refunds
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        <div className="bg-card rounded-xl border border-border p-4">
          <p className="text-sm text-muted-foreground">Total Disputes</p>
          <p className="text-2xl font-bold">{stats.total}</p>
        </div>
        <div className="bg-card rounded-xl border border-border p-4">
          <p className="text-sm text-muted-foreground">Open</p>
          <p className="text-2xl font-bold text-yellow-600">{stats.open}</p>
        </div>
        <div className="bg-card rounded-xl border border-border p-4">
          <p className="text-sm text-muted-foreground">Investigating</p>
          <p className="text-2xl font-bold text-blue-600">{stats.investigating}</p>
        </div>
        <div className="bg-card rounded-xl border border-border p-4">
          <p className="text-sm text-muted-foreground">Resolved</p>
          <p className="text-2xl font-bold text-green-600">{stats.resolved}</p>
        </div>
        <div className="bg-card rounded-xl border border-border p-4">
          <p className="text-sm text-muted-foreground">Rejected</p>
          <p className="text-2xl font-bold text-red-600">{stats.rejected}</p>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        {/* Search */}
        <div className="flex items-center gap-2 px-3 py-2 bg-secondary rounded-lg flex-1 max-w-md">
          <Search className="w-4 h-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search disputes..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="bg-transparent border-none outline-none text-sm flex-1"
          />
        </div>

        {/* Status Filter */}
        <div className="flex gap-2 overflow-x-auto">
          {(["all", "open", "investigating", "resolved", "rejected"] as const).map(
            (status) => (
              <button
                key={status}
                onClick={() => setStatusFilter(status)}
                className={cn(
                  "px-3 py-2 text-sm font-medium rounded-lg transition-colors capitalize whitespace-nowrap",
                  statusFilter === status
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary text-muted-foreground hover:text-foreground"
                )}
              >
                {status}
              </button>
            )
          )}
        </div>
      </div>

      {/* Table */}
      {loading ? (
        <div className="flex items-center justify-center py-12">
          <Loader2 className="w-8 h-8 animate-spin text-primary" />
        </div>
      ) : (
        <div className="bg-card rounded-xl border border-border overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border bg-secondary/50">
                  <th className="text-left p-4 font-medium text-sm">Dispute ID</th>
                  <th className="text-left p-4 font-medium text-sm">Order ID</th>
                  <th className="text-left p-4 font-medium text-sm">Customer</th>
                  <th className="text-left p-4 font-medium text-sm">Reason</th>
                  <th className="text-left p-4 font-medium text-sm">Status</th>
                  <th className="text-left p-4 font-medium text-sm">Refund Amount</th>
                  <th className="text-left p-4 font-medium text-sm">Created</th>
                  <th className="text-right p-4 font-medium text-sm">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filteredDisputes.length === 0 ? (
                  <tr>
                    <td colSpan={8} className="p-8 text-center text-muted-foreground">
                      No disputes found
                    </td>
                  </tr>
                ) : (
                  filteredDisputes.map((dispute) => {
                    const statusStyle = STATUS_STYLES[dispute.status] || STATUS_STYLES.open;
                    const StatusIcon = statusStyle.icon;
                    return (
                      <tr
                        key={dispute.id}
                        className="hover:bg-secondary/30 transition-colors"
                      >
                        <td className="p-4">
                          <span className="font-medium font-mono">
                            {dispute.id.substring(0, 8).toUpperCase()}
                          </span>
                        </td>
                        <td className="p-4">
                          <span className="font-medium font-mono">
                            {dispute.order_id.substring(0, 8).toUpperCase()}
                          </span>
                        </td>
                        <td className="p-4">
                          <p className="font-medium">
                            {dispute.order?.customer?.name || "Customer"}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            {dispute.order?.customer?.email || "—"}
                          </p>
                        </td>
                        <td className="p-4">
                          <p className="text-sm max-w-xs truncate">{dispute.reason}</p>
                        </td>
                        <td className="p-4">
                          <div
                            className={cn(
                              "inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium",
                              statusStyle.bg,
                              statusStyle.text
                            )}
                          >
                            <StatusIcon className="w-3 h-3" />
                            <span className="capitalize">{dispute.status}</span>
                          </div>
                        </td>
                        <td className="p-4">
                          {dispute.refund_amount ? (
                            <div className="flex items-center gap-1">
                              <DollarSign className="w-4 h-4 text-muted-foreground" />
                              <span className="font-medium">
                                {formatPrice(dispute.refund_amount)}
                              </span>
                            </div>
                          ) : (
                            <span className="text-muted-foreground">—</span>
                          )}
                        </td>
                        <td className="p-4">
                          <span className="text-muted-foreground text-sm">
                            {dispute.created_at
                              ? new Date(dispute.created_at).toLocaleDateString()
                              : "—"}
                          </span>
                        </td>
                        <td className="p-4">
                          <div className="flex items-center justify-end gap-2">
                            <Button size="sm" variant="ghost">
                              <Eye className="w-4 h-4" />
                            </Button>
                            <div className="relative">
                              <Button
                                size="sm"
                                variant="ghost"
                                onClick={() =>
                                  setSelectedDispute(
                                    selectedDispute === dispute.id ? null : dispute.id
                                  )
                                }
                              >
                                <MoreHorizontal className="w-4 h-4" />
                              </Button>

                              {selectedDispute === dispute.id && (
                                <>
                                  <div
                                    className="fixed inset-0 z-40"
                                    onClick={() => setSelectedDispute(null)}
                                  />
                                  <div className="absolute right-0 top-full mt-1 w-48 bg-card rounded-lg border border-border shadow-lg z-50">
                                    <div className="p-1">
                                      <button className="w-full flex items-center gap-2 px-3 py-2 text-sm hover:bg-secondary rounded-md">
                                        <Eye className="w-4 h-4" />
                                        View Details
                                      </button>
                                      {dispute.status === "open" && (
                                        <button className="w-full flex items-center gap-2 px-3 py-2 text-sm text-blue-600 hover:bg-secondary rounded-md">
                                          <Clock className="w-4 h-4" />
                                          Start Investigation
                                        </button>
                                      )}
                                      {dispute.status === "investigating" && (
                                        <>
                                          <button className="w-full flex items-center gap-2 px-3 py-2 text-sm text-green-600 hover:bg-secondary rounded-md">
                                            <CheckCircle2 className="w-4 h-4" />
                                            Resolve & Refund
                                          </button>
                                          <button className="w-full flex items-center gap-2 px-3 py-2 text-sm text-red-600 hover:bg-secondary rounded-md">
                                            <XCircle className="w-4 h-4" />
                                            Reject Dispute
                                          </button>
                                        </>
                                      )}
                                    </div>
                                  </div>
                                </>
                              )}
                            </div>
                          </div>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="p-4 border-t border-border flex items-center justify-between">
            <p className="text-sm text-muted-foreground">
              Showing {filteredDisputes.length} of {disputes.length} disputes
            </p>
            <div className="flex items-center gap-2">
              <Button size="sm" variant="outline" disabled>
                <ChevronLeft className="w-4 h-4" />
              </Button>
              <Button size="sm" variant="outline">
                1
              </Button>
              <Button size="sm" variant="outline" disabled>
                <ChevronRight className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
