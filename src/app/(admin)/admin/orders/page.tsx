"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Search,
  MoreHorizontal,
  ChevronLeft,
  ChevronRight,
  Eye,
  CheckCircle2,
  XCircle,
  Clock,
  Truck,
  Package,
  AlertTriangle,
  Calendar,
  Loader2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn, formatPrice } from "@/lib/utils";
import { useOrders } from "@/lib/hooks/useApi";

type StatusFilter = "all" | "pending" | "preparing" | "delivering" | "delivered" | "cancelled";

const STATUS_STYLES: Record<string, { bg: string; text: string; icon: any }> = {
  pending: { bg: "bg-gray-100", text: "text-gray-700", icon: Clock },
  preparing: { bg: "bg-yellow-100", text: "text-yellow-700", icon: Package },
  delivering: { bg: "bg-blue-100", text: "text-blue-700", icon: Truck },
  picked_up: { bg: "bg-blue-100", text: "text-blue-700", icon: Truck },
  delivered: { bg: "bg-green-100", text: "text-green-700", icon: CheckCircle2 },
  cancelled: { bg: "bg-red-100", text: "text-red-700", icon: XCircle },
  accepted: { bg: "bg-blue-100", text: "text-blue-700", icon: CheckCircle2 },
};

export default function OrdersPage() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [selectedOrder, setSelectedOrder] = useState<string | null>(null);

  // Fetch orders from API
  const { orders, loading, error, refetch } = useOrders({
    status: statusFilter !== "all" ? statusFilter : undefined,
  });

  // Filter by search
  const filteredOrders = orders.filter((order) => {
    const matchesSearch =
      !search ||
      order.id.toLowerCase().includes(search.toLowerCase()) ||
      order.customer?.name?.toLowerCase().includes(search.toLowerCase()) ||
      order.restaurant?.name?.toLowerCase().includes(search.toLowerCase());
    return matchesSearch;
  });

  // Calculate stats
  const stats = {
    total: orders.length,
    pending: orders.filter((o) => o.status === "pending").length,
    inProgress: orders.filter((o) =>
      ["preparing", "accepted", "picked_up"].includes(o.status)
    ).length,
    completed: orders.filter((o) => o.status === "delivered").length,
    cancelled: orders.filter((o) => o.status === "cancelled").length,
  };

  if (error) {
    return (
      <div className="space-y-6">
        <div className="text-center py-8 text-destructive">
          Failed to load orders: {error}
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
          <h1 className="text-2xl font-bold">Orders</h1>
          <p className="text-muted-foreground">
            View and manage all platform orders
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline">
            <Calendar className="w-4 h-4 mr-2" />
            Date Range
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        <div className="bg-card rounded-xl border border-border p-4">
          <p className="text-sm text-muted-foreground">Total Orders</p>
          <p className="text-2xl font-bold">{stats.total}</p>
        </div>
        <div className="bg-card rounded-xl border border-border p-4">
          <p className="text-sm text-muted-foreground">Pending</p>
          <p className="text-2xl font-bold text-gray-600">{stats.pending}</p>
        </div>
        <div className="bg-card rounded-xl border border-border p-4">
          <p className="text-sm text-muted-foreground">In Progress</p>
          <p className="text-2xl font-bold text-blue-600">{stats.inProgress}</p>
        </div>
        <div className="bg-card rounded-xl border border-border p-4">
          <p className="text-sm text-muted-foreground">Completed</p>
          <p className="text-2xl font-bold text-green-600">{stats.completed}</p>
        </div>
        <div className="bg-card rounded-xl border border-border p-4">
          <p className="text-sm text-muted-foreground">Cancelled</p>
          <p className="text-2xl font-bold text-red-600">{stats.cancelled}</p>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        {/* Search */}
        <div className="flex items-center gap-2 px-3 py-2 bg-secondary rounded-lg flex-1 max-w-md">
          <Search className="w-4 h-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search orders, customers, restaurants..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="bg-transparent border-none outline-none text-sm flex-1"
          />
        </div>

        {/* Status Filter */}
        <div className="flex gap-2 overflow-x-auto">
          {(
            ["all", "pending", "preparing", "delivering", "delivered", "cancelled"] as const
          ).map((status) => (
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
                  <th className="text-left p-4 font-medium text-sm">Order ID</th>
                  <th className="text-left p-4 font-medium text-sm">Customer</th>
                  <th className="text-left p-4 font-medium text-sm">Restaurant</th>
                  <th className="text-left p-4 font-medium text-sm">Driver</th>
                  <th className="text-left p-4 font-medium text-sm">Status</th>
                  <th className="text-left p-4 font-medium text-sm">Total</th>
                  <th className="text-left p-4 font-medium text-sm">Placed At</th>
                  <th className="text-right p-4 font-medium text-sm">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filteredOrders.length === 0 ? (
                  <tr>
                    <td colSpan={8} className="p-8 text-center text-muted-foreground">
                      No orders found
                    </td>
                  </tr>
                ) : (
                  filteredOrders.map((order) => {
                    const statusStyle = STATUS_STYLES[order.status] || STATUS_STYLES.pending;
                    const StatusIcon = statusStyle.icon;
                    return (
                      <tr
                        key={order.id}
                        className="hover:bg-secondary/30 transition-colors"
                      >
                        <td className="p-4">
                          <span className="font-medium font-mono">
                            {order.id.substring(0, 8).toUpperCase()}
                          </span>
                        </td>
                        <td className="p-4">
                          <p className="font-medium">
                            {order.customer?.name || "Customer"}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            {order.customer?.email || order.customer?.phone || "—"}
                          </p>
                        </td>
                        <td className="p-4">
                          <span className="font-medium">
                            {order.restaurant?.name || "Restaurant"}
                          </span>
                        </td>
                        <td className="p-4">
                          {order.driver ? (
                            <span className="font-medium">{order.driver.name || "Driver"}</span>
                          ) : (
                            <span className="text-muted-foreground">Not assigned</span>
                          )}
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
                              {order.status.replace("_", " ")}
                            </span>
                          </div>
                        </td>
                        <td className="p-4">
                          <span className="font-medium">{formatPrice(order.total)}</span>
                        </td>
                        <td className="p-4">
                          <span className="text-muted-foreground text-sm">
                            {order.placed_at
                              ? new Date(order.placed_at).toLocaleString()
                              : "—"}
                          </span>
                        </td>
                        <td className="p-4">
                          <div className="flex items-center justify-end gap-2">
                            <Link href={`/orders/${order.id}`}>
                              <Button size="sm" variant="ghost">
                                <Eye className="w-4 h-4" />
                              </Button>
                            </Link>
                            <div className="relative">
                              <Button
                                size="sm"
                                variant="ghost"
                                onClick={() =>
                                  setSelectedOrder(
                                    selectedOrder === order.id ? null : order.id
                                  )
                                }
                              >
                                <MoreHorizontal className="w-4 h-4" />
                              </Button>

                              {selectedOrder === order.id && (
                                <>
                                  <div
                                    className="fixed inset-0 z-40"
                                    onClick={() => setSelectedOrder(null)}
                                  />
                                  <div className="absolute right-0 top-full mt-1 w-48 bg-card rounded-lg border border-border shadow-lg z-50">
                                    <div className="p-1">
                                      <Link
                                        href={`/orders/${order.id}`}
                                        className="w-full flex items-center gap-2 px-3 py-2 text-sm hover:bg-secondary rounded-md"
                                      >
                                        <Eye className="w-4 h-4" />
                                        View Details
                                      </Link>
                                      {order.status !== "delivered" &&
                                        order.status !== "cancelled" && (
                                          <button className="w-full flex items-center gap-2 px-3 py-2 text-sm text-red-600 hover:bg-secondary rounded-md">
                                            <XCircle className="w-4 h-4" />
                                            Cancel Order
                                          </button>
                                        )}
                                      <Link
                                        href={`/admin/disputes?order=${order.id}`}
                                        className="w-full flex items-center gap-2 px-3 py-2 text-sm text-orange-600 hover:bg-secondary rounded-md"
                                      >
                                        <AlertTriangle className="w-4 h-4" />
                                        Open Dispute
                                      </Link>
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
              Showing {filteredOrders.length} of {orders.length} orders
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
