"use client";

import { useState } from "react";
import {
  Clock,
  CheckCircle2,
  XCircle,
  ChefHat,
  Truck,
  Phone,
  MapPin,
  AlertCircle,
  Filter,
  RefreshCw,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn, formatPrice } from "@/lib/utils";

// Mock orders data
const MOCK_ORDERS = [
  {
    id: "ORD-8901",
    customer: {
      name: "John D.",
      phone: "+1 (555) 123-4567",
      address: "123 Main St, Apt 4B",
    },
    items: [
      { name: "Classic Smash Burger", quantity: 1, price: 12.99, modifiers: ["Medium", "No onions"] },
      { name: "Loaded Fries", quantity: 1, price: 6.99, modifiers: [] },
    ],
    subtotal: 19.98,
    deliveryFee: 2.99,
    tip: 4.00,
    total: 26.97,
    status: "pending",
    placedAt: "2025-01-09T14:32:00",
    specialInstructions: "Please include extra napkins",
  },
  {
    id: "ORD-8900",
    customer: {
      name: "Sarah M.",
      phone: "+1 (555) 234-5678",
      address: "456 Oak Ave",
    },
    items: [
      { name: "Double Bacon Burger", quantity: 1, price: 16.99, modifiers: ["Large"] },
      { name: "Onion Rings", quantity: 1, price: 5.99, modifiers: [] },
      { name: "Classic Milkshake", quantity: 1, price: 5.99, modifiers: ["Chocolate"] },
    ],
    subtotal: 28.97,
    deliveryFee: 2.99,
    tip: 5.00,
    total: 36.96,
    status: "preparing",
    placedAt: "2025-01-09T14:25:00",
    acceptedAt: "2025-01-09T14:26:00",
    specialInstructions: "",
  },
  {
    id: "ORD-8899",
    customer: {
      name: "Mike R.",
      phone: "+1 (555) 345-6789",
      address: "789 Pine Rd",
    },
    items: [
      { name: "Veggie Burger", quantity: 2, price: 14.99, modifiers: [] },
    ],
    subtotal: 29.98,
    deliveryFee: 2.99,
    tip: 3.00,
    total: 35.97,
    status: "ready",
    placedAt: "2025-01-09T14:15:00",
    acceptedAt: "2025-01-09T14:16:00",
    preparedAt: "2025-01-09T14:30:00",
    specialInstructions: "Ring doorbell twice",
  },
  {
    id: "ORD-8898",
    customer: {
      name: "Emily K.",
      phone: "+1 (555) 456-7890",
      address: "321 Elm St",
    },
    items: [
      { name: "Classic Smash Burger", quantity: 2, price: 12.99, modifiers: [] },
      { name: "Loaded Fries", quantity: 2, price: 6.99, modifiers: [] },
    ],
    subtotal: 39.96,
    deliveryFee: 2.99,
    tip: 6.00,
    total: 48.95,
    status: "picked_up",
    placedAt: "2025-01-09T14:00:00",
    acceptedAt: "2025-01-09T14:01:00",
    preparedAt: "2025-01-09T14:15:00",
    pickedUpAt: "2025-01-09T14:20:00",
    driver: "David L.",
    specialInstructions: "",
  },
  {
    id: "ORD-8897",
    customer: {
      name: "Tom W.",
      phone: "+1 (555) 567-8901",
      address: "654 Maple Dr",
    },
    items: [
      { name: "BBQ Burger", quantity: 1, price: 15.99, modifiers: [] },
    ],
    subtotal: 15.99,
    deliveryFee: 2.99,
    tip: 2.00,
    total: 20.98,
    status: "delivered",
    placedAt: "2025-01-09T13:30:00",
    deliveredAt: "2025-01-09T14:05:00",
    driver: "Mike S.",
    specialInstructions: "",
  },
];

type OrderStatus = "pending" | "preparing" | "ready" | "picked_up" | "delivered" | "cancelled";

