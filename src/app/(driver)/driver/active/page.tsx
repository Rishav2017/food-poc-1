"use client";

import { useState } from "react";
import Link from "next/link";
import {
  MapPin,
  Phone,
  MessageCircle,
  Navigation,
  Store,
  CheckCircle2,
  Package,
  ChevronUp,
  ChevronDown,
  AlertCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn, formatPrice } from "@/lib/utils";

// Mock active delivery
const MOCK_DELIVERY = {
  id: "del-active-1",
  status: "picking_up", // picking_up, picked_up, delivering
  restaurant: {
    name: "Burger Palace",
    address: "123 Food Street, San Francisco, CA",
    phone: "+1 (555) 123-4567",
  },
  customer: {
    name: "John D.",
    address: "456 Oak Ave, Apt 2B, San Francisco, CA",
    phone: "+1 (555) 987-6543",
    instructions: "Ring doorbell twice, leave at door",
  },
  items: [
    { name: "Classic Smash Burger", quantity: 2 },
    { name: "Loaded Fries", quantity: 1 },
    { name: "Milkshake", quantity: 2 },
  ],
  orderId: "ORD-8901",
  earnings: 8.50,
  tip: 4.00,
};

type DeliveryStatus = "picking_up" | "picked_up" | "delivering";

const STATUS_STEPS = [
  { id: "picking_up", label: "Head to Restaurant", icon: Store },
  { id: "picked_up", label: "Pick Up Order", icon: Package },
  { id: "delivering", label: "Deliver to Customer", icon: MapPin },
];

