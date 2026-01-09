"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ChevronRight, Clock, MapPin, Package, CheckCircle2, XCircle, Truck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn, formatPrice } from "@/lib/utils";

// Mock order data - in real app, fetch from API
const MOCK_ORDERS = [
  {
    id: "ORD-7829",
    status: "delivered",
    restaurant: {
      name: "Burger Palace",
      image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=200",
    },
    items: [
      { name: "Classic Smash Burger", quantity: 2 },
      { name: "Loaded Fries", quantity: 1 },
    ],
    total: 34.97,
    deliveredAt: "2025-01-09T14:30:00",
    deliveryAddress: "123 Main St, Apt 4B",
  },
  {
    id: "ORD-7814",
    status: "in_progress",
    restaurant: {
      name: "Pizza Heaven",
      image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=200",
    },
    items: [
      { name: "Margherita Pizza", quantity: 1 },
      { name: "Garlic Knots", quantity: 1 },
    ],
    total: 24.99,
    estimatedDelivery: "25-35 min",
    deliveryAddress: "123 Main St, Apt 4B",
  },
  {
    id: "ORD-7801",
    status: "cancelled",
    restaurant: {
      name: "Taco Fiesta",
      image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=200",
    },
    items: [
      { name: "Carnitas Tacos", quantity: 3 },
    ],
    total: 14.97,
    cancelledAt: "2025-01-08T18:45:00",
    cancelReason: "Restaurant was too busy",
    deliveryAddress: "456 Oak Ave",
  },
  {
    id: "ORD-7788",
    status: "delivered",
    restaurant: {
      name: "Sushi Master",
      image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=200",
    },
    items: [
      { name: "Dragon Roll", quantity: 2 },
      { name: "Miso Soup", quantity: 2 },
      { name: "Edamame", quantity: 1 },
    ],
    total: 42.99,
    deliveredAt: "2025-01-07T19:15:00",
    deliveryAddress: "123 Main St, Apt 4B",
  },
  {
    id: "ORD-7775",
    status: "delivered",
    restaurant: {
      name: "Thai Delight",
      image: "https://images.unsplash.com/photo-1559314809-0d155014e29e?w=200",
    },
    items: [
      { name: "Pad Thai", quantity: 1 },
      { name: "Green Curry", quantity: 1 },
    ],
    total: 28.99,
    deliveredAt: "2025-01-06T20:00:00",
    deliveryAddress: "123 Main St, Apt 4B",
  },
];

type OrderStatus = "in_progress" | "delivered" | "cancelled";

const STATUS_CONFIG: Record<OrderStatus, { label: string; icon: typeof Package; color: string; bgColor: string }> = {
  in_progress: {
    label: "In Progress",
    icon: Truck,
    color: "text-primary",
    bgColor: "bg-primary/10",
  },
  delivered: {
    label: "Delivered",
    icon: CheckCircle2,
    color: "text-green-600",
    bgColor: "bg-green-100",
  },
  cancelled: {
    label: "Cancelled",
    icon: XCircle,
    color: "text-red-600",
    bgColor: "bg-red-100",
  },
};

type FilterType = "all" | "in_progress" | "delivered" | "cancelled";

