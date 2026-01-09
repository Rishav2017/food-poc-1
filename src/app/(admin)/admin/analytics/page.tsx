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
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn, formatPrice } from "@/lib/utils";

// Mock analytics data
const MOCK_REVENUE_DATA = [
  { date: "Jan 1", revenue: 4250, orders: 142 },
  { date: "Jan 2", revenue: 3890, orders: 128 },
  { date: "Jan 3", revenue: 5120, orders: 167 },
  { date: "Jan 4", revenue: 4780, orders: 155 },
  { date: "Jan 5", revenue: 6200, orders: 198 },
  { date: "Jan 6", revenue: 5890, orders: 185 },
  { date: "Jan 7", revenue: 7100, orders: 223 },
];

const MOCK_TOP_RESTAURANTS = [
  { name: "Burger Palace", orders: 342, revenue: 12450.50 },
  { name: "Sushi Master", orders: 298, revenue: 18920.00 },
  { name: "Pizza Heaven", orders: 276, revenue: 9850.25 },
  { name: "Thai Spice", orders: 234, revenue: 8720.00 },
  { name: "Taco Fiesta", orders: 198, revenue: 6540.75 },
];

const MOCK_TOP_CUISINES = [
  { cuisine: "American", orders: 2450, percentage: 28 },
  { cuisine: "Japanese", orders: 1890, percentage: 22 },
  { cuisine: "Italian", orders: 1560, percentage: 18 },
  { cuisine: "Mexican", orders: 1230, percentage: 14 },
  { cuisine: "Thai", orders: 980, percentage: 11 },
  { cuisine: "Other", orders: 610, percentage: 7 },
];

const MOCK_PEAK_HOURS = [
  { hour: "11 AM", orders: 89 },
  { hour: "12 PM", orders: 156 },
  { hour: "1 PM", orders: 134 },
  { hour: "5 PM", orders: 98 },
  { hour: "6 PM", orders: 178 },
  { hour: "7 PM", orders: 201 },
  { hour: "8 PM", orders: 167 },
  { hour: "9 PM", orders: 112 },
];

const MOCK_METRICS = {
  revenue: { value: 48250.80, change: 12.5 },
  orders: { value: 1847, change: 8.2 },
  avgOrderValue: { value: 26.12, change: 3.8 },
  newUsers: { value: 324, change: 15.3 },
  repeatRate: { value: 42.5, change: -2.1 },
  deliveryTime: { value: 28, change: -5.2 },
};

type TimeRange = "7d" | "30d" | "90d" | "12m";

