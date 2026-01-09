"use client";

import { useState } from "react";
import Link from "next/link";
import {
  DollarSign,
  ShoppingBag,
  Users,
  Store,
  TrendingUp,
  TrendingDown,
  ArrowRight,
  Clock,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Truck,
  Loader2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn, formatPrice } from "@/lib/utils";
import { useAdminStats, useOrders } from "@/lib/hooks/useApi";

type TimeRange = "today" | "week" | "month" | "year";

const STATUS_STYLES: Record<string, { bg: string; text: string; icon: React.ComponentType<{ className?: string }> }> = {
  delivered: { bg: "bg-green-100", text: "text-green-700", icon: CheckCircle2 },
  picked_up: { bg: "bg-blue-100", text: "text-blue-700", icon: Truck },
  preparing: { bg: "bg-yellow-100", text: "text-yellow-700", icon: Clock },
  ready: { bg: "bg-indigo-100", text: "text-indigo-700", icon: CheckCircle2 },
  pending: { bg: "bg-gray-100", text: "text-gray-700", icon: Clock },
  accepted: { bg: "bg-blue-100", text: "text-blue-700", icon: CheckCircle2 },
  cancelled: { bg: "bg-red-100", text: "text-red-700", icon: XCircle },
};

// Mock activity for now (would need a separate API endpoint)
const MOCK_ACTIVITY = [
  {
    id: "1",
    type: "restaurant_approved",
    message: "Thai Garden was approved",
    time: "10 min ago",
  },
  {
    id: "2",
    type: "dispute_resolved",
    message: "Dispute #1234 was resolved with refund",
    time: "25 min ago",
  },
  {
    id: "3",
    type: "driver_verified",
    message: "Driver James K. was verified",
    time: "1 hour ago",
  },
  {
    id: "4",
    type: "promo_created",
    message: "Promo code SAVE20 was created",
    time: "2 hours ago",
  },
  {
    id: "5",
    type: "user_banned",
    message: "User flagged for fraud was banned",
    time: "3 hours ago",
  },
];

