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
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn, formatPrice } from "@/lib/utils";

// Mock restaurants data
const MOCK_RESTAURANTS = [
  {
    id: "rest-1",
    name: "Burger Palace",
    slug: "burger-palace",
    owner: "John Smith",
    email: "john@burgerpalace.com",
    cuisine: "American",
    status: "active",
    rating: 4.8,
    totalOrders: 1250,
    revenue: 45280.50,
    commission: 15,
    createdAt: "Jan 15, 2024",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=100&h=100&fit=crop",
  },
  {
    id: "rest-2",
    name: "Sushi Master",
    slug: "sushi-master",
    owner: "Ken Tanaka",
    email: "ken@sushimaster.com",
    cuisine: "Japanese",
    status: "active",
    rating: 4.9,
    totalOrders: 980,
    revenue: 62150.00,
    commission: 15,
    createdAt: "Feb 20, 2024",
    image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=100&h=100&fit=crop",
  },
  {
    id: "rest-3",
    name: "Pizza Heaven",
    slug: "pizza-heaven",
    owner: "Tony Romano",
    email: "tony@pizzaheaven.com",
    cuisine: "Italian",
    status: "suspended",
    rating: 4.5,
    totalOrders: 2100,
    revenue: 78450.25,
    commission: 12,
    createdAt: "Dec 10, 2023",
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=100&h=100&fit=crop",
  },
  {
    id: "rest-4",
    name: "Thai Spice",
    slug: "thai-spice",
    owner: "Mei Wong",
    email: "mei@thaispice.com",
    cuisine: "Thai",
    status: "active",
    rating: 4.7,
    totalOrders: 650,
    revenue: 28900.00,
    commission: 15,
    createdAt: "Mar 5, 2024",
    image: "https://images.unsplash.com/photo-1562565652-a0d8f0c59eb4?w=100&h=100&fit=crop",
  },
  {
    id: "rest-5",
    name: "Taco Fiesta",
    slug: "taco-fiesta",
    owner: "Maria Garcia",
    email: "maria@tacofiesta.com",
    cuisine: "Mexican",
    status: "pending",
    rating: 0,
    totalOrders: 0,
    revenue: 0,
    commission: 15,
    createdAt: "Jan 8, 2025",
    image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=100&h=100&fit=crop",
  },
];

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

  const filteredRestaurants = MOCK_RESTAURANTS.filter((restaurant) => {
    const matchesSearch =
      restaurant.name.toLowerCase().includes(search.toLowerCase()) ||
      restaurant.owner.toLowerCase().includes(search.toLowerCase());
    const matchesStatus =
      statusFilter === "all" || restaurant.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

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
        <Link href="/admin/restaurants/pending">
          <Button>
            <Clock className="w-4 h-4 mr-2" />
            Pending Approvals (3)
          </Button>
        </Link>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        {/* Search */}
        <div className="flex items-center gap-2 px-3 py-2 bg-secondary rounded-lg flex-1 max-w-md">
          <Search className="w-4 h-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search restaurants or owners..."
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
      <div className="bg-card rounded-xl border border-border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border bg-secondary/50">
                <th className="text-left p-4 font-medium text-sm">Restaurant</th>
                <th className="text-left p-4 font-medium text-sm">Owner</th>
                <th className="text-left p-4 font-medium text-sm">Status</th>
                <th className="text-left p-4 font-medium text-sm">Rating</th>
                <th className="text-left p-4 font-medium text-sm">Orders</th>
                <th className="text-left p-4 font-medium text-sm">Revenue</th>
                <th className="text-left p-4 font-medium text-sm">Commission</th>
                <th className="text-right p-4 font-medium text-sm">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filteredRestaurants.map((restaurant) => {
                const statusStyle = STATUS_STYLES[restaurant.status];
                const StatusIcon = statusStyle.icon;
                return (
                  <tr
                    key={restaurant.id}
                    className="hover:bg-secondary/30 transition-colors"
                  >
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg overflow-hidden bg-secondary">
                          <Image
                            src={restaurant.image}
                            alt={restaurant.name}
                            width={40}
                            height={40}
                            className="object-cover w-full h-full"
                          />
                        </div>
                        <div>
                          <p className="font-medium">{restaurant.name}</p>
                          <p className="text-sm text-muted-foreground">
                            {restaurant.cuisine}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="p-4">
                      <p className="font-medium">{restaurant.owner}</p>
                      <p className="text-sm text-muted-foreground">
                        {restaurant.email}
                      </p>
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
                        <span className="capitalize">{restaurant.status}</span>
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
                      <span className="font-medium">
                        {restaurant.totalOrders.toLocaleString()}
                      </span>
                    </td>
                    <td className="p-4">
                      <span className="font-medium">
                        {formatPrice(restaurant.revenue)}
                      </span>
                    </td>
                    <td className="p-4">
                      <span className="font-medium">{restaurant.commission}%</span>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center justify-end gap-2">
                        <Link href={`/admin/restaurants/${restaurant.id}`}>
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
                                  <button className="w-full flex items-center gap-2 px-3 py-2 text-sm hover:bg-secondary rounded-md">
                                    <Eye className="w-4 h-4" />
                                    View Details
                                  </button>
                                  {restaurant.status === "active" && (
                                    <button className="w-full flex items-center gap-2 px-3 py-2 text-sm text-red-600 hover:bg-secondary rounded-md">
                                      <Ban className="w-4 h-4" />
                                      Suspend Restaurant
                                    </button>
                                  )}
                                  {restaurant.status === "suspended" && (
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
              })}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="p-4 border-t border-border flex items-center justify-between">
          <p className="text-sm text-muted-foreground">
            Showing {filteredRestaurants.length} of {MOCK_RESTAURANTS.length} restaurants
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
    </div>
  );
}
