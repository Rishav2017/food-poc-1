"use client";

import { useState } from "react";
import Link from "next/link";
import {
  MapPin,
  Clock,
  DollarSign,
  Store,
  Navigation,
  ChevronRight,
  Package,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn, formatPrice } from "@/lib/utils";

// Mock available deliveries
const MOCK_DELIVERIES = [
  {
    id: "del-1",
    restaurant: {
      name: "Burger Palace",
      address: "123 Food Street",
      distance: 0.8,
    },
    customer: {
      address: "456 Oak Ave, Apt 2B",
      distance: 2.1,
    },
    items: 3,
    earnings: 8.50,
    tip: 4.00,
    estimatedTime: 15,
    expiresIn: 45,
  },
  {
    id: "del-2",
    restaurant: {
      name: "Pizza Heaven",
      address: "789 Restaurant Row",
      distance: 1.2,
    },
    customer: {
      address: "321 Pine St",
      distance: 3.5,
    },
    items: 2,
    earnings: 6.75,
    tip: 3.00,
    estimatedTime: 20,
    expiresIn: 30,
  },
  {
    id: "del-3",
    restaurant: {
      name: "Sushi Master",
      address: "555 Main Blvd",
      distance: 0.5,
    },
    customer: {
      address: "888 Elm Drive",
      distance: 1.8,
    },
    items: 5,
    earnings: 10.25,
    tip: 6.00,
    estimatedTime: 12,
    expiresIn: 60,
  },
];

export default function AvailableDeliveriesPage() {
  const [deliveries, setDeliveries] = useState(MOCK_DELIVERIES);

  const acceptDelivery = (id: string) => {
    // In real app, call API and navigate to active delivery
    setDeliveries((prev) => prev.filter((d) => d.id !== id));
  };

  const declineDelivery = (id: string) => {
    setDeliveries((prev) => prev.filter((d) => d.id !== id));
  };

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold">Available Deliveries</h1>
          <p className="text-sm text-muted-foreground">
            {deliveries.length} delivery request{deliveries.length !== 1 ? "s" : ""} nearby
          </p>
        </div>
      </div>

      {/* Deliveries List */}
      {deliveries.length === 0 ? (
        <div className="text-center py-16">
          <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-secondary flex items-center justify-center">
            <Package className="w-10 h-10 text-muted-foreground" />
          </div>
          <h2 className="text-lg font-semibold mb-2">No deliveries available</h2>
          <p className="text-muted-foreground">
            New requests will appear here automatically
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {deliveries.map((delivery) => (
            <div
              key={delivery.id}
              className="bg-card rounded-2xl border border-border overflow-hidden"
            >
              {/* Earnings Header */}
              <div className="bg-green-50 px-4 py-3 flex items-center justify-between">
                <div>
                  <p className="text-sm text-green-700">Total Earnings</p>
                  <p className="text-2xl font-bold text-green-700">
                    {formatPrice(delivery.earnings + delivery.tip)}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-muted-foreground">
                    Base: {formatPrice(delivery.earnings)}
                  </p>
                  <p className="text-sm text-green-600">
                    Tip: {formatPrice(delivery.tip)}
                  </p>
                </div>
              </div>

              {/* Route Details */}
              <div className="p-4 space-y-4">
                {/* Pickup */}
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                    <Store className="w-4 h-4 text-primary" />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium">{delivery.restaurant.name}</p>
                    <p className="text-sm text-muted-foreground">
                      {delivery.restaurant.address}
                    </p>
                    <p className="text-xs text-primary mt-1">
                      {delivery.restaurant.distance} km away • {delivery.items} items
                    </p>
                  </div>
                </div>

                {/* Route Line */}
                <div className="flex items-center gap-3 pl-4">
                  <div className="w-0.5 h-8 bg-border ml-3.5" />
                </div>

                {/* Dropoff */}
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4 text-green-600" />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium">Customer</p>
                    <p className="text-sm text-muted-foreground">
                      {delivery.customer.address}
                    </p>
                    <p className="text-xs text-green-600 mt-1">
                      {delivery.customer.distance} km total distance
                    </p>
                  </div>
                </div>

                {/* Time Estimate */}
                <div className="flex items-center gap-4 pt-3 border-t border-border">
                  <div className="flex items-center gap-2 text-sm">
                    <Clock className="w-4 h-4 text-muted-foreground" />
                    <span>~{delivery.estimatedTime} min</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-orange-600">
                    <span>Expires in {delivery.expiresIn}s</span>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="px-4 pb-4 flex gap-3">
                <Button
                  variant="outline"
                  className="flex-1"
                  onClick={() => declineDelivery(delivery.id)}
                >
                  Decline
                </Button>
                <Link href="/driver/active" className="flex-1">
                  <Button
                    className="w-full"
                    onClick={() => acceptDelivery(delivery.id)}
                  >
                    Accept Delivery
                  </Button>
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