export default function OrdersPage() {
  const [filter, setFilter] = useState<FilterType>("all");

  const filteredOrders = filter === "all"
    ? MOCK_ORDERS
    : MOCK_ORDERS.filter((order) => order.status === filter);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffDays = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60 * 24));

    if (diffDays === 0) {
      return `Today at ${date.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" })}`;
    } else if (diffDays === 1) {
      return `Yesterday at ${date.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" })}`;
    } else if (diffDays < 7) {
      return date.toLocaleDateString("en-US", { weekday: "long", hour: "numeric", minute: "2-digit" });
    }
    return date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
  };

  const getItemsSummary = (items: { name: string; quantity: number }[]) => {
    const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
    if (items.length === 1) {
      return `${items[0].quantity}x ${items[0].name}`;
    }
    return `${totalItems} items`;
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-background/95 backdrop-blur-md border-b border-border">
        <div className="max-w-2xl mx-auto px-4 py-4">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center hover:bg-secondary/80 transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
            </Link>
            <h1 className="text-xl font-bold">Your Orders</h1>
          </div>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-4 py-6">
        {/* Filter Tabs */}
        <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
          {[
            { value: "all", label: "All" },
            { value: "in_progress", label: "In Progress" },
            { value: "delivered", label: "Delivered" },
            { value: "cancelled", label: "Cancelled" },
          ].map((tab) => (
            <button
              key={tab.value}
              onClick={() => setFilter(tab.value as FilterType)}
              className={cn(
                "px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors",
                filter === tab.value
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Orders List */}
        {filteredOrders.length === 0 ? (
          <div className="text-center py-12">
            <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-secondary flex items-center justify-center">
              <Package className="w-10 h-10 text-muted-foreground" />
            </div>
            <h2 className="text-lg font-semibold mb-2">No orders found</h2>
            <p className="text-muted-foreground mb-6">
              {filter === "all"
                ? "You haven't placed any orders yet"
                : `You don't have any ${filter.replace("_", " ")} orders`}
            </p>
            <Link href="/">
              <Button>Browse Restaurants</Button>
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredOrders.map((order) => {
              const statusConfig = STATUS_CONFIG[order.status as OrderStatus];
              const StatusIcon = statusConfig.icon;

              return (
                <Link
                  key={order.id}
                  href={`/orders/${order.id}`}
                  className="block bg-card rounded-2xl border border-border p-4 hover:border-primary/30 transition-colors"
                >
                  <div className="flex gap-4">
                    {/* Restaurant Image */}
                    <div className="relative w-20 h-20 rounded-xl overflow-hidden bg-muted shrink-0">
                      <Image
                        src={order.restaurant.image}
                        alt={order.restaurant.name}
                        fill
                        className="object-cover"
                      />
                    </div>

                    {/* Order Details */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2 mb-1">
                        <h3 className="font-semibold truncate">{order.restaurant.name}</h3>
                        <ChevronRight className="w-5 h-5 text-muted-foreground shrink-0" />
                      </div>

                      {/* Items Summary */}
                      <p className="text-sm text-muted-foreground mb-2 truncate">
                        {getItemsSummary(order.items)}
                      </p>

                      {/* Status Badge */}
                      <div className="flex items-center justify-between">
                        <div className={cn(
                          "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium",
                          statusConfig.bgColor,
                          statusConfig.color
                        )}>
                          <StatusIcon className="w-3.5 h-3.5" />
                          {statusConfig.label}
                        </div>
                        <span className="font-semibold">{formatPrice(order.total)}</span>
                      </div>

                      {/* Time Info */}
                      <div className="flex items-center gap-1 mt-2 text-xs text-muted-foreground">
                        <Clock className="w-3.5 h-3.5" />
                        {order.status === "in_progress" && (
                          <span>Arriving in {order.estimatedDelivery}</span>
                        )}
                        {order.status === "delivered" && order.deliveredAt && (
                          <span>{formatDate(order.deliveredAt)}</span>
                        )}
                        {order.status === "cancelled" && order.cancelledAt && (
                          <span>Cancelled {formatDate(order.cancelledAt)}</span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* In Progress - Show tracking prompt */}
                  {order.status === "in_progress" && (
                    <div className="mt-4 pt-4 border-t border-border">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2 text-sm">
                          <MapPin className="w-4 h-4 text-primary" />
                          <span className="text-muted-foreground">Delivering to {order.deliveryAddress}</span>
                        </div>
                        <span className="text-sm font-medium text-primary">Track Order</span>
                      </div>
                    </div>
                  )}
                </Link>
              );
            })}
          </div>
        )}

        {/* Reorder Section - Only show if there are delivered orders */}
        {MOCK_ORDERS.some((o) => o.status === "delivered") && filter === "all" && (
          <section className="mt-8">
            <h2 className="text-lg font-semibold mb-4">Order Again</h2>
            <div className="grid grid-cols-2 gap-3">
              {MOCK_ORDERS.filter((o) => o.status === "delivered")
                .slice(0, 4)
                .map((order) => (
                  <Link
                    key={order.id}
                    href={`/restaurant/${order.restaurant.name.toLowerCase().replace(/\s+/g, "-")}`}
                    className="bg-card rounded-xl border border-border p-3 hover:border-primary/30 transition-colors"
                  >
                    <div className="relative w-full h-16 rounded-lg overflow-hidden bg-muted mb-2">
                      <Image
                        src={order.restaurant.image}
                        alt={order.restaurant.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <p className="text-sm font-medium truncate">{order.restaurant.name}</p>
                    <p className="text-xs text-muted-foreground">{order.items.length} items</p>
                  </Link>
                ))}
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