export default function ActiveDeliveryPage() {
  const [delivery, setDelivery] = useState(MOCK_DELIVERY);
  const [showItems, setShowItems] = useState(false);
  const [completed, setCompleted] = useState(false);

  const currentStepIndex = STATUS_STEPS.findIndex(
    (step) => step.id === delivery.status
  );

  const advanceStatus = () => {
    if (delivery.status === "picking_up") {
      setDelivery((prev) => ({ ...prev, status: "picked_up" }));
    } else if (delivery.status === "picked_up") {
      setDelivery((prev) => ({ ...prev, status: "delivering" }));
    } else if (delivery.status === "delivering") {
      setCompleted(true);
    }
  };

  const getActionButton = () => {
    switch (delivery.status) {
      case "picking_up":
        return { label: "Arrived at Restaurant", action: advanceStatus };
      case "picked_up":
        return { label: "Order Picked Up", action: advanceStatus };
      case "delivering":
        return { label: "Complete Delivery", action: advanceStatus };
      default:
        return { label: "Continue", action: advanceStatus };
    }
  };

  if (completed) {
    return (
      <div className="flex flex-col items-center justify-center h-[70vh] text-center">
        <div className="w-24 h-24 rounded-full bg-green-100 flex items-center justify-center mb-6 animate-in zoom-in duration-300">
          <CheckCircle2 className="w-12 h-12 text-green-600" />
        </div>
        <h1 className="text-2xl font-bold mb-2">Delivery Complete!</h1>
        <p className="text-muted-foreground mb-6">
          Great job! You've earned {formatPrice(delivery.earnings + delivery.tip)}
        </p>
        <div className="bg-card rounded-xl border border-border p-4 w-full max-w-xs mb-6">
          <div className="flex justify-between mb-2">
            <span className="text-muted-foreground">Base Pay</span>
            <span>{formatPrice(delivery.earnings)}</span>
          </div>
          <div className="flex justify-between mb-2">
            <span className="text-muted-foreground">Tip</span>
            <span className="text-green-600">{formatPrice(delivery.tip)}</span>
          </div>
          <div className="flex justify-between pt-2 border-t border-border font-bold">
            <span>Total</span>
            <span className="text-green-600">
              {formatPrice(delivery.earnings + delivery.tip)}
            </span>
          </div>
        </div>
        <Link href="/driver/available">
          <Button size="lg">Find More Deliveries</Button>
        </Link>
      </div>
    );
  }

  if (!delivery) {
    return (
      <div className="flex flex-col items-center justify-center h-[70vh] text-center">
        <div className="w-20 h-20 rounded-full bg-secondary flex items-center justify-center mb-4">
          <Navigation className="w-10 h-10 text-muted-foreground" />
        </div>
        <h2 className="text-lg font-semibold mb-2">No Active Delivery</h2>
        <p className="text-muted-foreground mb-6">
          Accept a delivery to start navigating
        </p>
        <Link href="/driver/available">
          <Button>View Available Deliveries</Button>
        </Link>
      </div>
    );
  }

  const actionButton = getActionButton();

  return (
    <div className="space-y-4 pb-24">
      {/* Map Placeholder */}
      <div className="relative h-48 bg-muted rounded-2xl overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <Navigation className="w-8 h-8 mx-auto mb-2 text-primary" />
            <p className="text-sm text-muted-foreground">Map navigation would show here</p>
          </div>
        </div>
        <button className="absolute bottom-4 right-4 px-4 py-2 bg-background rounded-lg shadow-lg text-sm font-medium flex items-center gap-2">
          <Navigation className="w-4 h-4" />
          Open Maps
        </button>
      </div>

      {/* Progress Steps */}
      <div className="bg-card rounded-2xl border border-border p-4">
        <div className="flex items-center justify-between">
          {STATUS_STEPS.map((step, index) => {
            const isCompleted = index < currentStepIndex;
            const isCurrent = index === currentStepIndex;
            const StepIcon = step.icon;

            return (
              <div key={step.id} className="flex flex-col items-center flex-1">
                <div
                  className={cn(
                    "w-10 h-10 rounded-full flex items-center justify-center mb-2",
                    isCompleted
                      ? "bg-green-100"
                      : isCurrent
                      ? "bg-primary"
                      : "bg-secondary"
                  )}
                >
                  {isCompleted ? (
                    <CheckCircle2 className="w-5 h-5 text-green-600" />
                  ) : (
                    <StepIcon
                      className={cn(
                        "w-5 h-5",
                        isCurrent ? "text-primary-foreground" : "text-muted-foreground"
                      )}
                    />
                  )}
                </div>
                <p
                  className={cn(
                    "text-xs text-center",
                    isCurrent ? "font-medium" : "text-muted-foreground"
                  )}
                >
                  {step.label}
                </p>
                {index < STATUS_STEPS.length - 1 && (
                  <div
                    className={cn(
                      "absolute h-0.5 w-1/4 top-5",
                      isCompleted ? "bg-green-500" : "bg-border"
                    )}
                    style={{ left: `${(index + 0.5) * 33}%` }}
                  />
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Current Destination */}
      <div className="bg-card rounded-2xl border border-border overflow-hidden">
        <div className="p-4">
          <p className="text-sm text-muted-foreground mb-1">
            {delivery.status === "delivering" ? "Delivering to" : "Picking up from"}
          </p>
          <h2 className="text-lg font-bold mb-1">
            {delivery.status === "delivering"
              ? delivery.customer.name
              : delivery.restaurant.name}
          </h2>
          <p className="text-sm text-muted-foreground">
            {delivery.status === "delivering"
              ? delivery.customer.address
              : delivery.restaurant.address}
          </p>

          {/* Customer Instructions */}
          {delivery.status === "delivering" && delivery.customer.instructions && (
            <div className="mt-3 p-3 bg-yellow-50 rounded-lg flex items-start gap-2">
              <AlertCircle className="w-4 h-4 text-yellow-600 mt-0.5 shrink-0" />
              <p className="text-sm text-yellow-800">
                {delivery.customer.instructions}
              </p>
            </div>
          )}
        </div>

        {/* Contact Actions */}
        <div className="flex border-t border-border">
          <button className="flex-1 flex items-center justify-center gap-2 py-3 hover:bg-secondary transition-colors">
            <Phone className="w-5 h-5" />
            <span className="text-sm font-medium">Call</span>
          </button>
          <div className="w-px bg-border" />
          <button className="flex-1 flex items-center justify-center gap-2 py-3 hover:bg-secondary transition-colors">
            <MessageCircle className="w-5 h-5" />
            <span className="text-sm font-medium">Message</span>
          </button>
        </div>
      </div>

      {/* Order Details */}
      <div className="bg-card rounded-2xl border border-border">
        <button
          onClick={() => setShowItems(!showItems)}
          className="w-full p-4 flex items-center justify-between"
        >
          <div className="flex items-center gap-3">
            <Package className="w-5 h-5 text-muted-foreground" />
            <span className="font-medium">
              Order #{delivery.orderId} • {delivery.items.length} items
            </span>
          </div>
          {showItems ? (
            <ChevronUp className="w-5 h-5 text-muted-foreground" />
          ) : (
            <ChevronDown className="w-5 h-5 text-muted-foreground" />
          )}
        </button>

        {showItems && (
          <div className="px-4 pb-4 space-y-2 border-t border-border pt-3">
            {delivery.items.map((item, index) => (
              <div key={index} className="flex justify-between text-sm">
                <span>
                  {item.quantity}x {item.name}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Earnings Preview */}
      <div className="bg-green-50 rounded-2xl p-4">
        <div className="flex items-center justify-between">
          <span className="text-green-700">You'll earn</span>
          <span className="text-xl font-bold text-green-700">
            {formatPrice(delivery.earnings + delivery.tip)}
          </span>
        </div>
      </div>

      {/* Action Button */}
      <div className="fixed bottom-20 left-0 right-0 p-4 bg-gradient-to-t from-background to-transparent">
        <div className="max-w-lg mx-auto">
          <Button size="lg" className="w-full h-14 text-base" onClick={actionButton.action}>
            {actionButton.label}
          </Button>
        </div>
      </div>
    </div>
  );
}
