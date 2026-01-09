"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Search,
  Plus,
  MoreHorizontal,
  ChevronLeft,
  ChevronRight,
  Eye,
  Edit,
  Trash2,
  CheckCircle2,
  XCircle,
  Clock,
  Loader2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn, formatPrice } from "@/lib/utils";
import { usePromoCodes } from "@/lib/hooks/useApi";

type StatusFilter = "all" | "active" | "expired" | "inactive";

export default function PromoCodesPage() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [selectedPromo, setSelectedPromo] = useState<string | null>(null);

  // Fetch promo codes from API
  const { promoCodes, loading, error, refetch } = usePromoCodes();

  // Filter promo codes
  const filteredPromoCodes = promoCodes.filter((promo) => {
    const matchesSearch =
      !search ||
      promo.code.toLowerCase().includes(search.toLowerCase());
    
    const now = new Date();
    const validFrom = promo.valid_from ? new Date(promo.valid_from) : null;
    const validUntil = promo.valid_until ? new Date(promo.valid_until) : null;
    
    const isExpired = validUntil ? now > validUntil : false;
    const isNotStarted = validFrom ? now < validFrom : false;
    
    const matchesStatus =
      statusFilter === "all" ||
      (statusFilter === "active" && promo.is_active && !isExpired && !isNotStarted) ||
      (statusFilter === "expired" && isExpired) ||
      (statusFilter === "inactive" && !promo.is_active);
    
    return matchesSearch && matchesStatus;
  });

  const getPromoStatus = (promo: typeof promoCodes[0]) => {
    if (!promo.is_active) return "inactive";
    const now = new Date();
    const validUntil = promo.valid_until ? new Date(promo.valid_until) : null;
    if (validUntil && now > validUntil) return "expired";
    return "active";
  };

  // Calculate stats
  const stats = {
    total: promoCodes.length,
    active: promoCodes.filter((p) => getPromoStatus(p) === "active").length,
    expired: promoCodes.filter((p) => getPromoStatus(p) === "expired").length,
    inactive: promoCodes.filter((p) => getPromoStatus(p) === "inactive").length,
    totalUsed: promoCodes.reduce((sum, p) => sum + (p.used_count || 0), 0),
  };

  if (error) {
    return (
      <div className="space-y-6">
        <div className="text-center py-8 text-destructive">
          Failed to load promo codes: {error}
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
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Promo Codes</h1>
          <p className="text-muted-foreground">
            Manage discount codes and promotions
          </p>
        </div>
        <Link href="/admin/promo-codes/new">
          <Button>
            <Plus className="w-4 h-4 mr-2" />
            Create Promo Code
          </Button>
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        <div className="bg-card rounded-xl border border-border p-4">
          <p className="text-sm text-muted-foreground">Total Codes</p>
          <p className="text-2xl font-bold">{stats.total}</p>
        </div>
        <div className="bg-card rounded-xl border border-border p-4">
          <p className="text-sm text-muted-foreground">Active</p>
          <p className="text-2xl font-bold text-green-600">{stats.active}</p>
        </div>
        <div className="bg-card rounded-xl border border-border p-4">
          <p className="text-sm text-muted-foreground">Expired</p>
          <p className="text-2xl font-bold text-gray-600">{stats.expired}</p>
        </div>
        <div className="bg-card rounded-xl border border-border p-4">
          <p className="text-sm text-muted-foreground">Inactive</p>
          <p className="text-2xl font-bold text-red-600">{stats.inactive}</p>
        </div>
        <div className="bg-card rounded-xl border border-border p-4">
          <p className="text-sm text-muted-foreground">Total Used</p>
          <p className="text-2xl font-bold">{stats.totalUsed}</p>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        {/* Search */}
        <div className="flex items-center gap-2 px-3 py-2 bg-secondary rounded-lg flex-1 max-w-md">
          <Search className="w-4 h-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search promo codes..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="bg-transparent border-none outline-none text-sm flex-1"
          />
        </div>

        {/* Status Filter */}
        <div className="flex gap-2 overflow-x-auto">
          {(["all", "active", "expired", "inactive"] as const).map((status) => (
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
          ))}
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
                  <th className="text-left p-4 font-medium text-sm">Code</th>
                  <th className="text-left p-4 font-medium text-sm">Discount</th>
                  <th className="text-left p-4 font-medium text-sm">Min Order</th>
                  <th className="text-left p-4 font-medium text-sm">Usage</th>
                  <th className="text-left p-4 font-medium text-sm">Valid Until</th>
                  <th className="text-left p-4 font-medium text-sm">Status</th>
                  <th className="text-right p-4 font-medium text-sm">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filteredPromoCodes.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="p-8 text-center text-muted-foreground">
                      No promo codes found
                    </td>
                  </tr>
                ) : (
                  filteredPromoCodes.map((promo) => {
                    const status = getPromoStatus(promo);
                    return (
                      <tr
                        key={promo.id}
                        className="hover:bg-secondary/30 transition-colors"
                      >
                        <td className="p-4">
                          <span className="font-medium font-mono">{promo.code}</span>
                        </td>
                        <td className="p-4">
                          <span className="font-medium">
                            {promo.discount_type === "percentage"
                              ? `${promo.discount_value}%`
                              : formatPrice(promo.discount_value / 100)}
                          </span>
                        </td>
                        <td className="p-4">
                          <span className="text-muted-foreground">
                            {promo.min_order_amount
                              ? formatPrice(promo.min_order_amount / 100)
                              : "—"}
                          </span>
                        </td>
                        <td className="p-4">
                          <span className="font-medium">
                            {promo.used_count || 0}
                            {promo.max_uses ? ` / ${promo.max_uses}` : ""}
                          </span>
                        </td>
                        <td className="p-4">
                          <span className="text-muted-foreground text-sm">
                            {promo.valid_until
                              ? new Date(promo.valid_until).toLocaleDateString()
                              : "No expiry"}
                          </span>
                        </td>
                        <td className="p-4">
                          <div
                            className={cn(
                              "inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium",
                              status === "active"
                                ? "bg-green-100 text-green-700"
                                : status === "expired"
                                ? "bg-gray-100 text-gray-700"
                                : "bg-red-100 text-red-700"
                            )}
                          >
                            {status === "active" ? (
                              <CheckCircle2 className="w-3 h-3" />
                            ) : status === "expired" ? (
                              <Clock className="w-3 h-3" />
                            ) : (
                              <XCircle className="w-3 h-3" />
                            )}
                            <span className="capitalize">{status}</span>
                          </div>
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
                                  setSelectedPromo(
                                    selectedPromo === promo.id ? null : promo.id
                                  )
                                }
                              >
                                <MoreHorizontal className="w-4 h-4" />
                              </Button>

                              {selectedPromo === promo.id && (
                                <>
                                  <div
                                    className="fixed inset-0 z-40"
                                    onClick={() => setSelectedPromo(null)}
                                  />
                                  <div className="absolute right-0 top-full mt-1 w-48 bg-card rounded-lg border border-border shadow-lg z-50">
                                    <div className="p-1">
                                      <button className="w-full flex items-center gap-2 px-3 py-2 text-sm hover:bg-secondary rounded-md">
                                        <Eye className="w-4 h-4" />
                                        View Details
                                      </button>
                                      <button className="w-full flex items-center gap-2 px-3 py-2 text-sm hover:bg-secondary rounded-md">
                                        <Edit className="w-4 h-4" />
                                        Edit Code
                                      </button>
                                      <button className="w-full flex items-center gap-2 px-3 py-2 text-sm text-red-600 hover:bg-secondary rounded-md">
                                        <Trash2 className="w-4 h-4" />
                                        Delete Code
                                      </button>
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
              Showing {filteredPromoCodes.length} of {promoCodes.length} promo codes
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
