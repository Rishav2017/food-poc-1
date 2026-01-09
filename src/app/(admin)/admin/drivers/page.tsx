"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Search,
  MoreHorizontal,
  ChevronLeft,
  ChevronRight,
  Eye,
  Ban,
  CheckCircle2,
  XCircle,
  Clock,
  Star,
  Car,
  MapPin,
  Phone,
  Loader2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn, formatPrice } from "@/lib/utils";
import { useDrivers } from "@/lib/hooks/useApi";

type StatusFilter = "all" | "active" | "pending" | "suspended";

const STATUS_STYLES: Record<string, { bg: string; text: string; icon: any }> = {
  active: { bg: "bg-green-100", text: "text-green-700", icon: CheckCircle2 },
  pending: { bg: "bg-yellow-100", text: "text-yellow-700", icon: Clock },
  suspended: { bg: "bg-red-100", text: "text-red-700", icon: XCircle },
};

export default function DriversPage() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [selectedDriver, setSelectedDriver] = useState<string | null>(null);

  // Fetch drivers from API
  const { drivers, loading, error, refetch } = useDrivers({
    status: statusFilter === "all" ? "all" : statusFilter === "pending" ? "pending" : "verified",
  });

  // Filter by search and status
  const filteredDrivers = drivers.filter((driver) => {
    const matchesSearch =
      !search ||
      driver.name?.toLowerCase().includes(search.toLowerCase()) ||
      driver.email?.toLowerCase().includes(search.toLowerCase()) ||
      driver.phone?.toLowerCase().includes(search.toLowerCase());
    
    const matchesStatus =
      statusFilter === "all" ||
      (statusFilter === "active" && driver.is_verified && !driver.is_banned) ||
      (statusFilter === "pending" && !driver.is_verified) ||
      (statusFilter === "suspended" && driver.is_banned);
    
    return matchesSearch && matchesStatus;
  });

  // Calculate stats
  const stats = {
    total: drivers.length,
    active: drivers.filter((d) => d.is_verified && !d.is_banned).length,
    pending: drivers.filter((d) => !d.is_verified).length,
    suspended: drivers.filter((d) => d.is_banned).length,
  };

  if (error) {
    return (
      <div className="space-y-6">
        <div className="text-center py-8 text-destructive">
          Failed to load drivers: {error}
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
          <h1 className="text-2xl font-bold">Drivers</h1>
          <p className="text-muted-foreground">
            Manage delivery drivers on the platform
          </p>
        </div>
        {stats.pending > 0 && (
          <Link href="/admin/drivers/pending">
            <Button>
              <Clock className="w-4 h-4 mr-2" />
              Pending Verification ({stats.pending})
            </Button>
          </Link>
        )}
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-card rounded-xl border border-border p-4">
          <p className="text-sm text-muted-foreground">Total Drivers</p>
          <p className="text-2xl font-bold">{stats.total}</p>
        </div>
        <div className="bg-card rounded-xl border border-border p-4">
          <p className="text-sm text-muted-foreground">Active</p>
          <p className="text-2xl font-bold text-green-600">{stats.active}</p>
        </div>
        <div className="bg-card rounded-xl border border-border p-4">
          <p className="text-sm text-muted-foreground">Pending</p>
          <p className="text-2xl font-bold text-yellow-600">{stats.pending}</p>
        </div>
        <div className="bg-card rounded-xl border border-border p-4">
          <p className="text-sm text-muted-foreground">Suspended</p>
          <p className="text-2xl font-bold text-red-600">{stats.suspended}</p>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex items-center gap-2 px-3 py-2 bg-secondary rounded-lg flex-1 max-w-md">
          <Search className="w-4 h-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search drivers..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="bg-transparent border-none outline-none text-sm flex-1"
          />
        </div>

        <div className="flex gap-2">
          {(["all", "active", "pending", "suspended"] as const).map((status) => (
            <button
              key={status}
              onClick={() => setStatusFilter(status)}
              className={cn(
                "px-3 py-2 text-sm font-medium rounded-lg transition-colors capitalize",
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
                  <th className="text-left p-4 font-medium text-sm">Driver</th>
                  <th className="text-left p-4 font-medium text-sm">Status</th>
                  <th className="text-left p-4 font-medium text-sm">Phone</th>
                  <th className="text-left p-4 font-medium text-sm">Verified</th>
                  <th className="text-left p-4 font-medium text-sm">Joined</th>
                  <th className="text-right p-4 font-medium text-sm">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filteredDrivers.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="p-8 text-center text-muted-foreground">
                      No drivers found
                    </td>
                  </tr>
                ) : (
                  filteredDrivers.map((driver) => {
                    const statusStyle =
                      STATUS_STYLES[
                        driver.is_banned
                          ? "suspended"
                          : !driver.is_verified
                          ? "pending"
                          : "active"
                      ];
                    const StatusIcon = statusStyle.icon;
                    return (
                      <tr
                        key={driver.id}
                        className="hover:bg-secondary/30 transition-colors"
                      >
                        <td className="p-4">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center font-medium">
                              {driver.name
                                ? driver.name
                                    .split(" ")
                                    .map((n) => n[0])
                                    .join("")
                                    .toUpperCase()
                                    .slice(0, 2)
                                : driver.email?.[0]?.toUpperCase() || "D"}
                            </div>
                            <div>
                              <p className="font-medium">{driver.name || "No name"}</p>
                              <p className="text-sm text-muted-foreground">
                                {driver.email || driver.phone || "—"}
                              </p>
                            </div>
                          </div>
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
                            <span className="capitalize">
                              {driver.is_banned
                                ? "suspended"
                                : !driver.is_verified
                                ? "pending"
                                : "active"}
                            </span>
                          </div>
                        </td>
                        <td className="p-4">
                          <span className="text-muted-foreground">
                            {driver.phone || "—"}
                          </span>
                        </td>
                        <td className="p-4">
                          {driver.is_verified ? (
                            <CheckCircle2 className="w-5 h-5 text-green-600" />
                          ) : (
                            <Clock className="w-5 h-5 text-yellow-600" />
                          )}
                        </td>
                        <td className="p-4">
                          <span className="text-muted-foreground text-sm">
                            {driver.created_at
                              ? new Date(driver.created_at).toLocaleDateString()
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
                                  setSelectedDriver(
                                    selectedDriver === driver.id ? null : driver.id
                                  )
                                }
                              >
                                <MoreHorizontal className="w-4 h-4" />
                              </Button>

                              {selectedDriver === driver.id && (
                                <>
                                  <div
                                    className="fixed inset-0 z-40"
                                    onClick={() => setSelectedDriver(null)}
                                  />
                                  <div className="absolute right-0 top-full mt-1 w-48 bg-card rounded-lg border border-border shadow-lg z-50">
                                    <div className="p-1">
                                      <button className="w-full flex items-center gap-2 px-3 py-2 text-sm hover:bg-secondary rounded-md">
                                        <Eye className="w-4 h-4" />
                                        View Profile
                                      </button>
                                      <button className="w-full flex items-center gap-2 px-3 py-2 text-sm hover:bg-secondary rounded-md">
                                        <Phone className="w-4 h-4" />
                                        Contact Driver
                                      </button>
                                      {driver.is_verified && !driver.is_banned && (
                                        <button className="w-full flex items-center gap-2 px-3 py-2 text-sm text-red-600 hover:bg-secondary rounded-md">
                                          <Ban className="w-4 h-4" />
                                          Suspend Driver
                                        </button>
                                      )}
                                      {driver.is_banned && (
                                        <button className="w-full flex items-center gap-2 px-3 py-2 text-sm text-green-600 hover:bg-secondary rounded-md">
                                          <CheckCircle2 className="w-4 h-4" />
                                          Reactivate
                                        </button>
                                      )}
                                      {!driver.is_verified && (
                                        <button className="w-full flex items-center gap-2 px-3 py-2 text-sm text-green-600 hover:bg-secondary rounded-md">
                                          <CheckCircle2 className="w-4 h-4" />
                                          Verify Driver
                                        </button>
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
              Showing {filteredDrivers.length} of {drivers.length} drivers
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
