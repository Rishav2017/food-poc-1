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

// Mock order data - in real app, fetch from API
const MOCK_ORDER = {
  id: "ORD-7814",
  status: "in_progress",
  currentStep: 2, // 0: confirmed, 1: preparing, 2: on the way, 3: delivered
  restaurant: {
    name: "Pizza Heaven",
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400",
    phone: "+1 (555) 123-4567",
    address: "456 Restaurant Row, Food District",
  },
  driver: {
    name: "Michael D.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200",
    phone: "+1 (555) 987-6543",
    rating: 4.9,
    deliveries: 1247,
    vehicleType: "Car",
    licensePlate: "ABC 1234",
  },
  items: [
    {
      name: "Margherita Pizza",
      quantity: 1,
      price: 16.99,
      modifiers: ["Large", "Extra Cheese"],
    },
    {
      name: "Garlic Knots",
      quantity: 1,
      price: 5.99,
      modifiers: [],
    },
  ],
  subtotal: 22.98,
  deliveryFee: 2.99,
  serviceFee: 0.99,
  tax: 2.30,
  tip: 4.00,
  total: 33.26,
  deliveryAddress: {
    label: "Home",
    street: "123 Main St, Apt 4B",
    city: "San Francisco, CA 94102",
  },
  specialInstructions: "Please ring the doorbell twice",
  estimatedDelivery: "25-35 min",
  placedAt: "2025-01-09T14:00:00",
  timestamps: {
    confirmed: "2025-01-09T14:00:30",
    preparing: "2025-01-09T14:05:00",
    pickedUp: "2025-01-09T14:25:00",
    delivered: null,
  },
};

const ORDER_STEPS = [
  { id: 0, label: "Order Confirmed", icon: Check, description: "Restaurant received your order" },
  { id: 1, label: "Preparing", icon: ChefHat, description: "Your food is being prepared" },
  { id: 2, label: "On the Way", icon: Truck, description: "Driver is heading to you" },
  { id: 3, label: "Delivered", icon: Home, description: "Enjoy your meal!" },
];

export default function OrderDetailPage() {
  const params = useParams();
  const router = useRouter();
  const [order, setOrder] = useState(MOCK_ORDER);
  const [showRating, setShowRating] = useState(false);
  const [rating, setRating] = useState(0);

  // Simulate real-time updates
  useEffect(() => {
    // In real app, subscribe to Supabase Realtime
    const interval = setInterval(() => {
      // Simulate order progress
      if (order.currentStep < 3) {
        // For demo, we won't auto-progress
      }
    }, 30000);

    return () => clearInterval(interval);
  }, [order.currentStep]);

  const formatTime = (dateString: string) => {
    return new Date(dateString).toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "2-digit",
    });
  };

  const handleReorder = () => {
    // In real app, add items to cart and navigate
    router.push(`/restaurant/${order.restaurant.name.toLowerCase().replace(/\s+/g, "-")}`);
  };

  const isDelivered = order.currentStep === 3;
  const isCancelled = order.status === "cancelled";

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
                  Placed at {formatTime(order.placedAt)}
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
                  <p className="text-3xl font-bold text-primary">{order.estimatedDelivery}</p>
                </>
              ) : (
                <>
                  <div className="w-16 h-16 mx-auto mb-3 rounded-full bg-green-100 flex items-center justify-center">
                    <Check className="w-8 h-8 text-green-600" />
                  </div>
                  <p className="text-xl font-bold text-green-600">Order Delivered!</p>
                  <p className="text-sm text-muted-foreground">
                    {order.timestamps.delivered && formatTime(order.timestamps.delivered)}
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
                style={{ height: `${(order.currentStep / 3) * 100}%` }}
              />

              {/* Steps */}
              <div className="space-y-6 relative">
                {ORDER_STEPS.map((step) => {
                  const isComplete = order.currentStep >= step.id;
                  const isCurrent = order.currentStep === step.id;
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
                      {isComplete && step.id < order.currentStep && (
                        <span className="text-xs text-muted-foreground pt-2">
                          {step.id === 0 && order.timestamps.confirmed && formatTime(order.timestamps.confirmed)}
                          {step.id === 1 && order.timestamps.preparing && formatTime(order.timestamps.preparing)}
                          {step.id === 2 && order.timestamps.pickedUp && formatTime(order.timestamps.pickedUp)}
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* Driver Card - Show when picked up */}
        {order.currentStep >= 2 && order.driver && !isDelivered && (
          <div className="bg-card rounded-2xl border border-border p-4">
            <div className="flex items-center gap-4">
              <div className="relative w-14 h-14 rounded-full overflow-hidden bg-muted">
                <Image
                  src={order.driver.image}
                  alt={order.driver.name}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="flex-1">
                <p className="font-semibold">{order.driver.name}</p>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    <span>{order.driver.rating}</span>
                  </div>
                  <span>•</span>
                  <span>{order.driver.deliveries} deliveries</span>
                </div>
                <p className="text-xs text-muted-foreground mt-1">
                  {order.driver.vehicleType} • {order.driver.licensePlate}
                </p>
              </div>
              <div className="flex gap-2">
                <button className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center hover:bg-secondary/80 transition-colors">
                  <MessageCircle className="w-5 h-5" />
                </button>
                <button className="w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center hover:bg-primary/90 transition-colors">
                  <Phone className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Restaurant Info */}
        <div className="bg-card rounded-2xl border border-border p-4">
          <div className="flex items-center gap-4">
            <div className="relative w-16 h-16 rounded-xl overflow-hidden bg-muted">
              <Image
                src={order.restaurant.image}
                alt={order.restaurant.name}
                fill
                className="object-cover"
              />
            </div>
            <div className="flex-1">
              <p className="font-semibold">{order.restaurant.name}</p>
              <p className="text-sm text-muted-foreground">{order.restaurant.address}</p>
            </div>
            <button className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center hover:bg-secondary/80 transition-colors">
              <Phone className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Delivery Address */}
        <div className="bg-card rounded-2xl border border-border p-4">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
              <MapPin className="w-5 h-5 text-primary" />
            </div>
            <div>
              <p className="font-medium">{order.deliveryAddress.label}</p>
              <p className="text-sm text-muted-foreground">{order.deliveryAddress.street}</p>
              <p className="text-sm text-muted-foreground">{order.deliveryAddress.city}</p>
              {order.specialInstructions && (
                <p className="text-sm text-primary mt-2">
                  Note: {order.specialInstructions}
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
            {order.items.map((item, index) => (
              <div key={index} className="p-4 flex justify-between">
                <div>
                  <p className="font-medium">
                    {item.quantity}x {item.name}
                  </p>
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
          <div className="p-4 bg-secondary/30 space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Subtotal</span>
              <span>{formatPrice(order.subtotal)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Delivery Fee</span>
              <span>{formatPrice(order.deliveryFee)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Service Fee</span>
              <span>{formatPrice(order.serviceFee)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Tax</span>
              <span>{formatPrice(order.tax)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Tip</span>
              <span>{formatPrice(order.tip)}</span>
            </div>
            <div className="flex justify-between font-semibold pt-2 border-t border-border">
              <span>Total</span>
              <span>{formatPrice(order.total)}</span>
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
