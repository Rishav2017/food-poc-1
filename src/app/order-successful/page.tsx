"use client";

import { useEffect, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";
import { CheckCircle2, Clock, MapPin, Phone, ChevronRight, Loader2, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn, formatPrice } from "@/lib/utils";

export default function OrderSuccessfulPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const orderId = searchParams.get("orderId");
  
  const [order, setOrder] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showContent, setShowContent] = useState(false);
  const [timeRemaining, setTimeRemaining] = useState<{ minutes: number; seconds: number } | null>(null);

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

  // Calculate estimated delivery time (25-40 min from order placement)
  const getDeliveryTimes = () => {
    if (!order) {
      const now = new Date();
      return {
        min: new Date(now.getTime() + 25 * 60 * 1000),
        max: new Date(now.getTime() + 40 * 60 * 1000),
      };
    }
    const orderTime = order.placed_at ? new Date(order.placed_at) : new Date();
    return {
      min: new Date(orderTime.getTime() + 25 * 60 * 1000), // 25 minutes
      max: new Date(orderTime.getTime() + 40 * 60 * 1000), // 40 minutes
    };
  };

  const deliveryTimes = getDeliveryTimes();
  const minDeliveryTime = deliveryTimes.min;
  const maxDeliveryTime = deliveryTimes.max;

  // Update countdown timer
  useEffect(() => {
    if (!order) return;

    const updateTimer = () => {
      const currentTime = new Date();
      const orderTime = order.placed_at ? new Date(order.placed_at) : new Date();
      const targetTime = new Date(orderTime.getTime() + 25 * 60 * 1000).getTime();
      const diff = targetTime - currentTime.getTime();

      if (diff > 0) {
        const minutes = Math.floor(diff / 60000);
        const seconds = Math.floor((diff % 60000) / 1000);
        setTimeRemaining({ minutes, seconds });
      } else {
        setTimeRemaining({ minutes: 0, seconds: 0 });
      }
    };

    updateTimer();
    const interval = setInterval(updateTimer, 1000);

    return () => clearInterval(interval);
  }, [order]);

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    });
  };

  const formatTimeRemaining = () => {
    if (!timeRemaining) return "Calculating...";
    if (timeRemaining.minutes <= 0 && timeRemaining.seconds <= 0) {
      return "Arriving soon!";
    }
    return `${timeRemaining.minutes}m ${timeRemaining.seconds}s`;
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

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Success Header with Delivery Time */}
      <div className="bg-gradient-to-br from-green-500 via-emerald-500 to-teal-600 text-white py-20 px-4 relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute inset-0 opacity-10">
          <Sparkles className="absolute top-10 left-10 w-20 h-20 animate-pulse" />
          <Sparkles className="absolute top-32 right-20 w-16 h-16 animate-pulse delay-300" />
          <Sparkles className="absolute bottom-20 left-1/4 w-12 h-12 animate-pulse delay-700" />
        </div>

        <div className="max-w-lg mx-auto text-center relative z-10">
          {/* Animated checkmark */}
          <div
            className={cn(
              "w-28 h-28 mx-auto mb-6 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center transition-all duration-700 shadow-2xl",
              showContent ? "scale-100 opacity-100 rotate-0" : "scale-0 opacity-0 rotate-180"
            )}
          >
            <CheckCircle2 className="w-16 h-16 text-white" />
          </div>

          <h1
            className={cn(
              "text-4xl font-bold mb-3 transition-all duration-500 delay-100",
              showContent ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
            )}
          >
            Order Successful! 🎉
          </h1>

          <p
            className={cn(
              "text-white/90 text-lg mb-8 transition-all duration-500 delay-200",
              showContent ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
            )}
          >
            Your payment was successful and your order is confirmed
          </p>

          {/* Delivery Time Countdown */}
          <div
            className={cn(
              "bg-white/20 backdrop-blur-md rounded-2xl p-6 border border-white/30 transition-all duration-500 delay-300",
              showContent ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
            )}
          >
            <div className="flex items-center justify-center gap-3 mb-2">
              <Clock className="w-6 h-6 text-white" />
              <p className="text-sm text-white/90 font-medium">Estimated Delivery Time</p>
            </div>
            <div className="flex items-baseline justify-center gap-2 mb-3">
              <span className="text-5xl font-bold text-white">
                {timeRemaining ? formatTimeRemaining() : "25-40 min"}
              </span>
            </div>
            <p className="text-sm text-white/80">
              Your order will arrive between{" "}
              <span className="font-semibold">
                {formatTime(minDeliveryTime)} - {formatTime(maxDeliveryTime)}
              </span>
            </p>
            {timeRemaining && timeRemaining.minutes > 0 && (
              <div className="mt-4 pt-4 border-t border-white/20">
                <p className="text-xs text-white/70">
                  Order #{order.id.substring(0, 8).toUpperCase()} • Preparing now
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Order Details */}
      <main className="flex-1 max-w-lg mx-auto w-full px-4 -mt-8">
        <div
          className={cn(
            "bg-card rounded-2xl shadow-lg border border-border overflow-hidden transition-all duration-500 delay-400",
            showContent ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
          )}
        >
          {/* Order Summary */}
          <div className="p-6 border-b border-border">
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-sm text-muted-foreground">Order Number</p>
                <p className="text-xl font-bold font-mono">#{order.id.substring(0, 8).toUpperCase()}</p>
              </div>
              <div className="px-4 py-2 rounded-full bg-green-100 text-green-700 text-sm font-semibold">
                Confirmed
              </div>
            </div>
            <div className="pt-4 border-t border-border">
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Total Paid</span>
                <span className="text-2xl font-bold">{formatPrice(order.total)}</span>
              </div>
            </div>
          </div>

          {/* Delivery Address */}
          <div className="p-6 border-b border-border">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                <MapPin className="w-6 h-6 text-primary" />
              </div>
              <div className="flex-1">
                <p className="text-sm text-muted-foreground mb-1">Delivering To</p>
                <p className="font-medium">{deliveryAddress.street || "Address"}</p>
                <p className="text-sm text-muted-foreground">
                  {deliveryAddress.city}, {deliveryAddress.state} {deliveryAddress.zipCode}
                </p>
              </div>
            </div>
          </div>

          {/* Restaurant Info */}
          {order.restaurant && (
            <div className="p-6 border-b border-border">
              <div className="flex items-center gap-3">
                {order.restaurant.logo_url && (
                  <img
                    src={order.restaurant.logo_url}
                    alt={order.restaurant.name}
                    className="w-12 h-12 rounded-lg object-cover"
                  />
                )}
                <div>
                  <p className="text-sm text-muted-foreground">From</p>
                  <p className="font-medium">{order.restaurant.name}</p>
                </div>
              </div>
            </div>
          )}

          {/* Contact Support */}
          <div className="p-6">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                <Phone className="w-6 h-6 text-primary" />
              </div>
              <div className="flex-1">
                <p className="text-sm text-muted-foreground mb-1">Need Help?</p>
                <p className="font-medium">Contact Support</p>
                <p className="text-sm text-muted-foreground">
                  Our team is here to help with your order
                </p>
              </div>
              <ChevronRight className="w-5 h-5 text-muted-foreground" />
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
              Continue Shopping
            </Button>
          </Link>
        </div>
      </main>
    </div>
  );
}
