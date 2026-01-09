"use client";

import { useState } from "react";
import {
  DollarSign,
  ShoppingBag,
  TrendingUp,
  TrendingDown,
  Users,
  Store,
  Calendar,
  ArrowUpRight,
  ArrowDownRight,
  Loader2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn, formatPrice } from "@/lib/utils";
import { useAdminStats, useRestaurants, useOrders } from "@/lib/hooks/useApi";

type TimeRange = "today" | "week" | "month" | "year";

export default function AnalyticsPage() {
  const [timeRange, setTimeRange] = useState<TimeRange>("month");

  // Fetch real data
  const { stats, loading: statsLoading } = useAdminStats(timeRange);
  const { restaurants } = useRestaurants();
  const { orders } = useOrders();

  // Calculate metrics from real data
  const metrics = {
    revenue: {
      value: stats?.todayRevenue || 0,
      change: stats?.revenueChange || 0,
    },
    orders: {
      value: stats?.todayOrders || 0,
      change: stats?.ordersChange || 0,
    },
    avgOrderValue: {
      value:
        stats?.todayOrders && stats?.todayOrders > 0
          ? (stats.todayRevenue || 0) / stats.todayOrders
          : 0,
      change: 0, // Would need historical data to calculate
    },
    newUsers: {
      value: 0, // Would need user signup data
      change: 0,
    },
    repeatRate: {
      value: 0, // Would need order history per user
      change: 0,
    },
    deliveryTime: {
      value: 0, // Would need delivery time tracking
      change: 0,
    },
  };

  // Calculate top restaurants by order count (simplified)
  const topRestaurants = restaurants
    .slice(0, 5)
    .map((r) => ({
      name: r.name,
      orders: r.review_count || 0,
      revenue: 0, // Would need order aggregation
    }));

  // Calculate cuisine distribution
  const cuisineCounts = restaurants.reduce((acc, r) => {
    const cuisine = r.cuisine_type || "other";
    acc[cuisine] = (acc[cuisine] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const totalCuisines = Object.values(cuisineCounts).reduce((a, b) => a + b, 0);
  const topCuisines = Object.entries(cuisineCounts)
    .map(([cuisine, count]) => ({
      cuisine: cuisine.replace("_", " "),
      orders: count,
      percentage: totalCuisines > 0 ? Math.round((count / totalCuisines) * 100) : 0,
    }))
    .sort((a, b) => b.percentage - a.percentage)
    .slice(0, 6);

  if (statsLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Analytics</h1>
          <p className="text-muted-foreground">
            Platform performance and insights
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

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {/* Revenue */}
        <div className="bg-card rounded-xl border border-border p-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-muted-foreground">Revenue</span>
            <div
              className={cn(
                "flex items-center gap-1 text-xs font-medium",
                metrics.revenue.change >= 0 ? "text-green-600" : "text-red-600"
              )}
            >
              {metrics.revenue.change >= 0 ? (
                <ArrowUpRight className="w-3 h-3" />
              ) : (
                <ArrowDownRight className="w-3 h-3" />
              )}
              {Math.abs(metrics.revenue.change)}%
            </div>
          </div>
          <p className="text-lg font-bold">{formatPrice(metrics.revenue.value)}</p>
        </div>

        {/* Orders */}
        <div className="bg-card rounded-xl border border-border p-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-muted-foreground">Orders</span>
            <div
              className={cn(
                "flex items-center gap-1 text-xs font-medium",
                metrics.orders.change >= 0 ? "text-green-600" : "text-red-600"
              )}
            >
              {metrics.orders.change >= 0 ? (
                <ArrowUpRight className="w-3 h-3" />
              ) : (
                <ArrowDownRight className="w-3 h-3" />
              )}
              {Math.abs(metrics.orders.change)}%
            </div>
          </div>
          <p className="text-lg font-bold">{metrics.orders.value.toLocaleString()}</p>
        </div>

        {/* Avg Order Value */}
        <div className="bg-card rounded-xl border border-border p-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-muted-foreground">Avg Order Value</span>
            <div
              className={cn(
                "flex items-center gap-1 text-xs font-medium",
                metrics.avgOrderValue.change >= 0 ? "text-green-600" : "text-red-600"
              )}
            >
              {metrics.avgOrderValue.change >= 0 ? (
                <ArrowUpRight className="w-3 h-3" />
              ) : (
                <ArrowDownRight className="w-3 h-3" />
              )}
              {Math.abs(metrics.avgOrderValue.change)}%
            </div>
          </div>
          <p className="text-lg font-bold">{formatPrice(metrics.avgOrderValue.value)}</p>
        </div>

        {/* New Users */}
        <div className="bg-card rounded-xl border border-border p-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-muted-foreground">New Users</span>
            <div
              className={cn(
                "flex items-center gap-1 text-xs font-medium",
                metrics.newUsers.change >= 0 ? "text-green-600" : "text-red-600"
              )}
            >
              {metrics.newUsers.change >= 0 ? (
                <ArrowUpRight className="w-3 h-3" />
              ) : (
                <ArrowDownRight className="w-3 h-3" />
              )}
              {Math.abs(metrics.newUsers.change)}%
            </div>
          </div>
          <p className="text-lg font-bold">{metrics.newUsers.value}</p>
        </div>

        {/* Repeat Rate */}
        <div className="bg-card rounded-xl border border-border p-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-muted-foreground">Repeat Rate</span>
            <div
              className={cn(
                "flex items-center gap-1 text-xs font-medium",
                metrics.repeatRate.change >= 0 ? "text-green-600" : "text-red-600"
              )}
            >
              {metrics.repeatRate.change >= 0 ? (
                <ArrowUpRight className="w-3 h-3" />
              ) : (
                <ArrowDownRight className="w-3 h-3" />
              )}
              {Math.abs(metrics.repeatRate.change)}%
            </div>
          </div>
          <p className="text-lg font-bold">{metrics.repeatRate.value}%</p>
        </div>

        {/* Delivery Time */}
        <div className="bg-card rounded-xl border border-border p-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-muted-foreground">Avg Delivery Time</span>
            <div
              className={cn(
                "flex items-center gap-1 text-xs font-medium",
                metrics.deliveryTime.change <= 0 ? "text-green-600" : "text-red-600"
              )}
            >
              {metrics.deliveryTime.change <= 0 ? (
                <ArrowDownRight className="w-3 h-3" />
              ) : (
                <ArrowUpRight className="w-3 h-3" />
              )}
              {Math.abs(metrics.deliveryTime.change)}%
            </div>
          </div>
          <p className="text-lg font-bold">{metrics.deliveryTime.value} min</p>
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top Restaurants */}
        <div className="bg-card rounded-xl border border-border p-6">
          <h3 className="font-semibold mb-4">Top Restaurants</h3>
          <div className="space-y-4">
            {topRestaurants.length > 0 ? (
              topRestaurants.map((restaurant, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center text-xs font-medium">
                      {index + 1}
                    </div>
                    <div>
                      <p className="font-medium">{restaurant.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {restaurant.orders} orders
                      </p>
                    </div>
                  </div>
                  <p className="font-semibold">{formatPrice(restaurant.revenue)}</p>
                </div>
              ))
            ) : (
              <p className="text-muted-foreground text-center py-4">
                No restaurant data available
              </p>
            )}
          </div>
        </div>

        {/* Top Cuisines */}
        <div className="bg-card rounded-xl border border-border p-6">
          <h3 className="font-semibold mb-4">Top Cuisines</h3>
          <div className="space-y-4">
            {topCuisines.length > 0 ? (
              topCuisines.map((cuisine) => (
                <div key={cuisine.cuisine}>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-medium capitalize">{cuisine.cuisine}</span>
                    <span className="text-sm text-muted-foreground">
                      {cuisine.percentage}%
                    </span>
                  </div>
                  <div className="w-full bg-secondary rounded-full h-2">
                    <div
                      className="bg-primary h-2 rounded-full transition-all"
                      style={{ width: `${cuisine.percentage}%` }}
                    />
                  </div>
                </div>
              ))
            ) : (
              <p className="text-muted-foreground text-center py-4">
                No cuisine data available
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
