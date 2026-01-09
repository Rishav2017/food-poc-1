"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Search,
  MoreHorizontal,
  ChevronLeft,
  ChevronRight,
  Eye,
  Ban,
  CheckCircle2,
  XCircle,
  Clock,
  Star,
  Car,
  MapPin,
  Phone,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn, formatPrice } from "@/lib/utils";

// Mock drivers data
const MOCK_DRIVERS = [
  {
    id: "drv-1",
    name: "Michael Davidson",
    email: "michael.d@email.com",
    phone: "+1 (555) 123-4567",
    status: "active",
    isVerified: true,
    rating: 4.92,
    totalDeliveries: 1847,
    totalEarnings: 28450.50,
    completionRate: 98,
    onTimeRate: 96,
    vehicle: { make: "Honda", model: "Civic", year: 2021 },
    zone: "San Francisco",
    joinedAt: "Mar 2023",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop",
  },
  {
    id: "drv-2",
    name: "Emily Chen",
    email: "emily.c@email.com",
    phone: "+1 (555) 234-5678",
    status: "active",
    isVerified: true,
    rating: 4.85,
    totalDeliveries: 1234,
    totalEarnings: 19800.25,
    completionRate: 97,
    onTimeRate: 94,
    vehicle: { make: "Toyota", model: "Camry", year: 2020 },
    zone: "San Francisco",
    joinedAt: "Jun 2023",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop",
  },
  {
    id: "drv-3",
    name: "James Wilson",
    email: "james.w@email.com",
    phone: "+1 (555) 345-6789",
    status: "pending",
    isVerified: false,
    rating: 0,
    totalDeliveries: 0,
    totalEarnings: 0,
    completionRate: 0,
    onTimeRate: 0,
    vehicle: { make: "Ford", model: "Focus", year: 2019 },
    zone: "Oakland",
    joinedAt: "Jan 2025",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop",
  },
  {
    id: "drv-4",
    name: "Sarah Johnson",
    email: "sarah.j@email.com",
    phone: "+1 (555) 456-7890",
    status: "suspended",
    isVerified: true,
    rating: 3.2,
    totalDeliveries: 245,
    totalEarnings: 3200.00,
    completionRate: 78,
    onTimeRate: 65,
    vehicle: { make: "Chevrolet", model: "Malibu", year: 2018 },
    zone: "San Jose",
    joinedAt: "Sep 2024",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop",
  },
  {
    id: "drv-5",
    name: "Robert Kim",
    email: "robert.k@email.com",
    phone: "+1 (555) 567-8901",
    status: "pending",
    isVerified: false,
    rating: 0,
    totalDeliveries: 0,
    totalEarnings: 0,
    completionRate: 0,
    onTimeRate: 0,
    vehicle: { make: "Hyundai", model: "Elantra", year: 2022 },
    zone: "San Francisco",
    joinedAt: "Jan 2025",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop",
  },
];

type StatusFilter = "all" | "active" | "pending" | "suspended";

const STATUS_STYLES: Record<string, { bg: string; text: string; icon: any }> = {
  active: { bg: "bg-green-100", text: "text-green-700", icon: CheckCircle2 },
  pending: { bg: "bg-yellow-100", text: "text-yellow-700", icon: Clock },
  suspended: { bg: "bg-red-100", text: "text-red-700", icon: XCircle },
};

