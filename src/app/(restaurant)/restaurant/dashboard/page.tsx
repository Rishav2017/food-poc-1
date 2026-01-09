"use client";

import { useState } from "react";
import Link from "next/link";
import {
  DollarSign,
  ShoppingBag,
  TrendingUp,
  TrendingDown,
  Clock,
  Star,
  ArrowRight,
  ChefHat,
  Truck,
  CheckCircle2,
  AlertCircle,
  UtensilsCrossed,
  ClipboardList,
  Settings,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn, formatPrice } from "@/lib/utils";

// Mock stats data
const STATS = {
  todayRevenue: 1247.50,
  todayOrders: 42,
  avgOrderValue: 29.70,
  rating: 4.8,
  revenueChange: 12.5,
  ordersChange: 8.3,
  avgOrderChange: -2.1,
  ratingChange: 0.2,
};

// Mock recent orders
const RECENT_ORDERS = [
  {
    id: "ORD-8901",
    customer: "John D.",
    items: ["Classic Smash Burger", "Loaded Fries"],
    total: 24.97,
    status: "pending",
    time: "2 min ago",
  },
  {
    id: "ORD-8900",
    customer: "Sarah M.",
    items: ["Double Bacon Burger", "Onion Rings", "Milkshake"],
    total: 32.45,
    status: "preparing",
    time: "8 min ago",
  },
  {
    id: "ORD-8899",
    customer: "Mike R.",
    items: ["Veggie Burger"],
    total: 14.99,
    status: "ready",
    time: "15 min ago",
  },
  {
    id: "ORD-8898",
    customer: "Emily K.",
    items: ["Classic Smash Burger x2", "Loaded Fries x2"],
    total: 49.94,
    status: "picked_up",
    time: "22 min ago",
  },
  {
    id: "ORD-8897",
    customer: "David L.",
    items: ["BBQ Burger", "Sweet Potato Fries"],
    total: 21.98,
    status: "delivered",
    time: "45 min ago",
  },
];

// Mock popular items
const POPULAR_ITEMS = [
  { name: "Classic Smash Burger", orders: 156, revenue: 2028.44 },
  { name: "Loaded Fries", orders: 98, revenue: 686.02 },
  { name: "Double Bacon Burger", orders: 87, revenue: 1479.13 },
  { name: "Onion Rings", orders: 72, revenue: 431.28 },
  { name: "BBQ Burger", orders: 65, revenue: 1039.35 },
];

const STATUS_CONFIG = {
  pending: {
    label: "New Order",
    color: "text-yellow-600",
    bgColor: "bg-yellow-100",
    icon: AlertCircle,
  },
  preparing: {
    label: "Preparing",
    color: "text-orange-600",
    bgColor: "bg-orange-100",
    icon: ChefHat,
  },
  ready: {
    label: "Ready",
    color: "text-blue-600",
    bgColor: "bg-blue-100",
    icon: Clock,
  },
  picked_up: {
    label: "Picked Up",
    color: "text-purple-600",
    bgColor: "bg-purple-100",
    icon: Truck,
  },
  delivered: {
    label: "Delivered",
    color: "text-green-600",
    bgColor: "bg-green-100",
    icon: CheckCircle2,
  },
};

type TimeRange = "today" | "week" | "month";

