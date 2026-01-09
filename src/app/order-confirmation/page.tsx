"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { CheckCircle2, Clock, MapPin, Phone, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

// Generate a mock order ID
function generateOrderId() {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  let result = "";
  for (let i = 0; i < 8; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
}

export default function OrderConfirmationPage() {
  const [orderId] = useState(() => generateOrderId());
  const [showContent, setShowContent] = useState(false);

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

  // Animate in the content
  useEffect(() => {
    const timer = setTimeout(() => setShowContent(true), 300);
    return () => clearTimeout(timer);
  }, []);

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
                <p className="text-xl font-bold font-mono">#{orderId}</p>
              </div>
              <div className="px-3 py-1 rounded-full bg-green-100 text-green-700 text-sm font-medium">
                Confirmed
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
                  Preparing your order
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
                <p className="font-medium">123 Main Street, Apt 4B</p>
                <p className="text-sm text-muted-foreground">New York, NY 10001</p>
              </div>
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
                <p className="text-xs text-muted-foreground">Just now</p>
              </div>
            </div>

            {/* Connector */}
            <div className="ml-4 w-0.5 h-4 bg-border" />

            {/* Step 2 - Preparing */}
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
                <div className="w-3 h-3 rounded-full bg-primary animate-pulse" />
              </div>
              <div className="flex-1">
                <p className="font-medium">Preparing Your Order</p>
                <p className="text-xs text-muted-foreground">In progress...</p>
              </div>
            </div>

            {/* Connector */}
            <div className="ml-4 w-0.5 h-4 bg-border" />

            {/* Step 3 - Pickup */}
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center">
                <div className="w-3 h-3 rounded-full bg-muted-foreground/30" />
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
              <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center">
                <div className="w-3 h-3 rounded-full bg-muted-foreground/30" />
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
          <Button className="w-full h-14 text-base" size="lg">
            Track Your Order
          </Button>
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