const STATUS_CONFIG: Record<OrderStatus, { label: string; color: string; bgColor: string; icon: typeof Clock }> = {
  pending: { label: "New Order", color: "text-yellow-600", bgColor: "bg-yellow-100", icon: AlertCircle },
  preparing: { label: "Preparing", color: "text-orange-600", bgColor: "bg-orange-100", icon: ChefHat },
  ready: { label: "Ready for Pickup", color: "text-blue-600", bgColor: "bg-blue-100", icon: Clock },
  picked_up: { label: "Out for Delivery", color: "text-purple-600", bgColor: "bg-purple-100", icon: Truck },
  delivered: { label: "Delivered", color: "text-green-600", bgColor: "bg-green-100", icon: CheckCircle2 },
  cancelled: { label: "Cancelled", color: "text-red-600", bgColor: "bg-red-100", icon: XCircle },
};

type FilterType = "all" | "active" | "completed";

export default function RestaurantOrdersPage() {
  const [orders, setOrders] = useState(MOCK_ORDERS);
  const [filter, setFilter] = useState<FilterType>("active");
  const [selectedOrder, setSelectedOrder] = useState<string | null>(null);

  const filteredOrders = orders.filter((order) => {
    if (filter === "active") {
      return ["pending", "preparing", "ready", "picked_up"].includes(order.status);
    }
    if (filter === "completed") {
      return ["delivered", "cancelled"].includes(order.status);
    }
    return true;
  });

  const pendingCount = orders.filter((o) => o.status === "pending").length;
  const activeCount = orders.filter((o) => ["pending", "preparing", "ready", "picked_up"].includes(o.status)).length;

  const updateOrderStatus = (orderId: string, newStatus: OrderStatus) => {
    setOrders((prev) =>
      prev.map((order) =>
        order.id === orderId ? { ...order, status: newStatus } : order
      )
    );
  };

  const formatTime = (dateString: string) => {
    return new Date(dateString).toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "2-digit",
    });
  };

  const getTimeSince = (dateString: string) => {
    const diff = Date.now() - new Date(dateString).getTime();
    const minutes = Math.floor(diff / 60000);
    if (minutes < 1) return "Just now";
    if (minutes < 60) return `${minutes} min ago`;
    const hours = Math.floor(minutes / 60);
    return `${hours}h ${minutes % 60}m ago`;
  };

  const selectedOrderData = orders.find((o) => o.id === selectedOrder);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Orders</h1>
          <p className="text-muted-foreground">
            {activeCount} active order{activeCount !== 1 ? "s" : ""}
            {pendingCount > 0 && (
              <span className="text-yellow-600 font-medium">
                {" "}• {pendingCount} pending
              </span>
            )}
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <RefreshCw className="w-4 h-4 mr-2" />
            Refresh
          </Button>
        </div>
      </div>

      {/* Filters */}
      <div className="flex gap-2">
        {[
          { value: "active", label: "Active", count: activeCount },
          { value: "completed", label: "Completed" },
          { value: "all", label: "All Orders" },
        ].map((tab) => (
          <button
            key={tab.value}
            onClick={() => setFilter(tab.value as FilterType)}
            className={cn(
              "px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-2",
              filter === tab.value
                ? "bg-primary text-primary-foreground"
                : "bg-card hover:bg-secondary"
            )}
          >
            {tab.label}
            {tab.count !== undefined && (
              <span
                className={cn(
                  "px-1.5 py-0.5 rounded-full text-xs",
                  filter === tab.value
                    ? "bg-primary-foreground/20"
                    : "bg-secondary"
                )}
              >
                {tab.count}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Orders List */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {filteredOrders.map((order) => {
          const statusConfig = STATUS_CONFIG[order.status as OrderStatus];
          const StatusIcon = statusConfig.icon;

          return (
            <div
              key={order.id}
              onClick={() => setSelectedOrder(order.id)}
              className={cn(
                "bg-card rounded-xl border-2 p-5 cursor-pointer transition-all",
                selectedOrder === order.id
                  ? "border-primary"
                  : "border-border hover:border-primary/30",
                order.status === "pending" && "ring-2 ring-yellow-400 ring-offset-2"
              )}
            >
              {/* Order Header */}
              <div className="flex items-start justify-between mb-4">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-bold text-lg">{order.id}</span>
                    <span
                      className={cn(
                        "px-2 py-0.5 rounded-full text-xs font-medium",
                        statusConfig.bgColor,
                        statusConfig.color
                      )}
                    >
                      {statusConfig.label}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {order.customer.name} • {getTimeSince(order.placedAt)}
                  </p>
                </div>
                <p className="text-xl font-bold">{formatPrice(order.total)}</p>
              </div>

              {/* Items */}
              <div className="space-y-2 mb-4">
                {order.items.map((item, idx) => (
                  <div key={idx} className="flex justify-between text-sm">
                    <span>
                      {item.quantity}x {item.name}
                      {item.modifiers.length > 0 && (
                        <span className="text-muted-foreground">
                          {" "}({item.modifiers.join(", ")})
                        </span>
                      )}
                    </span>
                    <span>{formatPrice(item.price * item.quantity)}</span>
                  </div>
                ))}
              </div>

              {/* Special Instructions */}
              {order.specialInstructions && (
                <div className="mb-4 p-3 bg-yellow-50 rounded-lg text-sm">
                  <p className="font-medium text-yellow-800">Special Instructions:</p>
                  <p className="text-yellow-700">{order.specialInstructions}</p>
                </div>
              )}

              {/* Actions */}
              <div className="flex gap-2">
                {order.status === "pending" && (
                  <>
                    <Button
                      className="flex-1"
                      onClick={(e) => {
                        e.stopPropagation();
                        updateOrderStatus(order.id, "preparing");
                      }}
                    >
                      <CheckCircle2 className="w-4 h-4 mr-2" />
                      Accept Order
                    </Button>
                    <Button
                      variant="outline"
                      onClick={(e) => {
                        e.stopPropagation();
                        updateOrderStatus(order.id, "cancelled");
                      }}
                    >
                      <XCircle className="w-4 h-4" />
                    </Button>
                  </>
                )}
                {order.status === "preparing" && (
                  <Button
                    className="flex-1"
                    onClick={(e) => {
                      e.stopPropagation();
                      updateOrderStatus(order.id, "ready");
                    }}
                  >
                    <CheckCircle2 className="w-4 h-4 mr-2" />
                    Mark Ready
                  </Button>
                )}
                {order.status === "ready" && (
                  <div className="flex-1 text-center text-sm text-muted-foreground">
                    Waiting for driver pickup
                  </div>
                )}
                {order.status === "picked_up" && (
                  <div className="flex items-center gap-2 text-sm text-purple-600">
                    <Truck className="w-4 h-4" />
                    Driver: {order.driver}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Empty State */}
      {filteredOrders.length === 0 && (
        <div className="text-center py-16 bg-card rounded-xl border border-border">
          <CheckCircle2 className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
          <h3 className="text-lg font-semibold mb-2">No orders</h3>
          <p className="text-muted-foreground">
            {filter === "active"
              ? "No active orders right now"
              : filter === "completed"
              ? "No completed orders yet"
              : "No orders found"}
          </p>
        </div>
      )}

      {/* Order Detail Sidebar */}
      {selectedOrderData && (
        <div className="fixed inset-y-0 right-0 w-full max-w-md bg-card border-l border-border shadow-xl z-50 overflow-y-auto lg:relative lg:shadow-none lg:border-0">
          <div className="sticky top-0 bg-card border-b border-border p-4 flex items-center justify-between">
            <h2 className="font-bold text-lg">Order Details</h2>
            <button
              onClick={() => setSelectedOrder(null)}
              className="p-2 hover:bg-secondary rounded-lg"
            >
              <XCircle className="w-5 h-5" />
            </button>
          </div>

          <div className="p-4 space-y-6">
            {/* Status */}
            <div className="flex items-center gap-3">
              <div
                className={cn(
                  "w-10 h-10 rounded-full flex items-center justify-center",
                  STATUS_CONFIG[selectedOrderData.status as OrderStatus].bgColor
                )}
              >
                {(() => {
                  const Icon = STATUS_CONFIG[selectedOrderData.status as OrderStatus].icon;
                  return <Icon className={cn("w-5 h-5", STATUS_CONFIG[selectedOrderData.status as OrderStatus].color)} />;
                })()}
              </div>
              <div>
                <p className="font-medium">{selectedOrderData.id}</p>
                <p className={cn("text-sm", STATUS_CONFIG[selectedOrderData.status as OrderStatus].color)}>
                  {STATUS_CONFIG[selectedOrderData.status as OrderStatus].label}
                </p>
              </div>
            </div>

            {/* Customer */}
            <div className="space-y-3">
              <h3 className="font-semibold">Customer</h3>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                  <span className="font-medium text-primary">
                    {selectedOrderData.customer.name.charAt(0)}
                  </span>
                </div>
                <div className="flex-1">
                  <p className="font-medium">{selectedOrderData.customer.name}</p>
                  <p className="text-sm text-muted-foreground">{selectedOrderData.customer.phone}</p>
                </div>
                <button className="p-2 hover:bg-secondary rounded-lg">
                  <Phone className="w-5 h-5" />
                </button>
              </div>
              <div className="flex items-start gap-2 text-sm">
                <MapPin className="w-4 h-4 mt-0.5 text-muted-foreground shrink-0" />
                <span>{selectedOrderData.customer.address}</span>
              </div>
            </div>

            {/* Items */}
            <div className="space-y-3">
              <h3 className="font-semibold">Items</h3>
              <div className="space-y-2">
                {selectedOrderData.items.map((item, idx) => (
                  <div key={idx} className="flex justify-between">
                    <div>
                      <p>{item.quantity}x {item.name}</p>
                      {item.modifiers.length > 0 && (
                        <p className="text-sm text-muted-foreground">
                          {item.modifiers.join(", ")}
                        </p>
                      )}
                    </div>
                    <span className="font-medium">{formatPrice(item.price * item.quantity)}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Payment Summary */}
            <div className="space-y-2 pt-4 border-t border-border">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Subtotal</span>
                <span>{formatPrice(selectedOrderData.subtotal)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Delivery Fee</span>
                <span>{formatPrice(selectedOrderData.deliveryFee)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Tip</span>
                <span>{formatPrice(selectedOrderData.tip)}</span>
              </div>
              <div className="flex justify-between font-bold pt-2 border-t border-border">
                <span>Total</span>
                <span>{formatPrice(selectedOrderData.total)}</span>
              </div>
            </div>

            {/* Timeline */}
            <div className="space-y-3">
              <h3 className="font-semibold">Timeline</h3>
              <div className="space-y-3 text-sm">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-green-500" />
                  <span>Order placed</span>
                  <span className="text-muted-foreground ml-auto">
                    {formatTime(selectedOrderData.placedAt)}
                  </span>
                </div>
                {selectedOrderData.acceptedAt && (
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-green-500" />
                    <span>Accepted</span>
                    <span className="text-muted-foreground ml-auto">
                      {formatTime(selectedOrderData.acceptedAt)}
                    </span>
                  </div>
                )}
                {selectedOrderData.preparedAt && (
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-green-500" />
                    <span>Ready for pickup</span>
                    <span className="text-muted-foreground ml-auto">
                      {formatTime(selectedOrderData.preparedAt)}
                    </span>
                  </div>
                )}
                {selectedOrderData.pickedUpAt && (
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-green-500" />
                    <span>Picked up by driver</span>
                    <span className="text-muted-foreground ml-auto">
                      {formatTime(selectedOrderData.pickedUpAt)}
                    </span>
                  </div>
                )}
                {selectedOrderData.deliveredAt && (
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-green-500" />
                    <span>Delivered</span>
                    <span className="text-muted-foreground ml-auto">
                      {formatTime(selectedOrderData.deliveredAt)}
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