export default function AdminDashboardPage() {
  const [timeRange, setTimeRange] = useState<TimeRange>("month");

  // Fetch stats from API
  const { stats, loading: statsLoading, error: statsError } = useAdminStats();

  // Fetch recent orders
  const { orders: recentOrders, loading: ordersLoading } = useOrders({ limit: 5 });

  // Use API stats or fallback to defaults
  const displayStats = {
    revenue: {
      value: stats?.totalRevenue || 0,
      change: 12.5, // Would need historical data for actual change
      period: "vs last month",
    },
    orders: {
      value: stats?.totalOrders || 0,
      change: 8.2,
      period: "vs last month",
    },
    users: {
      value: stats?.totalUsers || 0,
      change: 15.3,
      period: "vs last month",
    },
    restaurants: {
      value: stats?.totalRestaurants || 0,
      change: 5.1,
      period: "vs last month",
    },
  };

  const pending = {
    restaurants: stats?.pendingRestaurants || 0,
    drivers: stats?.pendingDrivers || 0,
    disputes: 0, // Would need disputes count from API
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Dashboard</h1>
          <p className="text-muted-foreground">
            Welcome back! Here&apos;s what&apos;s happening today.
          </p>
        </div>

        {/* Time Range Selector */}
        <div className="flex gap-1 p-1 bg-secondary rounded-lg">
          {(["today", "week", "month", "year"] as const).map((range) => (
            <button
              key={range}
              onClick={() => setTimeRange(range)}
              className={cn(
                "px-3 py-1.5 text-sm font-medium rounded-md transition-colors capitalize",
                timeRange === range
                  ? "bg-background shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              {range}
            </button>
          ))}
        </div>
      </div>

      {/* Pending Alerts */}
      {(pending.restaurants > 0 ||
        pending.drivers > 0 ||
        pending.disputes > 0) && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {pending.restaurants > 0 && (
            <Link
              href="/admin/restaurants/pending"
              className="flex items-center gap-3 p-4 bg-orange-50 border border-orange-200 rounded-xl hover:bg-orange-100 transition-colors"
            >
              <div className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center">
                <Store className="w-5 h-5 text-orange-600" />
              </div>
              <div className="flex-1">
                <p className="font-medium text-orange-900">
                  {pending.restaurants} Restaurants Pending
                </p>
                <p className="text-sm text-orange-700">Review applications</p>
              </div>
              <ArrowRight className="w-5 h-5 text-orange-600" />
            </Link>
          )}

          {pending.drivers > 0 && (
            <Link
              href="/admin/drivers/pending"
              className="flex items-center gap-3 p-4 bg-blue-50 border border-blue-200 rounded-xl hover:bg-blue-100 transition-colors"
            >
              <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
                <Truck className="w-5 h-5 text-blue-600" />
              </div>
              <div className="flex-1">
                <p className="font-medium text-blue-900">
                  {pending.drivers} Drivers Pending
                </p>
                <p className="text-sm text-blue-700">Verify documents</p>
              </div>
              <ArrowRight className="w-5 h-5 text-blue-600" />
            </Link>
          )}

          {pending.disputes > 0 && (
            <Link
              href="/admin/disputes"
              className="flex items-center gap-3 p-4 bg-red-50 border border-red-200 rounded-xl hover:bg-red-100 transition-colors"
            >
              <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center">
                <AlertTriangle className="w-5 h-5 text-red-600" />
              </div>
              <div className="flex-1">
                <p className="font-medium text-red-900">
                  {pending.disputes} Open Disputes
                </p>
                <p className="text-sm text-red-700">Resolve issues</p>
              </div>
              <ArrowRight className="w-5 h-5 text-red-600" />
            </Link>
          )}
        </div>
      )}

      {/* Stats Grid */}
      {statsLoading ? (
        <div className="flex items-center justify-center py-8">
          <Loader2 className="w-8 h-8 animate-spin text-primary" />
        </div>
      ) : statsError ? (
        <div className="text-center py-8 text-destructive">
          Failed to load statistics
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Revenue */}
          <div className="bg-card rounded-xl border border-border p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
                <DollarSign className="w-5 h-5 text-green-600" />
              </div>
              <div
                className={cn(
                  "flex items-center gap-1 text-sm font-medium",
                  displayStats.revenue.change >= 0 ? "text-green-600" : "text-red-600"
                )}
              >
                {displayStats.revenue.change >= 0 ? (
                  <TrendingUp className="w-4 h-4" />
                ) : (
                  <TrendingDown className="w-4 h-4" />
                )}
                {Math.abs(displayStats.revenue.change)}%
              </div>
            </div>
            <p className="text-2xl font-bold">{formatPrice(displayStats.revenue.value)}</p>
            <p className="text-sm text-muted-foreground">Revenue {displayStats.revenue.period}</p>
          </div>

          {/* Orders */}
          <div className="bg-card rounded-xl border border-border p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
                <ShoppingBag className="w-5 h-5 text-blue-600" />
              </div>
              <div
                className={cn(
                  "flex items-center gap-1 text-sm font-medium",
                  displayStats.orders.change >= 0 ? "text-green-600" : "text-red-600"
                )}
              >
                {displayStats.orders.change >= 0 ? (
                  <TrendingUp className="w-4 h-4" />
                ) : (
                  <TrendingDown className="w-4 h-4" />
                )}
                {Math.abs(displayStats.orders.change)}%
              </div>
            </div>
            <p className="text-2xl font-bold">{displayStats.orders.value.toLocaleString()}</p>
            <p className="text-sm text-muted-foreground">Orders {displayStats.orders.period}</p>
          </div>

          {/* Users */}
          <div className="bg-card rounded-xl border border-border p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center">
                <Users className="w-5 h-5 text-purple-600" />
              </div>
              <div
                className={cn(
                  "flex items-center gap-1 text-sm font-medium",
                  displayStats.users.change >= 0 ? "text-green-600" : "text-red-600"
                )}
              >
                {displayStats.users.change >= 0 ? (
                  <TrendingUp className="w-4 h-4" />
                ) : (
                  <TrendingDown className="w-4 h-4" />
                )}
                {Math.abs(displayStats.users.change)}%
              </div>
            </div>
            <p className="text-2xl font-bold">{displayStats.users.value.toLocaleString()}</p>
            <p className="text-sm text-muted-foreground">Users {displayStats.users.period}</p>
          </div>

          {/* Restaurants */}
          <div className="bg-card rounded-xl border border-border p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center">
                <Store className="w-5 h-5 text-orange-600" />
              </div>
              <div
                className={cn(
                  "flex items-center gap-1 text-sm font-medium",
                  displayStats.restaurants.change >= 0 ? "text-green-600" : "text-red-600"
                )}
              >
                {displayStats.restaurants.change >= 0 ? (
                  <TrendingUp className="w-4 h-4" />
                ) : (
                  <TrendingDown className="w-4 h-4" />
                )}
                {Math.abs(displayStats.restaurants.change)}%
              </div>
            </div>
            <p className="text-2xl font-bold">{displayStats.restaurants.value}</p>
            <p className="text-sm text-muted-foreground">
              Restaurants {displayStats.restaurants.period}
            </p>
          </div>
        </div>
      )}

      {/* Two Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Orders */}
        <div className="lg:col-span-2 bg-card rounded-xl border border-border">
          <div className="p-4 border-b border-border flex items-center justify-between">
            <h2 className="font-semibold">Recent Orders</h2>
            <Link
              href="/admin/orders"
              className="text-sm text-primary font-medium flex items-center gap-1"
            >
              View All
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          {ordersLoading ? (
            <div className="p-8 flex items-center justify-center">
              <Loader2 className="w-6 h-6 animate-spin text-muted-foreground" />
            </div>
          ) : recentOrders.length === 0 ? (
            <div className="p-8 text-center text-muted-foreground">
              No orders yet
            </div>
          ) : (
            <div className="divide-y divide-border">
              {recentOrders.map((order) => {
                const statusStyle = STATUS_STYLES[order.status] || STATUS_STYLES.pending;
                const StatusIcon = statusStyle.icon;
                const timeAgo = order.placed_at
                  ? new Date(order.placed_at).toLocaleTimeString()
                  : "Unknown";
                return (
                  <div
                    key={order.id}
                    className="p-4 flex items-center gap-4 hover:bg-secondary/50 transition-colors"
                  >
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-medium">
                          {order.id.substring(0, 8).toUpperCase()}
                        </span>
                        <span className="text-muted-foreground">•</span>
                        <span className="text-sm text-muted-foreground truncate">
                          {order.customer?.name || "Customer"}
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground truncate">
                        {order.restaurant?.name || "Restaurant"}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-medium">{formatPrice(order.total)}</p>
                      <p className="text-xs text-muted-foreground">{timeAgo}</p>
                    </div>
                    <div
                      className={cn(
                        "flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium",
                        statusStyle.bg,
                        statusStyle.text
                      )}
                    >
                      <StatusIcon className="w-3 h-3" />
                      <span className="capitalize">{order.status.replace("_", " ")}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Activity Feed */}
        <div className="bg-card rounded-xl border border-border">
          <div className="p-4 border-b border-border">
            <h2 className="font-semibold">Recent Activity</h2>
          </div>
          <div className="p-4 space-y-4">
            {MOCK_ACTIVITY.map((activity) => (
              <div key={activity.id} className="flex items-start gap-3">
                <div className="w-2 h-2 rounded-full bg-primary mt-2 shrink-0" />
                <div>
                  <p className="text-sm">{activity.message}</p>
                  <p className="text-xs text-muted-foreground">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