export default function DriversPage() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [selectedDriver, setSelectedDriver] = useState<string | null>(null);

  const filteredDrivers = MOCK_DRIVERS.filter((driver) => {
    const matchesSearch =
      driver.name.toLowerCase().includes(search.toLowerCase()) ||
      driver.email.toLowerCase().includes(search.toLowerCase());
    const matchesStatus =
      statusFilter === "all" || driver.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  // Calculate stats
  const stats = {
    total: MOCK_DRIVERS.length,
    active: MOCK_DRIVERS.filter((d) => d.status === "active").length,
    pending: MOCK_DRIVERS.filter((d) => d.status === "pending").length,
    suspended: MOCK_DRIVERS.filter((d) => d.status === "suspended").length,
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Drivers</h1>
          <p className="text-muted-foreground">
            Manage delivery drivers on the platform
          </p>
        </div>
        <Link href="/admin/drivers/pending">
          <Button>
            <Clock className="w-4 h-4 mr-2" />
            Pending Verification ({stats.pending})
          </Button>
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-card rounded-xl border border-border p-4">
          <p className="text-sm text-muted-foreground">Total Drivers</p>
          <p className="text-2xl font-bold">{stats.total}</p>
        </div>
        <div className="bg-card rounded-xl border border-border p-4">
          <p className="text-sm text-muted-foreground">Active</p>
          <p className="text-2xl font-bold text-green-600">{stats.active}</p>
        </div>
        <div className="bg-card rounded-xl border border-border p-4">
          <p className="text-sm text-muted-foreground">Pending</p>
          <p className="text-2xl font-bold text-yellow-600">{stats.pending}</p>
        </div>
        <div className="bg-card rounded-xl border border-border p-4">
          <p className="text-sm text-muted-foreground">Suspended</p>
          <p className="text-2xl font-bold text-red-600">{stats.suspended}</p>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex items-center gap-2 px-3 py-2 bg-secondary rounded-lg flex-1 max-w-md">
          <Search className="w-4 h-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search drivers..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="bg-transparent border-none outline-none text-sm flex-1"
          />
        </div>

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
                <th className="text-left p-4 font-medium text-sm">Driver</th>
                <th className="text-left p-4 font-medium text-sm">Status</th>
                <th className="text-left p-4 font-medium text-sm">Rating</th>
                <th className="text-left p-4 font-medium text-sm">Deliveries</th>
                <th className="text-left p-4 font-medium text-sm">Earnings</th>
                <th className="text-left p-4 font-medium text-sm">Vehicle</th>
                <th className="text-left p-4 font-medium text-sm">Zone</th>
                <th className="text-right p-4 font-medium text-sm">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filteredDrivers.map((driver) => {
                const statusStyle = STATUS_STYLES[driver.status];
                const StatusIcon = statusStyle.icon;
                return (
                  <tr
                    key={driver.id}
                    className="hover:bg-secondary/30 transition-colors"
                  >
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full overflow-hidden bg-secondary">
                          <Image
                            src={driver.avatar}
                            alt={driver.name}
                            width={40}
                            height={40}
                            className="object-cover w-full h-full"
                          />
                        </div>
                        <div>
                          <p className="font-medium">{driver.name}</p>
                          <p className="text-sm text-muted-foreground">
                            {driver.email}
                          </p>
                        </div>
                      </div>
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
                        <span className="capitalize">{driver.status}</span>
                      </div>
                    </td>
                    <td className="p-4">
                      {driver.rating > 0 ? (
                        <div className="flex items-center gap-1">
                          <Star className="w-4 h-4 text-yellow-500 fill-current" />
                          <span className="font-medium">{driver.rating}</span>
                        </div>
                      ) : (
                        <span className="text-muted-foreground">—</span>
                      )}
                    </td>
                    <td className="p-4">
                      <span className="font-medium">
                        {driver.totalDeliveries.toLocaleString()}
                      </span>
                    </td>
                    <td className="p-4">
                      <span className="font-medium">
                        {formatPrice(driver.totalEarnings)}
                      </span>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center gap-2">
                        <Car className="w-4 h-4 text-muted-foreground" />
                        <span className="text-sm">
                          {driver.vehicle.year} {driver.vehicle.make}
                        </span>
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-muted-foreground" />
                        <span className="text-sm">{driver.zone}</span>
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center justify-end gap-2">
                        <Button size="sm" variant="ghost">
                          <Eye className="w-4 h-4" />
                        </Button>
                        <div className="relative">
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() =>
                              setSelectedDriver(
                                selectedDriver === driver.id ? null : driver.id
                              )
                            }
                          >
                            <MoreHorizontal className="w-4 h-4" />
                          </Button>

                          {selectedDriver === driver.id && (
                            <>
                              <div
                                className="fixed inset-0 z-40"
                                onClick={() => setSelectedDriver(null)}
                              />
                              <div className="absolute right-0 top-full mt-1 w-48 bg-card rounded-lg border border-border shadow-lg z-50">
                                <div className="p-1">
                                  <button className="w-full flex items-center gap-2 px-3 py-2 text-sm hover:bg-secondary rounded-md">
                                    <Eye className="w-4 h-4" />
                                    View Profile
                                  </button>
                                  <button className="w-full flex items-center gap-2 px-3 py-2 text-sm hover:bg-secondary rounded-md">
                                    <Phone className="w-4 h-4" />
                                    Contact Driver
                                  </button>
                                  {driver.status === "active" && (
                                    <button className="w-full flex items-center gap-2 px-3 py-2 text-sm text-red-600 hover:bg-secondary rounded-md">
                                      <Ban className="w-4 h-4" />
                                      Suspend Driver
                                    </button>
                                  )}
                                  {driver.status === "suspended" && (
                                    <button className="w-full flex items-center gap-2 px-3 py-2 text-sm text-green-600 hover:bg-secondary rounded-md">
                                      <CheckCircle2 className="w-4 h-4" />
                                      Reactivate
                                    </button>
                                  )}
                                  {driver.status === "pending" && (
                                    <button className="w-full flex items-center gap-2 px-3 py-2 text-sm text-green-600 hover:bg-secondary rounded-md">
                                      <CheckCircle2 className="w-4 h-4" />
                                      Verify Driver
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
            Showing {filteredDrivers.length} of {MOCK_DRIVERS.length} drivers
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
