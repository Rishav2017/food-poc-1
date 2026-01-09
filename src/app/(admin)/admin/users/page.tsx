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
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn, formatPrice } from "@/lib/utils";

// Mock users data
const MOCK_USERS = [
  {
    id: "user-1",
    name: "John Doe",
    email: "john.doe@email.com",
    phone: "+1 (555) 123-4567",
    role: "customer",
    status: "active",
    totalOrders: 47,
    totalSpent: 1280.50,
    createdAt: "Jan 15, 2024",
  },
  {
    id: "user-2",
    name: "Sarah Miller",
    email: "sarah.m@email.com",
    phone: "+1 (555) 234-5678",
    role: "customer",
    status: "active",
    totalOrders: 128,
    totalSpent: 3450.75,
    createdAt: "Nov 20, 2023",
  },
  {
    id: "user-3",
    name: "Mike Johnson",
    email: "mike.j@email.com",
    phone: "+1 (555) 345-6789",
    role: "restaurant_owner",
    status: "active",
    totalOrders: 0,
    totalSpent: 0,
    createdAt: "Dec 10, 2023",
  },
  {
    id: "user-4",
    name: "Emily Chen",
    email: "emily.c@email.com",
    phone: "+1 (555) 456-7890",
    role: "driver",
    status: "active",
    totalOrders: 0,
    totalSpent: 0,
    createdAt: "Feb 5, 2024",
  },
  {
    id: "user-5",
    name: "David Wilson",
    email: "david.w@email.com",
    phone: "+1 (555) 567-8901",
    role: "customer",
    status: "banned",
    totalOrders: 12,
    totalSpent: 340.25,
    createdAt: "Mar 1, 2024",
  },
  {
    id: "user-6",
    name: "Lisa Anderson",
    email: "lisa.a@email.com",
    phone: "+1 (555) 678-9012",
    role: "admin",
    status: "active",
    totalOrders: 0,
    totalSpent: 0,
    createdAt: "Jan 1, 2024",
  },
];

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

  const filteredUsers = MOCK_USERS.filter((user) => {
    const matchesSearch =
      user.name.toLowerCase().includes(search.toLowerCase()) ||
      user.email.toLowerCase().includes(search.toLowerCase());
    const matchesRole = roleFilter === "all" || user.role === roleFilter;
    const matchesStatus = statusFilter === "all" || user.status === statusFilter;
    return matchesSearch && matchesRole && matchesStatus;
  });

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
          <p className="text-2xl font-bold">12,450</p>
        </div>
        <div className="bg-card rounded-xl border border-border p-4">
          <div className="flex items-center gap-2 mb-2">
            <Store className="w-4 h-4 text-orange-600" />
            <span className="text-sm text-muted-foreground">Restaurant Owners</span>
          </div>
          <p className="text-2xl font-bold">234</p>
        </div>
        <div className="bg-card rounded-xl border border-border p-4">
          <div className="flex items-center gap-2 mb-2">
            <Truck className="w-4 h-4 text-green-600" />
            <span className="text-sm text-muted-foreground">Drivers</span>
          </div>
          <p className="text-2xl font-bold">89</p>
        </div>
        <div className="bg-card rounded-xl border border-border p-4">
          <div className="flex items-center gap-2 mb-2">
            <Shield className="w-4 h-4 text-purple-600" />
            <span className="text-sm text-muted-foreground">Admins</span>
          </div>
          <p className="text-2xl font-bold">5</p>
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
      <div className="bg-card rounded-xl border border-border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border bg-secondary/50">
                <th className="text-left p-4 font-medium text-sm">User</th>
                <th className="text-left p-4 font-medium text-sm">Role</th>
                <th className="text-left p-4 font-medium text-sm">Status</th>
                <th className="text-left p-4 font-medium text-sm">Orders</th>
                <th className="text-left p-4 font-medium text-sm">Total Spent</th>
                <th className="text-left p-4 font-medium text-sm">Joined</th>
                <th className="text-right p-4 font-medium text-sm">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filteredUsers.map((user) => {
                const roleStyle = ROLE_STYLES[user.role];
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
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </div>
                        <div>
                          <p className="font-medium">{user.name}</p>
                          <p className="text-sm text-muted-foreground">
                            {user.email}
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
                          user.status === "active"
                            ? "bg-green-100 text-green-700"
                            : "bg-red-100 text-red-700"
                        )}
                      >
                        <span className="capitalize">{user.status}</span>
                      </div>
                    </td>
                    <td className="p-4">
                      {user.role === "customer" ? (
                        <div className="flex items-center gap-1">
                          <ShoppingBag className="w-4 h-4 text-muted-foreground" />
                          <span className="font-medium">{user.totalOrders}</span>
                        </div>
                      ) : (
                        <span className="text-muted-foreground">—</span>
                      )}
                    </td>
                    <td className="p-4">
                      {user.role === "customer" ? (
                        <div className="flex items-center gap-1">
                          <DollarSign className="w-4 h-4 text-muted-foreground" />
                          <span className="font-medium">
                            {formatPrice(user.totalSpent)}
                          </span>
                        </div>
                      ) : (
                        <span className="text-muted-foreground">—</span>
                      )}
                    </td>
                    <td className="p-4">
                      <span className="text-muted-foreground">{user.createdAt}</span>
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
                                  {user.status === "active" ? (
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
              })}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="p-4 border-t border-border flex items-center justify-between">
          <p className="text-sm text-muted-foreground">
            Showing {filteredUsers.length} of {MOCK_USERS.length} users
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
