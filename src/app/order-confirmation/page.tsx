"use client";

import { useEffect, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";
import { CheckCircle2, Clock, MapPin, Phone, ChevronRight, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn, formatPrice } from "@/lib/utils";
import { OrderMap } from "@/components/shared/OrderMap";

export default function OrderConfirmationPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const orderId = searchParams.get("orderId");
  
  const [order, setOrder] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showContent, setShowContent] = useState(false);

  useEffect(() => {
    if (!orderId) {
      setError("No order ID provided");
      setLoading(false);
      return;
    }

    const fetchOrder = async () => {
      try {
        const response = await fetch(`/api/orders/${orderId}`);
        const data = await response.json();
        
        if (!response.ok) {
          throw new Error(data.error || "Failed to load order");
        }

        setOrder(data.order);
        setTimeout(() => setShowContent(true), 300);
      } catch (err: any) {
        setError(err.message || "Failed to load order");
      } finally {
        setLoading(false);
      }
    };

    fetchOrder();
  }, [orderId]);

  // Estimated delivery time (25-40 min from now)
  const now = new Date();
  const minDelivery = new Date(now.getTime() + 25 * 60 * 1000);
  const maxDelivery = new Date(now.getTime() + 40 * 60 * 1000);

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  if (error || !order) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center px-4">
        <div className="text-center">
          <p className="text-destructive mb-4">{error || "Order not found"}</p>
          <Link href="/">
            <Button>Back to Home</Button>
          </Link>
        </div>
      </div>
    );
  }

  const deliveryAddress = order.delivery_address || {};
  const restaurantLocation = order.restaurant?.coordinates || null;
  const deliveryLocation = deliveryAddress.coordinates || null;

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Success Header */}
      <div className="bg-gradient-to-br from-green-500 to-emerald-600 text-white py-16 px-4">
        <div className="max-w-lg mx-auto text-center">
          {/* Animated checkmark */}
          <div
            className={cn(
              "w-24 h-24 mx-auto mb-6 rounded-full bg-white/20 flex items-center justify-center transition-all duration-500",
              showContent ? "scale-100 opacity-100" : "scale-50 opacity-0"
            )}
          >
            <CheckCircle2 className="w-14 h-14 text-white" />
          </div>

          <h1
            className={cn(
              "text-3xl font-bold mb-2 transition-all duration-500 delay-100",
              showContent ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
            )}
          >
            Order Placed!
          </h1>

          <p
            className={cn(
              "text-white/90 text-lg transition-all duration-500 delay-200",
              showContent ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
            )}
          >
            Your order has been confirmed
          </p>
        </div>
      </div>

      {/* Order Details */}
      <main className="flex-1 max-w-lg mx-auto w-full px-4 -mt-8">
        <div
          className={cn(
            "bg-card rounded-2xl shadow-lg border border-border overflow-hidden transition-all duration-500 delay-300",
            showContent ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
          )}
        >
          {/* Order ID */}
          <div className="p-6 border-b border-border">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Order Number</p>
                <p className="text-xl font-bold font-mono">#{order.id.substring(0, 8).toUpperCase()}</p>
              </div>
              <div className="px-3 py-1 rounded-full bg-green-100 text-green-700 text-sm font-medium">
                {order.status === "pending" ? "Confirmed" : order.status}
              </div>
            </div>
          </div>

          {/* Estimated Delivery */}
          <div className="p-6 border-b border-border">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                <Clock className="w-6 h-6 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-1">Estimated Delivery</p>
                <p className="text-xl font-semibold">
                  {formatTime(minDelivery)} - {formatTime(maxDelivery)}
                </p>
                <p className="text-sm text-muted-foreground mt-1">
                  {order.status === "pending" ? "Preparing your order" : "Order in progress"}
                </p>
              </div>
            </div>
          </div>

          {/* Delivery Address */}
          <div className="p-6 border-b border-border">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                <MapPin className="w-6 h-6 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-1">Delivering To</p>
                <p className="font-medium">{deliveryAddress.street || "Address"}</p>
                <p className="text-sm text-muted-foreground">
                  {deliveryAddress.city}, {deliveryAddress.state} {deliveryAddress.zipCode}
                </p>
              </div>
            </div>
          </div>

          {/* Order Total */}
          <div className="p-6 border-b border-border">
            <div className="flex items-center justify-between">
              <p className="text-sm text-muted-foreground">Total</p>
              <p className="text-xl font-bold">{formatPrice(order.total)}</p>
            </div>
          </div>

          {/* Contact */}
          <div className="p-6">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                <Phone className="w-6 h-6 text-primary" />
              </div>
              <div className="flex-1">
                <p className="text-sm text-muted-foreground mb-1">Need Help?</p>
                <p className="font-medium">Contact Support</p>
                <p className="text-sm text-muted-foreground">
                  Our team is here to help
                </p>
              </div>
              <ChevronRight className="w-5 h-5 text-muted-foreground" />
            </div>
          </div>
        </div>

        {/* Map Section */}
        {(restaurantLocation || deliveryLocation) && (
          <div
            className={cn(
              "mt-6 bg-card rounded-2xl border border-border overflow-hidden transition-all duration-500 delay-400",
              showContent ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
            )}
          >
            <div className="p-4 border-b border-border">
              <h3 className="font-semibold">Order Location</h3>
              <p className="text-sm text-muted-foreground">
                Track your order on the map
              </p>
            </div>
            <OrderMap
              restaurantLocation={restaurantLocation}
              deliveryLocation={deliveryLocation}
              height="300px"
            />
          </div>
        )}

        {/* Order Progress */}
        <div
          className={cn(
            "mt-6 bg-card rounded-2xl border border-border p-6 transition-all duration-500 delay-400",
            showContent ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
          )}
        >
          <h3 className="font-semibold mb-4">Order Progress</h3>
          <div className="space-y-4">
            {/* Step 1 - Confirmed */}
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-green-500 flex items-center justify-center">
                <CheckCircle2 className="w-5 h-5 text-white" />
              </div>
              <div className="flex-1">
                <p className="font-medium text-green-600">Order Confirmed</p>
                <p className="text-xs text-muted-foreground">
                  {order.placed_at
                    ? new Date(order.placed_at).toLocaleString()
                    : "Just now"}
                </p>
              </div>
            </div>

            {/* Connector */}
            <div className="ml-4 w-0.5 h-4 bg-border" />

            {/* Step 2 - Preparing */}
            <div className="flex items-center gap-3">
              <div
                className={cn(
                  "w-8 h-8 rounded-full flex items-center justify-center",
                  order.status !== "pending"
                    ? "bg-primary text-primary-foreground"
                    : "bg-primary/20"
                )}
              >
                {order.status !== "pending" ? (
                  <CheckCircle2 className="w-5 h-5" />
                ) : (
                  <div className="w-3 h-3 rounded-full bg-primary animate-pulse" />
                )}
              </div>
              <div className="flex-1">
                <p className="font-medium">
                  {order.status !== "pending" ? "Preparing Your Order" : "Preparing Your Order"}
                </p>
                <p className="text-xs text-muted-foreground">
                  {order.status !== "pending" ? "In progress..." : "Waiting..."}
                </p>
              </div>
            </div>

            {/* Connector */}
            <div className="ml-4 w-0.5 h-4 bg-border" />

            {/* Step 3 - Pickup */}
            <div className="flex items-center gap-3">
              <div
                className={cn(
                  "w-8 h-8 rounded-full flex items-center justify-center",
                  ["picked_up", "delivered"].includes(order.status)
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary"
                )}
              >
                {["picked_up", "delivered"].includes(order.status) ? (
                  <CheckCircle2 className="w-5 h-5" />
                ) : (
                  <div className="w-3 h-3 rounded-full bg-muted-foreground/30" />
                )}
              </div>
              <div className="flex-1">
                <p className="font-medium text-muted-foreground">Ready for Pickup</p>
                <p className="text-xs text-muted-foreground">Waiting</p>
              </div>
            </div>

            {/* Connector */}
            <div className="ml-4 w-0.5 h-4 bg-border" />

            {/* Step 4 - Delivered */}
            <div className="flex items-center gap-3">
              <div
                className={cn(
                  "w-8 h-8 rounded-full flex items-center justify-center",
                  order.status === "delivered"
                    ? "bg-green-500 text-white"
                    : "bg-secondary"
                )}
              >
                {order.status === "delivered" ? (
                  <CheckCircle2 className="w-5 h-5" />
                ) : (
                  <div className="w-3 h-3 rounded-full bg-muted-foreground/30" />
                )}
              </div>
              <div className="flex-1">
                <p className="font-medium text-muted-foreground">Delivered</p>
                <p className="text-xs text-muted-foreground">Pending</p>
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div
          className={cn(
            "mt-6 space-y-3 pb-8 transition-all duration-500 delay-500",
            showContent ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
          )}
        >
          <Link href={`/orders/${order.id}`}>
            <Button className="w-full h-14 text-base" size="lg">
              Track Your Order
            </Button>
          </Link>
          <Link href="/">
            <Button variant="outline" className="w-full h-12" size="lg">
              Back to Home
            </Button>
          </Link>
        </div>
      </main>
    </div>
  );
}
