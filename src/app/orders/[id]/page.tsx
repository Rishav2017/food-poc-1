"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowLeft,
  Phone,
  MessageCircle,
  Clock,
  MapPin,
  Check,
  ChefHat,
  Truck,
  Home,
  Star,
  RotateCcw,
  Receipt,
  HelpCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn, formatPrice } from "@/lib/utils";

import { OrderMap } from "@/components/shared/OrderMap";
import { Loader2 } from "lucide-react";

const ORDER_STEPS = [
  { id: 0, label: "Order Confirmed", icon: Check, description: "Restaurant received your order" },
  { id: 1, label: "Preparing", icon: ChefHat, description: "Your food is being prepared" },
  { id: 2, label: "On the Way", icon: Truck, description: "Driver is heading to you" },
  { id: 3, label: "Delivered", icon: Home, description: "Enjoy your meal!" },
];

export default function OrderDetailPage() {
  const params = useParams();
  const router = useRouter();
  const [order, setOrder] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showRating, setShowRating] = useState(false);
  const [rating, setRating] = useState(0);

  // Fetch order data
  useEffect(() => {
    const fetchOrder = async () => {
      try {
        const response = await fetch(`/api/orders/${params.id}`);
        const data = await response.json();
        
        if (!response.ok) {
          throw new Error(data.error || "Failed to load order");
        }

        setOrder(data.order);
      } catch (err: any) {
        setError(err.message || "Failed to load order");
      } finally {
        setLoading(false);
      }
    };

    if (params.id) {
      fetchOrder();
      
      // Poll for updates every 10 seconds
      const interval = setInterval(fetchOrder, 10000);
      return () => clearInterval(interval);
    }
  }, [params.id]);

  const formatTime = (dateString: string) => {
    if (!dateString) return "";
    return new Date(dateString).toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "2-digit",
    });
  };

  const handleReorder = () => {
    if (order?.restaurant?.slug) {
      router.push(`/restaurant/${order.restaurant.slug}`);
    }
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
          <Link href="/orders">
            <Button>Back to Orders</Button>
          </Link>
        </div>
      </div>
    );
  }

  // Map order status to step
  const getCurrentStep = () => {
    switch (order.status) {
      case "pending":
        return 0;
      case "accepted":
      case "preparing":
        return 1;
      case "ready":
      case "picked_up":
        return 2;
      case "delivered":
        return 3;
      default:
        return 0;
    }
  };

  const currentStep = getCurrentStep();
  const isDelivered = order.status === "delivered";
  const isCancelled = order.status === "cancelled";
  
  const deliveryAddress = order.delivery_address || {};
  const restaurantLocation = order.restaurant?.coordinates || null;
  const deliveryLocation = deliveryAddress.coordinates || null;
  const driverLocation = order.driver?.location || null;

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-background/95 backdrop-blur-md border-b border-border">
        <div className="max-w-2xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link
                href="/orders"
                className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center hover:bg-secondary/80 transition-colors"
              >
                <ArrowLeft className="w-5 h-5" />
              </Link>
              <div>
                <h1 className="font-bold">{order.id}</h1>
                <p className="text-sm text-muted-foreground">
                  {order.placed_at ? `Placed at ${formatTime(order.placed_at)}` : "Order details"}
                </p>
              </div>
            </div>
            <Button variant="outline" size="sm" className="gap-2">
              <HelpCircle className="w-4 h-4" />
              Help
            </Button>
          </div>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-4 py-6 space-y-6">
        {/* Live Status Card */}
        {!isCancelled && (
          <div className="bg-card rounded-2xl border border-border p-6">
            {/* Estimated Time */}
            <div className="text-center mb-6">
              {!isDelivered ? (
                <>
                  <p className="text-sm text-muted-foreground mb-1">Estimated arrival</p>
                  <p className="text-3xl font-bold text-primary">
                    {order.restaurant?.estimated_delivery_time || "25-35 min"}
                  </p>
                </>
              ) : (
                <>
                  <div className="w-16 h-16 mx-auto mb-3 rounded-full bg-green-100 flex items-center justify-center">
                    <Check className="w-8 h-8 text-green-600" />
                  </div>
                  <p className="text-xl font-bold text-green-600">Order Delivered!</p>
                  <p className="text-sm text-muted-foreground">
                    {order.delivered_at && formatTime(order.delivered_at)}
                  </p>
                </>
              )}
            </div>

            {/* Progress Steps */}
            <div className="relative">
            {/* Progress Line */}
            <div className="absolute left-5 top-5 bottom-5 w-0.5 bg-border" />
            <div
              className="absolute left-5 top-5 w-0.5 bg-primary transition-all duration-500"
              style={{ height: `${(currentStep / 3) * 100}%` }}
            />

            {/* Steps */}
            <div className="space-y-6 relative">
              {ORDER_STEPS.map((step) => {
                const isComplete = currentStep >= step.id;
                const isCurrent = currentStep === step.id;
                const StepIcon = step.icon;

                return (
                  <div key={step.id} className="flex items-start gap-4">
                    <div
                      className={cn(
                        "w-10 h-10 rounded-full flex items-center justify-center shrink-0 transition-colors z-10",
                        isComplete
                          ? "bg-primary text-primary-foreground"
                          : "bg-secondary text-muted-foreground"
                      )}
                    >
                      <StepIcon className="w-5 h-5" />
                    </div>
                    <div className="flex-1 pt-2">
                      <p
                        className={cn(
                          "font-medium",
                          isCurrent && "text-primary"
                        )}
                      >
                        {step.label}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {step.description}
                      </p>
                    </div>
                    {isComplete && step.id < currentStep && (
                      <span className="text-xs text-muted-foreground pt-2">
                        {step.id === 0 && order.placed_at && formatTime(order.placed_at)}
                        {step.id === 1 && order.accepted_at && formatTime(order.accepted_at)}
                        {step.id === 2 && order.picked_up_at && formatTime(order.picked_up_at)}
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
            </div>
          </div>
        )}

        {/* Map Section */}
        {(restaurantLocation || deliveryLocation || driverLocation) && (
          <div className="bg-card rounded-2xl border border-border overflow-hidden">
            <div className="p-4 border-b border-border">
              <h3 className="font-semibold">Order Location</h3>
              <p className="text-sm text-muted-foreground">
                Track your order on the map
              </p>
            </div>
            <OrderMap
              restaurantLocation={restaurantLocation}
              deliveryLocation={deliveryLocation}
              driverLocation={driverLocation}
              height="400px"
            />
          </div>
        )}

        {/* Driver Card - Show when picked up */}
        {currentStep >= 2 && order.driver && !isDelivered && (
          <div className="bg-card rounded-2xl border border-border p-4">
            <div className="flex items-center gap-4">
              <div className="relative w-14 h-14 rounded-full bg-secondary flex items-center justify-center font-medium text-lg">
                {order.driver.name
                  ? order.driver.name
                      .split(" ")
                      .map((n: string) => n[0])
                      .join("")
                      .toUpperCase()
                      .slice(0, 2)
                  : "D"}
              </div>
              <div className="flex-1">
                <p className="font-semibold">{order.driver.name || "Driver"}</p>
                {order.driver.phone && (
                  <p className="text-sm text-muted-foreground">{order.driver.phone}</p>
                )}
              </div>
              {order.driver.phone && (
                <div className="flex gap-2">
                  <a
                    href={`tel:${order.driver.phone}`}
                    className="w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center hover:bg-primary/90 transition-colors"
                  >
                    <Phone className="w-5 h-5" />
                  </a>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Restaurant Info */}
        {order.restaurant && (
          <div className="bg-card rounded-2xl border border-border p-4">
            <div className="flex items-center gap-4">
              <div className="relative w-16 h-16 rounded-xl overflow-hidden bg-muted flex items-center justify-center">
                {order.restaurant.logo_url ? (
                  <Image
                    src={order.restaurant.logo_url}
                    alt={order.restaurant.name}
                    fill
                    className="object-cover"
                  />
                ) : (
                  <span className="text-2xl">🍔</span>
                )}
              </div>
              <div className="flex-1">
                <p className="font-semibold">{order.restaurant.name}</p>
                {order.restaurant.address && (
                  <p className="text-sm text-muted-foreground">{order.restaurant.address}</p>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Delivery Address */}
        <div className="bg-card rounded-2xl border border-border p-4">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
              <MapPin className="w-5 h-5 text-primary" />
            </div>
            <div>
              <p className="font-medium">Delivery Address</p>
              <p className="text-sm text-muted-foreground">{deliveryAddress.street || "Address"}</p>
              <p className="text-sm text-muted-foreground">
                {deliveryAddress.city}, {deliveryAddress.state} {deliveryAddress.zipCode}
              </p>
              {order.special_instructions && (
                <p className="text-sm text-primary mt-2">
                  Note: {order.special_instructions}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Order Items */}
        <div className="bg-card rounded-2xl border border-border overflow-hidden">
          <div className="p-4 border-b border-border">
            <h2 className="font-semibold flex items-center gap-2">
              <Receipt className="w-5 h-5" />
              Order Summary
            </h2>
          </div>
          <div className="divide-y divide-border">
            {order.items && Array.isArray(order.items) ? (
              order.items.map((item: any, index: number) => (
                <div key={index} className="p-4 flex justify-between">
                  <div>
                    <p className="font-medium">
                      {item.quantity || 1}x {item.name || "Item"}
                    </p>
                    {item.options && Object.keys(item.options).length > 0 && (
                      <p className="text-sm text-muted-foreground">
                        {Object.values(item.options).join(", ")}
                      </p>
                    )}
                  </div>
                  <span className="font-medium">
                    {formatPrice((item.price || 0) * (item.quantity || 1))}
                  </span>
                </div>
              ))
            ) : (
              <div className="p-4 text-muted-foreground">No items found</div>
            )}
          </div>
          <div className="p-4 bg-secondary/30 space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Subtotal</span>
              <span>{formatPrice(order.subtotal || 0)}</span>
            </div>
            {order.delivery_fee > 0 && (
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Delivery Fee</span>
                <span>{formatPrice(order.delivery_fee || 0)}</span>
              </div>
            )}
            {order.service_fee > 0 && (
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Service Fee</span>
                <span>{formatPrice(order.service_fee || 0)}</span>
              </div>
            )}
            {order.tax > 0 && (
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Tax</span>
                <span>{formatPrice(order.tax || 0)}</span>
              </div>
            )}
            {order.tip > 0 && (
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Tip</span>
                <span>{formatPrice(order.tip || 0)}</span>
              </div>
            )}
            <div className="flex justify-between font-semibold pt-2 border-t border-border">
              <span>Total</span>
              <span>{formatPrice(order.total || 0)}</span>
            </div>
          </div>
        </div>

        {/* Rating Section - Show after delivery */}
        {isDelivered && (
          <div className="bg-card rounded-2xl border border-border p-6 text-center">
            <h2 className="font-semibold mb-2">How was your order?</h2>
            <p className="text-sm text-muted-foreground mb-4">
              Your feedback helps us improve
            </p>
            <div className="flex justify-center gap-2 mb-4">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  onClick={() => setRating(star)}
                  className="p-1 transition-transform hover:scale-110"
                >
                  <Star
                    className={cn(
                      "w-8 h-8 transition-colors",
                      star <= rating
                        ? "fill-yellow-400 text-yellow-400"
                        : "text-muted-foreground"
                    )}
                  />
                </button>
              ))}
            </div>
            {rating > 0 && (
              <Button className="w-full">
                Submit Rating
              </Button>
            )}
          </div>
        )}
      </main>

      {/* Bottom Action Bar */}
      <div className="fixed bottom-0 left-0 right-0 bg-background/95 backdrop-blur-md border-t border-border p-4">
        <div className="max-w-2xl mx-auto">
          {!isDelivered && !isCancelled ? (
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-primary" />
                <span className="text-sm">
                  <span className="font-medium">Live tracking</span>
                  <span className="text-muted-foreground"> • Updates automatically</span>
                </span>
              </div>
            </div>
          ) : (
            <Button onClick={handleReorder} className="w-full gap-2">
              <RotateCcw className="w-5 h-5" />
              Order Again
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
