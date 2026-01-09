"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Search,
  Filter,
  MoreHorizontal,
  Star,
  MapPin,
  ChevronLeft,
  ChevronRight,
  Eye,
  Ban,
  CheckCircle2,
  XCircle,
  Clock,
  Loader2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn, formatPrice } from "@/lib/utils";
import { useRestaurants } from "@/lib/hooks/useApi";

type StatusFilter = "all" | "active" | "pending" | "suspended";

const STATUS_STYLES: Record<string, { bg: string; text: string; icon: any }> = {
  active: { bg: "bg-green-100", text: "text-green-700", icon: CheckCircle2 },
  pending: { bg: "bg-yellow-100", text: "text-yellow-700", icon: Clock },
  suspended: { bg: "bg-red-100", text: "text-red-700", icon: XCircle },
};

export default function RestaurantsPage() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [selectedRestaurant, setSelectedRestaurant] = useState<string | null>(null);

  // Fetch restaurants from API
  const { restaurants, loading, error, refetch } = useRestaurants({
    search: search || undefined,
  });

  // Filter restaurants by status
  const filteredRestaurants = restaurants.filter((restaurant) => {
    const matchesStatus =
      statusFilter === "all" ||
      (statusFilter === "active" && restaurant.status === "active" && restaurant.is_active) ||
      (statusFilter === "pending" && restaurant.status === "pending") ||
      (statusFilter === "suspended" && !restaurant.is_active);
    return matchesStatus;
  });

  // Calculate stats
  const stats = {
    total: restaurants.length,
    active: restaurants.filter((r) => r.status === "active" && r.is_active).length,
    pending: restaurants.filter((r) => r.status === "pending").length,
    suspended: restaurants.filter((r) => !r.is_active).length,
  };

  if (error) {
    return (
      <div className="space-y-6">
        <div className="text-center py-8 text-destructive">
          Failed to load restaurants: {error}
          <Button onClick={refetch} className="mt-4">
            Try Again
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Restaurants</h1>
          <p className="text-muted-foreground">
            Manage all restaurants on the platform
          </p>
        </div>
        {stats.pending > 0 && (
          <Link href="/admin/restaurants/pending">
            <Button>
              <Clock className="w-4 h-4 mr-2" />
              Pending Approvals ({stats.pending})
            </Button>
          </Link>
        )}
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        {/* Search */}
        <div className="flex items-center gap-2 px-3 py-2 bg-secondary rounded-lg flex-1 max-w-md">
          <Search className="w-4 h-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search restaurants..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="bg-transparent border-none outline-none text-sm flex-1"
          />
        </div>

        {/* Status Filter */}
        <div className="flex gap-2">
          {(["all", "active", "pending", "suspended"] as const).map((status) => (
            <button
              key={status}
              onClick={() => setStatusFilter(status)}
              className={cn(
                "px-3 py-2 text-sm font-medium rounded-lg transition-colors capitalize",
                statusFilter === status
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary text-muted-foreground hover:text-foreground"
              )}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      {loading ? (
        <div className="flex items-center justify-center py-12">
          <Loader2 className="w-8 h-8 animate-spin text-primary" />
        </div>
      ) : (
        <div className="bg-card rounded-xl border border-border overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border bg-secondary/50">
                  <th className="text-left p-4 font-medium text-sm">Restaurant</th>
                  <th className="text-left p-4 font-medium text-sm">Cuisine</th>
                  <th className="text-left p-4 font-medium text-sm">Status</th>
                  <th className="text-left p-4 font-medium text-sm">Rating</th>
                  <th className="text-left p-4 font-medium text-sm">Address</th>
                  <th className="text-left p-4 font-medium text-sm">Commission</th>
                  <th className="text-right p-4 font-medium text-sm">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filteredRestaurants.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="p-8 text-center text-muted-foreground">
                      No restaurants found
                    </td>
                  </tr>
                ) : (
                  filteredRestaurants.map((restaurant) => {
                    const statusStyle =
                      STATUS_STYLES[
                        restaurant.status === "pending"
                          ? "pending"
                          : !restaurant.is_active
                          ? "suspended"
                          : "active"
                      ];
                    const StatusIcon = statusStyle.icon;
                    return (
                      <tr
                        key={restaurant.id}
                        className="hover:bg-secondary/30 transition-colors"
                      >
                        <td className="p-4">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-lg overflow-hidden bg-secondary flex items-center justify-center">
                              {restaurant.logo_url ? (
                                <Image
                                  src={restaurant.logo_url}
                                  alt={restaurant.name}
                                  width={40}
                                  height={40}
                                  className="object-cover w-full h-full"
                                />
                              ) : (
                                <span className="text-lg">🍔</span>
                              )}
                            </div>
                            <div>
                              <p className="font-medium">{restaurant.name}</p>
                              <p className="text-sm text-muted-foreground">
                                {restaurant.slug}
                              </p>
                            </div>
                          </div>
                        </td>
                        <td className="p-4">
                          <span className="capitalize">
                            {restaurant.cuisine_type?.replace("_", " ") || "—"}
                          </span>
                        </td>
                        <td className="p-4">
                          <div
                            className={cn(
                              "inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium",
                              statusStyle.bg,
                              statusStyle.text
                            )}
                          >
                            <StatusIcon className="w-3 h-3" />
                            <span className="capitalize">
                              {restaurant.status === "pending"
                                ? "pending"
                                : !restaurant.is_active
                                ? "suspended"
                                : "active"}
                            </span>
                          </div>
                        </td>
                        <td className="p-4">
                          {restaurant.rating > 0 ? (
                            <div className="flex items-center gap-1">
                              <Star className="w-4 h-4 text-yellow-500 fill-current" />
                              <span className="font-medium">{restaurant.rating}</span>
                            </div>
                          ) : (
                            <span className="text-muted-foreground">—</span>
                          )}
                        </td>
                        <td className="p-4">
                          <div className="flex items-center gap-1 max-w-xs">
                            <MapPin className="w-4 h-4 text-muted-foreground shrink-0" />
                            <span className="text-sm truncate">
                              {restaurant.address || "—"}
                            </span>
                          </div>
                        </td>
                        <td className="p-4">
                          <span className="font-medium">
                            {restaurant.commission_rate || 15}%
                          </span>
                        </td>
                        <td className="p-4">
                          <div className="flex items-center justify-end gap-2">
                            <Link href={`/restaurant/${restaurant.slug}`}>
                              <Button size="sm" variant="ghost">
                                <Eye className="w-4 h-4" />
                              </Button>
                            </Link>
                            <div className="relative">
                              <Button
                                size="sm"
                                variant="ghost"
                                onClick={() =>
                                  setSelectedRestaurant(
                                    selectedRestaurant === restaurant.id
                                      ? null
                                      : restaurant.id
                                  )
                                }
                              >
                                <MoreHorizontal className="w-4 h-4" />
                              </Button>

                              {selectedRestaurant === restaurant.id && (
                                <>
                                  <div
                                    className="fixed inset-0 z-40"
                                    onClick={() => setSelectedRestaurant(null)}
                                  />
                                  <div className="absolute right-0 top-full mt-1 w-48 bg-card rounded-lg border border-border shadow-lg z-50">
                                    <div className="p-1">
                                      <Link
                                        href={`/restaurant/${restaurant.slug}`}
                                        className="w-full flex items-center gap-2 px-3 py-2 text-sm hover:bg-secondary rounded-md"
                                      >
                                        <Eye className="w-4 h-4" />
                                        View Details
                                      </Link>
                                      {restaurant.is_active && (
                                        <button className="w-full flex items-center gap-2 px-3 py-2 text-sm text-red-600 hover:bg-secondary rounded-md">
                                          <Ban className="w-4 h-4" />
                                          Suspend Restaurant
                                        </button>
                                      )}
                                      {!restaurant.is_active && (
                                        <button className="w-full flex items-center gap-2 px-3 py-2 text-sm text-green-600 hover:bg-secondary rounded-md">
                                          <CheckCircle2 className="w-4 h-4" />
                                          Reactivate
                                        </button>
                                      )}
                                    </div>
                                  </div>
                                </>
                              )}
                            </div>
                          </div>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="p-4 border-t border-border flex items-center justify-between">
            <p className="text-sm text-muted-foreground">
              Showing {filteredRestaurants.length} of {restaurants.length} restaurants
            </p>
            <div className="flex items-center gap-2">
              <Button size="sm" variant="outline" disabled>
                <ChevronLeft className="w-4 h-4" />
              </Button>
              <Button size="sm" variant="outline">
                1
              </Button>
              <Button size="sm" variant="outline" disabled>
                <ChevronRight className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
