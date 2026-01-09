"use client";

import { useState } from "react";
import {
  Search,
  MoreHorizontal,
  ChevronLeft,
  ChevronRight,
  Eye,
  Ban,
  Shield,
  User,
  Store,
  Truck,
  ShoppingBag,
  DollarSign,
  Loader2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn, formatPrice } from "@/lib/utils";
import { useProfiles, useAdminStats } from "@/lib/hooks/useApi";

type RoleFilter = "all" | "customer" | "restaurant_owner" | "driver" | "admin";
type StatusFilter = "all" | "active" | "banned";

const ROLE_STYLES: Record<string, { bg: string; text: string; icon: any; label: string }> = {
  customer: { bg: "bg-blue-100", text: "text-blue-700", icon: User, label: "Customer" },
  restaurant_owner: { bg: "bg-orange-100", text: "text-orange-700", icon: Store, label: "Restaurant" },
  driver: { bg: "bg-green-100", text: "text-green-700", icon: Truck, label: "Driver" },
  admin: { bg: "bg-purple-100", text: "text-purple-700", icon: Shield, label: "Admin" },
};

export default function UsersPage() {
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState<RoleFilter>("all");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [selectedUser, setSelectedUser] = useState<string | null>(null);

  // Fetch users from API
  const { profiles, loading, error, refetch } = useProfiles({
    role: roleFilter !== "all" ? roleFilter : undefined,
    search: search || undefined,
  });

  // Fetch stats for counts
  const { stats } = useAdminStats();

  // Filter by status
  const filteredUsers = profiles.filter((user) => {
    const matchesStatus =
      statusFilter === "all" ||
      (statusFilter === "active" && !user.is_banned) ||
      (statusFilter === "banned" && user.is_banned);
    return matchesStatus;
  });

  if (error) {
    return (
      <div className="space-y-6">
        <div className="text-center py-8 text-destructive">
          Failed to load users: {error}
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
      <div>
        <h1 className="text-2xl font-bold">Users</h1>
        <p className="text-muted-foreground">
          Manage all users on the platform
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-card rounded-xl border border-border p-4">
          <div className="flex items-center gap-2 mb-2">
            <User className="w-4 h-4 text-blue-600" />
            <span className="text-sm text-muted-foreground">Customers</span>
          </div>
          <p className="text-2xl font-bold">
            {profiles.filter((p) => p.role === "customer").length}
          </p>
        </div>
        <div className="bg-card rounded-xl border border-border p-4">
          <div className="flex items-center gap-2 mb-2">
            <Store className="w-4 h-4 text-orange-600" />
            <span className="text-sm text-muted-foreground">Restaurant Owners</span>
          </div>
          <p className="text-2xl font-bold">
            {profiles.filter((p) => p.role === "restaurant_owner").length}
          </p>
        </div>
        <div className="bg-card rounded-xl border border-border p-4">
          <div className="flex items-center gap-2 mb-2">
            <Truck className="w-4 h-4 text-green-600" />
            <span className="text-sm text-muted-foreground">Drivers</span>
          </div>
          <p className="text-2xl font-bold">
            {profiles.filter((p) => p.role === "driver").length}
          </p>
        </div>
        <div className="bg-card rounded-xl border border-border p-4">
          <div className="flex items-center gap-2 mb-2">
            <Shield className="w-4 h-4 text-purple-600" />
            <span className="text-sm text-muted-foreground">Admins</span>
          </div>
          <p className="text-2xl font-bold">
            {profiles.filter((p) => p.role === "admin").length}
          </p>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        {/* Search */}
        <div className="flex items-center gap-2 px-3 py-2 bg-secondary rounded-lg flex-1 max-w-md">
          <Search className="w-4 h-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search users..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="bg-transparent border-none outline-none text-sm flex-1"
          />
        </div>

        {/* Role Filter */}
        <div className="flex gap-2 overflow-x-auto">
          {(["all", "customer", "restaurant_owner", "driver", "admin"] as const).map(
            (role) => (
              <button
                key={role}
                onClick={() => setRoleFilter(role)}
                className={cn(
                  "px-3 py-2 text-sm font-medium rounded-lg transition-colors whitespace-nowrap",
                  roleFilter === role
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary text-muted-foreground hover:text-foreground"
                )}
              >
                {role === "all"
                  ? "All"
                  : role === "restaurant_owner"
                  ? "Restaurant"
                  : role.charAt(0).toUpperCase() + role.slice(1)}
              </button>
            )
          )}
        </div>

        {/* Status Filter */}
        <div className="flex gap-2">
          <button
            onClick={() =>
              setStatusFilter(statusFilter === "active" ? "all" : "active")
            }
            className={cn(
              "px-3 py-2 text-sm font-medium rounded-lg transition-colors",
              statusFilter === "active"
                ? "bg-green-100 text-green-700"
                : "bg-secondary text-muted-foreground"
            )}
          >
            Active
          </button>
          <button
            onClick={() =>
              setStatusFilter(statusFilter === "banned" ? "all" : "banned")
            }
            className={cn(
              "px-3 py-2 text-sm font-medium rounded-lg transition-colors",
              statusFilter === "banned"
                ? "bg-red-100 text-red-700"
                : "bg-secondary text-muted-foreground"
            )}
          >
            Banned
          </button>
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
                  <th className="text-left p-4 font-medium text-sm">User</th>
                  <th className="text-left p-4 font-medium text-sm">Role</th>
                  <th className="text-left p-4 font-medium text-sm">Status</th>
                  <th className="text-left p-4 font-medium text-sm">Phone</th>
                  <th className="text-left p-4 font-medium text-sm">Joined</th>
                  <th className="text-right p-4 font-medium text-sm">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filteredUsers.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="p-8 text-center text-muted-foreground">
                      No users found
                    </td>
                  </tr>
                ) : (
                  filteredUsers.map((user) => {
                    const roleStyle = ROLE_STYLES[user.role] || ROLE_STYLES.customer;
                    const RoleIcon = roleStyle.icon;
                    return (
                      <tr
                        key={user.id}
                        className="hover:bg-secondary/30 transition-colors"
                      >
                        <td className="p-4">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center font-medium">
                              {user.name
                                ? user.name
                                    .split(" ")
                                    .map((n) => n[0])
                                    .join("")
                                    .toUpperCase()
                                    .slice(0, 2)
                                : user.email?.[0]?.toUpperCase() || "U"}
                            </div>
                            <div>
                              <p className="font-medium">{user.name || "No name"}</p>
                              <p className="text-sm text-muted-foreground">
                                {user.email || user.phone || "—"}
                              </p>
                            </div>
                          </div>
                        </td>
                        <td className="p-4">
                          <div
                            className={cn(
                              "inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium",
                              roleStyle.bg,
                              roleStyle.text
                            )}
                          >
                            <RoleIcon className="w-3 h-3" />
                            <span>{roleStyle.label}</span>
                          </div>
                        </td>
                        <td className="p-4">
                          <div
                            className={cn(
                              "inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium",
                              user.is_banned
                                ? "bg-red-100 text-red-700"
                                : "bg-green-100 text-green-700"
                            )}
                          >
                            <span className="capitalize">
                              {user.is_banned ? "banned" : "active"}
                            </span>
                          </div>
                        </td>
                        <td className="p-4">
                          <span className="text-muted-foreground">
                            {user.phone || "—"}
                          </span>
                        </td>
                        <td className="p-4">
                          <span className="text-muted-foreground text-sm">
                            {user.created_at
                              ? new Date(user.created_at).toLocaleDateString()
                              : "—"}
                          </span>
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
                                  setSelectedUser(
                                    selectedUser === user.id ? null : user.id
                                  )
                                }
                              >
                                <MoreHorizontal className="w-4 h-4" />
                              </Button>

                              {selectedUser === user.id && (
                                <>
                                  <div
                                    className="fixed inset-0 z-40"
                                    onClick={() => setSelectedUser(null)}
                                  />
                                  <div className="absolute right-0 top-full mt-1 w-48 bg-card rounded-lg border border-border shadow-lg z-50">
                                    <div className="p-1">
                                      <button className="w-full flex items-center gap-2 px-3 py-2 text-sm hover:bg-secondary rounded-md">
                                        <Eye className="w-4 h-4" />
                                        View Profile
                                      </button>
                                      {!user.is_banned ? (
                                        <button className="w-full flex items-center gap-2 px-3 py-2 text-sm text-red-600 hover:bg-secondary rounded-md">
                                          <Ban className="w-4 h-4" />
                                          Ban User
                                        </button>
                                      ) : (
                                        <button className="w-full flex items-center gap-2 px-3 py-2 text-sm text-green-600 hover:bg-secondary rounded-md">
                                          <Shield className="w-4 h-4" />
                                          Unban User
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
              Showing {filteredUsers.length} of {profiles.length} users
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
