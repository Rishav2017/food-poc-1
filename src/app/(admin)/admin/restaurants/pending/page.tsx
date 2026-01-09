"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowLeft,
  Store,
  MapPin,
  Phone,
  Mail,
  Clock,
  CheckCircle2,
  XCircle,
  ExternalLink,
  FileText,
  User,
  Loader2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useRestaurants } from "@/lib/hooks/useApi";

export default function PendingRestaurantsPage() {
  const [selectedRestaurant, setSelectedRestaurant] = useState<string | null>(null);
  const [commissionRate, setCommissionRate] = useState(15);
  const [rejectReason, setRejectReason] = useState("");
  const [showRejectModal, setShowRejectModal] = useState(false);

  // Fetch pending restaurants from API
  const { restaurants, loading, error } = useRestaurants();
  const pendingRestaurants = restaurants.filter((r) => r.status === "pending");

  const selected = pendingRestaurants.find((r) => r.id === selectedRestaurant);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="space-y-6">
        <div className="text-center py-8 text-destructive">
          Failed to load pending restaurants: {error}
        </div>
      </div>
    );
  }

  if (pendingRestaurants.length === 0) {
    return (
      <div className="space-y-6">
        <div className="flex items-center gap-4">
          <Link href="/admin/restaurants">
            <Button variant="ghost" size="sm">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </Button>
          </Link>
          <div>
            <h1 className="text-2xl font-bold">Pending Approvals</h1>
            <p className="text-muted-foreground">No restaurants awaiting review</p>
          </div>
        </div>
        <div className="bg-card rounded-xl border border-border p-12 text-center">
          <Store className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
          <p className="font-medium">All restaurants have been reviewed</p>
        </div>
      </div>
    );
  }

  // Set first restaurant as selected by default
  if (!selectedRestaurant && pendingRestaurants.length > 0) {
    setSelectedRestaurant(pendingRestaurants[0].id);
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Link href="/admin/restaurants">
          <Button variant="ghost" size="sm">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>
        </Link>
        <div>
          <h1 className="text-2xl font-bold">Pending Approvals</h1>
          <p className="text-muted-foreground">
            {pendingRestaurants.length} restaurants awaiting review
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Restaurant List */}
        <div className="space-y-4">
          {pendingRestaurants.map((restaurant) => (
            <button
              key={restaurant.id}
              onClick={() => setSelectedRestaurant(restaurant.id)}
              className={cn(
                "w-full text-left bg-card rounded-xl border p-4 transition-all",
                selectedRestaurant === restaurant.id
                  ? "border-primary ring-2 ring-primary/20"
                  : "border-border hover:border-primary/50"
              )}
            >
              <div className="flex items-start gap-3">
                <div className="w-16 h-16 rounded-lg overflow-hidden bg-secondary shrink-0 flex items-center justify-center">
                  {restaurant.logo_url ? (
                    <Image
                      src={restaurant.logo_url}
                      alt={restaurant.name}
                      width={64}
                      height={64}
                      className="object-cover w-full h-full"
                    />
                  ) : (
                    <Store className="w-8 h-8 text-muted-foreground" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold truncate">{restaurant.name}</p>
                  <p className="text-sm text-muted-foreground capitalize">
                    {restaurant.cuisine_type?.replace("_", " ") || "—"}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    <Clock className="w-3 h-3 inline mr-1" />
                    {restaurant.created_at
                      ? new Date(restaurant.created_at).toLocaleDateString()
                      : "—"}
                  </p>
                </div>
              </div>
            </button>
          ))}
        </div>

        {/* Detail Panel */}
        <div className="lg:col-span-2">
          {selected ? (
            <div className="bg-card rounded-xl border border-border overflow-hidden">
              {/* Cover Image */}
              <div className="h-48 relative bg-secondary flex items-center justify-center">
                {selected.logo_url ? (
                  <Image
                    src={selected.logo_url}
                    alt={selected.name}
                    fill
                    className="object-cover"
                  />
                ) : (
                  <Store className="w-16 h-16 text-muted-foreground" />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-4 left-4 text-white">
                  <h2 className="text-2xl font-bold">{selected.name}</h2>
                  <p className="text-white/80 capitalize">
                    {selected.cuisine_type?.replace("_", " ") || "—"}
                  </p>
                </div>
              </div>

              <div className="p-6 space-y-6">
                {/* Description */}
                {selected.description && (
                  <div>
                    <h3 className="font-semibold mb-2">About</h3>
                    <p className="text-muted-foreground">{selected.description}</p>
                  </div>
                )}

                {/* Location */}
                {selected.address && (
                  <div>
                    <h3 className="font-semibold mb-2">Location</h3>
                    <div className="flex items-start gap-2 text-muted-foreground">
                      <MapPin className="w-4 h-4 mt-1 shrink-0" />
                      <span>{selected.address}</span>
                    </div>
                  </div>
                )}

                {/* Operating Hours */}
                {selected.operating_hours && (
                  <div>
                    <h3 className="font-semibold mb-2">Operating Hours</h3>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Clock className="w-4 h-4" />
                      <span>See details after approval</span>
                    </div>
                  </div>
                )}

                {/* Commission Rate */}
                <div>
                  <h3 className="font-semibold mb-2">Commission Rate</h3>
                  <div className="flex items-center gap-4">
                    <input
                      type="number"
                      value={commissionRate}
                      onChange={(e) => setCommissionRate(Number(e.target.value))}
                      className="w-24 px-3 py-2 bg-secondary rounded-lg outline-none focus:ring-2 focus:ring-primary"
                      min="0"
                      max="30"
                    />
                    <span className="text-muted-foreground">%</span>
                  </div>
                  <p className="text-sm text-muted-foreground mt-1">
                    Platform commission on each order
                  </p>
                </div>

                {/* Actions */}
                <div className="flex gap-3 pt-4 border-t border-border">
                  <Button
                    variant="outline"
                    className="flex-1 text-red-600"
                    onClick={() => setShowRejectModal(true)}
                  >
                    <XCircle className="w-4 h-4 mr-2" />
                    Reject
                  </Button>
                  <Button className="flex-1 bg-green-600 hover:bg-green-700">
                    <CheckCircle2 className="w-4 h-4 mr-2" />
                    Approve Restaurant
                  </Button>
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-card rounded-xl border border-border p-12 text-center">
              <Store className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
              <p className="font-medium">Select a restaurant</p>
              <p className="text-sm text-muted-foreground">
                Click on a restaurant to view details
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Reject Modal */}
      {showRejectModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-card rounded-2xl w-full max-w-md p-6">
            <h3 className="text-lg font-semibold mb-4">Reject Restaurant</h3>
            <p className="text-muted-foreground mb-4">
              Please provide a reason for rejecting this restaurant application.
            </p>
            <textarea
              value={rejectReason}
              onChange={(e) => setRejectReason(e.target.value)}
              placeholder="Enter rejection reason..."
              rows={4}
              className="w-full px-3 py-2 bg-secondary rounded-lg outline-none focus:ring-2 focus:ring-primary resize-none"
            />
            <div className="flex gap-3 mt-4">
              <Button
                variant="outline"
                className="flex-1"
                onClick={() => setShowRejectModal(false)}
              >
                Cancel
              </Button>
              <Button className="flex-1 bg-red-600 hover:bg-red-700">
                Confirm Rejection
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