export default function RestaurantDashboardPage() {
  const [timeRange, setTimeRange] = useState<TimeRange>("today");

  const pendingOrdersCount = RECENT_ORDERS.filter(
    (o) => o.status === "pending"
  ).length;

  return (
    <div className="space-y-6">
      {/* Welcome Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Good afternoon!</h1>
          <p className="text-muted-foreground">
            Here's what's happening at Burger Palace today.
          </p>
        </div>
        <div className="flex gap-2">
          {(["today", "week", "month"] as TimeRange[]).map((range) => (
            <button
              key={range}
              onClick={() => setTimeRange(range)}
              className={cn(
                "px-4 py-2 rounded-lg text-sm font-medium transition-colors capitalize",
                timeRange === range
                  ? "bg-primary text-primary-foreground"
                  : "bg-card hover:bg-secondary"
              )}
            >
              {range === "today" ? "Today" : range === "week" ? "This Week" : "This Month"}
            </button>
          ))}
        </div>
      </div>

      {/* Pending Orders Alert */}
      {pendingOrdersCount > 0 && (
        <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-yellow-100 flex items-center justify-center">
              <AlertCircle className="w-5 h-5 text-yellow-600" />
            </div>
            <div>
              <p className="font-medium text-yellow-800">
                {pendingOrdersCount} new order{pendingOrdersCount > 1 ? "s" : ""} waiting
              </p>
              <p className="text-sm text-yellow-700">
                Review and accept to start preparing
              </p>
            </div>
          </div>
          <Link href="/restaurant/orders">
            <Button size="sm" className="bg-yellow-600 hover:bg-yellow-700">
              View Orders
            </Button>
          </Link>
        </div>
      )}

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Revenue */}
        <div className="bg-card rounded-xl border border-border p-5">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm text-muted-foreground">Revenue</span>
            <div className="w-9 h-9 rounded-lg bg-green-100 flex items-center justify-center">
              <DollarSign className="w-5 h-5 text-green-600" />
            </div>
          </div>
          <p className="text-2xl font-bold">{formatPrice(STATS.todayRevenue)}</p>
          <div className="flex items-center gap-1 mt-1">
            {STATS.revenueChange >= 0 ? (
              <TrendingUp className="w-4 h-4 text-green-600" />
            ) : (
              <TrendingDown className="w-4 h-4 text-red-600" />
            )}
            <span
              className={cn(
                "text-sm font-medium",
                STATS.revenueChange >= 0 ? "text-green-600" : "text-red-600"
              )}
            >
              {STATS.revenueChange >= 0 ? "+" : ""}
              {STATS.revenueChange}%
            </span>
            <span className="text-sm text-muted-foreground">vs yesterday</span>
          </div>
        </div>

        {/* Orders */}
        <div className="bg-card rounded-xl border border-border p-5">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm text-muted-foreground">Orders</span>
            <div className="w-9 h-9 rounded-lg bg-blue-100 flex items-center justify-center">
              <ShoppingBag className="w-5 h-5 text-blue-600" />
            </div>
          </div>
          <p className="text-2xl font-bold">{STATS.todayOrders}</p>
          <div className="flex items-center gap-1 mt-1">
            {STATS.ordersChange >= 0 ? (
              <TrendingUp className="w-4 h-4 text-green-600" />
            ) : (
              <TrendingDown className="w-4 h-4 text-red-600" />
            )}
            <span
              className={cn(
                "text-sm font-medium",
                STATS.ordersChange >= 0 ? "text-green-600" : "text-red-600"
              )}
            >
              {STATS.ordersChange >= 0 ? "+" : ""}
              {STATS.ordersChange}%
            </span>
            <span className="text-sm text-muted-foreground">vs yesterday</span>
          </div>
        </div>

        {/* Avg Order Value */}
        <div className="bg-card rounded-xl border border-border p-5">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm text-muted-foreground">Avg. Order</span>
            <div className="w-9 h-9 rounded-lg bg-purple-100 flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-purple-600" />
            </div>
          </div>
          <p className="text-2xl font-bold">{formatPrice(STATS.avgOrderValue)}</p>
          <div className="flex items-center gap-1 mt-1">
            {STATS.avgOrderChange >= 0 ? (
              <TrendingUp className="w-4 h-4 text-green-600" />
            ) : (
              <TrendingDown className="w-4 h-4 text-red-600" />
            )}
            <span
              className={cn(
                "text-sm font-medium",
                STATS.avgOrderChange >= 0 ? "text-green-600" : "text-red-600"
              )}
            >
              {STATS.avgOrderChange >= 0 ? "+" : ""}
              {STATS.avgOrderChange}%
            </span>
            <span className="text-sm text-muted-foreground">vs yesterday</span>
          </div>
        </div>

        {/* Rating */}
        <div className="bg-card rounded-xl border border-border p-5">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm text-muted-foreground">Rating</span>
            <div className="w-9 h-9 rounded-lg bg-yellow-100 flex items-center justify-center">
              <Star className="w-5 h-5 text-yellow-600" />
            </div>
          </div>
          <p className="text-2xl font-bold">{STATS.rating}</p>
          <div className="flex items-center gap-1 mt-1">
            {STATS.ratingChange >= 0 ? (
              <TrendingUp className="w-4 h-4 text-green-600" />
            ) : (
              <TrendingDown className="w-4 h-4 text-red-600" />
            )}
            <span
              className={cn(
                "text-sm font-medium",
                STATS.ratingChange >= 0 ? "text-green-600" : "text-red-600"
              )}
            >
              {STATS.ratingChange >= 0 ? "+" : ""}
              {STATS.ratingChange}
            </span>
            <span className="text-sm text-muted-foreground">this week</span>
          </div>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Orders */}
        <div className="lg:col-span-2 bg-card rounded-xl border border-border">
          <div className="p-5 border-b border-border flex items-center justify-between">
            <h2 className="font-semibold">Recent Orders</h2>
            <Link
              href="/restaurant/orders"
              className="text-sm text-primary hover:underline flex items-center gap-1"
            >
              View All
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="divide-y divide-border">
            {RECENT_ORDERS.map((order) => {
              const statusConfig = STATUS_CONFIG[order.status as keyof typeof STATUS_CONFIG];
              const StatusIcon = statusConfig.icon;

              return (
                <div
                  key={order.id}
                  className="p-4 flex items-center gap-4 hover:bg-secondary/50 transition-colors"
                >
                  <div
                    className={cn(
                      "w-10 h-10 rounded-full flex items-center justify-center shrink-0",
                      statusConfig.bgColor
                    )}
                  >
                    <StatusIcon className={cn("w-5 h-5", statusConfig.color)} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-medium">{order.id}</span>
                      <span className="text-muted-foreground">•</span>
                      <span className="text-sm text-muted-foreground">
                        {order.customer}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground truncate">
                      {order.items.join(", ")}
                    </p>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="font-medium">{formatPrice(order.total)}</p>
                    <p className="text-xs text-muted-foreground">{order.time}</p>
                  </div>
                  <span
                    className={cn(
                      "px-2.5 py-1 rounded-full text-xs font-medium shrink-0",
                      statusConfig.bgColor,
                      statusConfig.color
                    )}
                  >
                    {statusConfig.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Popular Items */}
        <div className="bg-card rounded-xl border border-border">
          <div className="p-5 border-b border-border flex items-center justify-between">
            <h2 className="font-semibold">Popular Items</h2>
            <Link
              href="/restaurant/menu"
              className="text-sm text-primary hover:underline flex items-center gap-1"
            >
              View Menu
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="p-4 space-y-4">
            {POPULAR_ITEMS.map((item, index) => (
              <div key={item.name} className="flex items-center gap-3">
                <span
                  className={cn(
                    "w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium shrink-0",
                    index === 0
                      ? "bg-yellow-100 text-yellow-700"
                      : index === 1
                      ? "bg-gray-100 text-gray-700"
                      : index === 2
                      ? "bg-orange-100 text-orange-700"
                      : "bg-secondary text-muted-foreground"
                  )}
                >
                  {index + 1}
                </span>
                <div className="flex-1 min-w-0">
                  <p className="font-medium truncate">{item.name}</p>
                  <p className="text-sm text-muted-foreground">
                    {item.orders} orders
                  </p>
                </div>
                <span className="font-medium text-green-600">
                  {formatPrice(item.revenue)}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Link
          href="/restaurant/menu"
          className="bg-card rounded-xl border border-border p-5 hover:border-primary/30 transition-colors group"
        >
          <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-3 group-hover:bg-primary/20 transition-colors">
            <UtensilsCrossed className="w-5 h-5 text-primary" />
          </div>
          <h3 className="font-semibold mb-1">Manage Menu</h3>
          <p className="text-sm text-muted-foreground">
            Add items, update prices, manage categories
          </p>
        </Link>

        <Link
          href="/restaurant/orders"
          className="bg-card rounded-xl border border-border p-5 hover:border-primary/30 transition-colors group"
        >
          <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-3 group-hover:bg-primary/20 transition-colors">
            <ClipboardList className="w-5 h-5 text-primary" />
          </div>
          <h3 className="font-semibold mb-1">View Orders</h3>
          <p className="text-sm text-muted-foreground">
            Track and manage incoming orders
          </p>
        </Link>

        <Link
          href="/restaurant/settings"
          className="bg-card rounded-xl border border-border p-5 hover:border-primary/30 transition-colors group"
        >
          <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-3 group-hover:bg-primary/20 transition-colors">
            <Settings className="w-5 h-5 text-primary" />
          </div>
          <h3 className="font-semibold mb-1">Settings</h3>
          <p className="text-sm text-muted-foreground">
            Update hours, delivery zones, profile
          </p>
        </Link>
      </div>
    </div>
  );
}