export default function AnalyticsPage() {
  const [timeRange, setTimeRange] = useState<TimeRange>("7d");

  const maxRevenue = Math.max(...MOCK_REVENUE_DATA.map((d) => d.revenue));
  const maxOrders = Math.max(...MOCK_PEAK_HOURS.map((d) => d.orders));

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
          {(["7d", "30d", "90d", "12m"] as const).map((range) => (
            <button
              key={range}
              onClick={() => setTimeRange(range)}
              className={cn(
                "px-3 py-1.5 text-sm font-medium rounded-md transition-colors",
                timeRange === range
                  ? "bg-background shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              {range === "7d"
                ? "7 Days"
                : range === "30d"
                ? "30 Days"
                : range === "90d"
                ? "90 Days"
                : "12 Months"}
            </button>
          ))}
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        <div className="bg-card rounded-xl border border-border p-4">
          <div className="flex items-center justify-between mb-2">
            <DollarSign className="w-5 h-5 text-green-600" />
            <div
              className={cn(
                "flex items-center text-xs font-medium",
                MOCK_METRICS.revenue.change >= 0
                  ? "text-green-600"
                  : "text-red-600"
              )}
            >
              {MOCK_METRICS.revenue.change >= 0 ? (
                <ArrowUpRight className="w-3 h-3" />
              ) : (
                <ArrowDownRight className="w-3 h-3" />
              )}
              {Math.abs(MOCK_METRICS.revenue.change)}%
            </div>
          </div>
          <p className="text-lg font-bold">{formatPrice(MOCK_METRICS.revenue.value)}</p>
          <p className="text-xs text-muted-foreground">Revenue</p>
        </div>

        <div className="bg-card rounded-xl border border-border p-4">
          <div className="flex items-center justify-between mb-2">
            <ShoppingBag className="w-5 h-5 text-blue-600" />
            <div
              className={cn(
                "flex items-center text-xs font-medium",
                MOCK_METRICS.orders.change >= 0
                  ? "text-green-600"
                  : "text-red-600"
              )}
            >
              {MOCK_METRICS.orders.change >= 0 ? (
                <ArrowUpRight className="w-3 h-3" />
              ) : (
                <ArrowDownRight className="w-3 h-3" />
              )}
              {Math.abs(MOCK_METRICS.orders.change)}%
            </div>
          </div>
          <p className="text-lg font-bold">{MOCK_METRICS.orders.value.toLocaleString()}</p>
          <p className="text-xs text-muted-foreground">Orders</p>
        </div>

        <div className="bg-card rounded-xl border border-border p-4">
          <div className="flex items-center justify-between mb-2">
            <TrendingUp className="w-5 h-5 text-purple-600" />
            <div
              className={cn(
                "flex items-center text-xs font-medium",
                MOCK_METRICS.avgOrderValue.change >= 0
                  ? "text-green-600"
                  : "text-red-600"
              )}
            >
              {MOCK_METRICS.avgOrderValue.change >= 0 ? (
                <ArrowUpRight className="w-3 h-3" />
              ) : (
                <ArrowDownRight className="w-3 h-3" />
              )}
              {Math.abs(MOCK_METRICS.avgOrderValue.change)}%
            </div>
          </div>
          <p className="text-lg font-bold">{formatPrice(MOCK_METRICS.avgOrderValue.value)}</p>
          <p className="text-xs text-muted-foreground">Avg. Order</p>
        </div>

        <div className="bg-card rounded-xl border border-border p-4">
          <div className="flex items-center justify-between mb-2">
            <Users className="w-5 h-5 text-orange-600" />
            <div
              className={cn(
                "flex items-center text-xs font-medium",
                MOCK_METRICS.newUsers.change >= 0
                  ? "text-green-600"
                  : "text-red-600"
              )}
            >
              {MOCK_METRICS.newUsers.change >= 0 ? (
                <ArrowUpRight className="w-3 h-3" />
              ) : (
                <ArrowDownRight className="w-3 h-3" />
              )}
              {Math.abs(MOCK_METRICS.newUsers.change)}%
            </div>
          </div>
          <p className="text-lg font-bold">{MOCK_METRICS.newUsers.value}</p>
          <p className="text-xs text-muted-foreground">New Users</p>
        </div>

        <div className="bg-card rounded-xl border border-border p-4">
          <div className="flex items-center justify-between mb-2">
            <Store className="w-5 h-5 text-pink-600" />
            <div
              className={cn(
                "flex items-center text-xs font-medium",
                MOCK_METRICS.repeatRate.change >= 0
                  ? "text-green-600"
                  : "text-red-600"
              )}
            >
              {MOCK_METRICS.repeatRate.change >= 0 ? (
                <ArrowUpRight className="w-3 h-3" />
              ) : (
                <ArrowDownRight className="w-3 h-3" />
              )}
              {Math.abs(MOCK_METRICS.repeatRate.change)}%
            </div>
          </div>
          <p className="text-lg font-bold">{MOCK_METRICS.repeatRate.value}%</p>
          <p className="text-xs text-muted-foreground">Repeat Rate</p>
        </div>

        <div className="bg-card rounded-xl border border-border p-4">
          <div className="flex items-center justify-between mb-2">
            <Calendar className="w-5 h-5 text-cyan-600" />
            <div
              className={cn(
                "flex items-center text-xs font-medium",
                MOCK_METRICS.deliveryTime.change <= 0
                  ? "text-green-600"
                  : "text-red-600"
              )}
            >
              {MOCK_METRICS.deliveryTime.change <= 0 ? (
                <ArrowDownRight className="w-3 h-3" />
              ) : (
                <ArrowUpRight className="w-3 h-3" />
              )}
              {Math.abs(MOCK_METRICS.deliveryTime.change)}%
            </div>
          </div>
          <p className="text-lg font-bold">{MOCK_METRICS.deliveryTime.value} min</p>
          <p className="text-xs text-muted-foreground">Avg. Delivery</p>
        </div>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Revenue Chart */}
        <div className="bg-card rounded-xl border border-border p-6">
          <h3 className="font-semibold mb-4">Revenue Trend</h3>
          <div className="h-64 flex items-end gap-2">
            {MOCK_REVENUE_DATA.map((day, index) => (
              <div key={day.date} className="flex-1 flex flex-col items-center gap-2">
                <div
                  className="w-full bg-primary rounded-t transition-all hover:bg-primary/80"
                  style={{ height: `${(day.revenue / maxRevenue) * 200}px` }}
                  title={`${day.date}: ${formatPrice(day.revenue)}`}
                />
                <span className="text-xs text-muted-foreground">{day.date.split(" ")[1]}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Peak Hours */}
        <div className="bg-card rounded-xl border border-border p-6">
          <h3 className="font-semibold mb-4">Peak Hours</h3>
          <div className="h-64 flex items-end gap-2">
            {MOCK_PEAK_HOURS.map((hour) => (
              <div key={hour.hour} className="flex-1 flex flex-col items-center gap-2">
                <div
                  className="w-full bg-orange-500 rounded-t transition-all hover:bg-orange-400"
                  style={{ height: `${(hour.orders / maxOrders) * 200}px` }}
                  title={`${hour.hour}: ${hour.orders} orders`}
                />
                <span className="text-xs text-muted-foreground whitespace-nowrap">
                  {hour.hour.replace(" ", "")}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top Restaurants */}
        <div className="bg-card rounded-xl border border-border">
          <div className="p-4 border-b border-border">
            <h3 className="font-semibold">Top Restaurants</h3>
          </div>
          <div className="divide-y divide-border">
            {MOCK_TOP_RESTAURANTS.map((restaurant, index) => (
              <div key={restaurant.name} className="p-4 flex items-center gap-4">
                <span className="w-6 h-6 rounded-full bg-secondary flex items-center justify-center text-sm font-medium">
                  {index + 1}
                </span>
                <div className="flex-1">
                  <p className="font-medium">{restaurant.name}</p>
                  <p className="text-sm text-muted-foreground">
                    {restaurant.orders} orders
                  </p>
                </div>
                <p className="font-semibold text-green-600">
                  {formatPrice(restaurant.revenue)}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Top Cuisines */}
        <div className="bg-card rounded-xl border border-border">
          <div className="p-4 border-b border-border">
            <h3 className="font-semibold">Popular Cuisines</h3>
          </div>
          <div className="p-4 space-y-4">
            {MOCK_TOP_CUISINES.map((cuisine) => (
              <div key={cuisine.cuisine}>
                <div className="flex items-center justify-between mb-1">
                  <span className="font-medium">{cuisine.cuisine}</span>
                  <span className="text-sm text-muted-foreground">
                    {cuisine.orders.toLocaleString()} orders ({cuisine.percentage}%)
                  </span>
                </div>
                <div className="w-full h-2 bg-secondary rounded-full overflow-hidden">
                  <div
                    className="h-full bg-primary rounded-full transition-all"
                    style={{ width: `${cuisine.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
