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
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

// Mock pending restaurants
const MOCK_PENDING_RESTAURANTS = [
  {
    id: "rest-p1",
    name: "Taco Heaven",
    description: "Authentic Mexican street tacos and burritos made with fresh ingredients and family recipes passed down through generations.",
    owner: {
      name: "Maria Garcia",
      email: "maria@tacoheaven.com",
      phone: "+1 (555) 123-4567",
    },
    cuisine: "Mexican",
    address: "123 Main Street, San Francisco, CA 94102",
    operatingHours: "11:00 AM - 10:00 PM",
    submittedAt: "2 hours ago",
    documents: ["Business License", "Health Permit", "Food Handler Certificate"],
    image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=400&h=300&fit=crop",
  },
  {
    id: "rest-p2",
    name: "Sushi Express",
    description: "Fresh sushi and Japanese cuisine prepared by experienced chefs. We source our fish daily from local markets.",
    owner: {
      name: "Ken Tanaka",
      email: "ken@sushiexpress.com",
      phone: "+1 (555) 234-5678",
    },
    cuisine: "Japanese",
    address: "456 Oak Avenue, San Francisco, CA 94103",
    operatingHours: "12:00 PM - 9:00 PM",
    submittedAt: "5 hours ago",
    documents: ["Business License", "Health Permit"],
    image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=400&h=300&fit=crop",
  },
  {
    id: "rest-p3",
    name: "Pizza Corner",
    description: "New York style pizzas with hand-tossed dough and premium toppings. Serving the best slices in town since 2020.",
    owner: {
      name: "Tony Romano",
      email: "tony@pizzacorner.com",
      phone: "+1 (555) 345-6789",
    },
    cuisine: "Italian",
    address: "789 Pine Street, San Francisco, CA 94104",
    operatingHours: "11:00 AM - 11:00 PM",
    submittedAt: "1 day ago",
    documents: ["Business License", "Health Permit", "Food Handler Certificate", "Insurance"],
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400&h=300&fit=crop",
  },
];

export default function PendingRestaurantsPage() {
  const [selectedRestaurant, setSelectedRestaurant] = useState<string | null>(
    MOCK_PENDING_RESTAURANTS[0]?.id || null
  );
  const [commissionRate, setCommissionRate] = useState(15);
  const [rejectReason, setRejectReason] = useState("");
  const [showRejectModal, setShowRejectModal] = useState(false);

  const selected = MOCK_PENDING_RESTAURANTS.find((r) => r.id === selectedRestaurant);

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
            {MOCK_PENDING_RESTAURANTS.length} restaurants awaiting review
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Restaurant List */}
        <div className="space-y-4">
          {MOCK_PENDING_RESTAURANTS.map((restaurant) => (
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
                <div className="w-16 h-16 rounded-lg overflow-hidden bg-secondary shrink-0">
                  <Image
                    src={restaurant.image}
                    alt={restaurant.name}
                    width={64}
                    height={64}
                    className="object-cover w-full h-full"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold truncate">{restaurant.name}</p>
                  <p className="text-sm text-muted-foreground">{restaurant.cuisine}</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    <Clock className="w-3 h-3 inline mr-1" />
                    {restaurant.submittedAt}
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
              <div className="h-48 relative">
                <Image
                  src={selected.image}
                  alt={selected.name}
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-4 left-4 text-white">
                  <h2 className="text-2xl font-bold">{selected.name}</h2>
                  <p className="text-white/80">{selected.cuisine}</p>
                </div>
              </div>

              <div className="p-6 space-y-6">
                {/* Description */}
                <div>
                  <h3 className="font-semibold mb-2">About</h3>
                  <p className="text-muted-foreground">{selected.description}</p>
                </div>

                {/* Owner Info */}
                <div>
                  <h3 className="font-semibold mb-2">Owner Information</h3>
                  <div className="bg-secondary rounded-lg p-4 space-y-2">
                    <div className="flex items-center gap-2">
                      <User className="w-4 h-4 text-muted-foreground" />
                      <span>{selected.owner.name}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Mail className="w-4 h-4 text-muted-foreground" />
                      <span>{selected.owner.email}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Phone className="w-4 h-4 text-muted-foreground" />
                      <span>{selected.owner.phone}</span>
                    </div>
                  </div>
                </div>

                {/* Location */}
                <div>
                  <h3 className="font-semibold mb-2">Location</h3>
                  <div className="flex items-start gap-2 text-muted-foreground">
                    <MapPin className="w-4 h-4 mt-1 shrink-0" />
                    <span>{selected.address}</span>
                  </div>
                </div>

                {/* Operating Hours */}
                <div>
                  <h3 className="font-semibold mb-2">Operating Hours</h3>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Clock className="w-4 h-4" />
                    <span>{selected.operatingHours}</span>
                  </div>
                </div>

                {/* Documents */}
                <div>
                  <h3 className="font-semibold mb-2">Submitted Documents</h3>
                  <div className="flex flex-wrap gap-2">
                    {selected.documents.map((doc) => (
                      <div
                        key={doc}
                        className="flex items-center gap-2 px-3 py-2 bg-secondary rounded-lg text-sm"
                      >
                        <FileText className="w-4 h-4 text-muted-foreground" />
                        <span>{doc}</span>
                        <button className="text-primary hover:underline">
                          <ExternalLink className="w-3 h-3" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Commission Rate */}
                <div>
                  <h3 className="font-semibold mb-2">Commission Rate</h3>
                  <div className="flex items-center gap-4">
                    <input
                      type="number"
                      value={commissionRate}
                      onChange={(e) => setCommissionRate(Number(e.target.value))}
                      className="w-24 px-3 py-2 bg-secondary rounded-lg outline-none focus:ring-2 focus:ring-primary"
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
