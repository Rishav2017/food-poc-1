"use client";

import { useState } from "react";
import {
  Search,
  Plus,
  MoreHorizontal,
  Tag,
  Percent,
  DollarSign,
  Calendar,
  Copy,
  Trash2,
  Edit,
  CheckCircle2,
  XCircle,
  Users,
  ChevronLeft,
  ChevronRight,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn, formatPrice } from "@/lib/utils";

// Mock promo codes data
const MOCK_PROMO_CODES = [
  {
    id: "promo-1",
    code: "WELCOME50",
    discountType: "percentage",
    discountValue: 50,
    minOrderAmount: 20,
    maxUses: 1000,
    usedCount: 547,
    validFrom: "2025-01-01",
    validUntil: "2025-01-31",
    isActive: true,
    applicableTo: "new_users",
  },
  {
    id: "promo-2",
    code: "SAVE10",
    discountType: "fixed",
    discountValue: 10,
    minOrderAmount: 30,
    maxUses: null,
    usedCount: 1234,
    validFrom: "2024-12-01",
    validUntil: "2025-03-31",
    isActive: true,
    applicableTo: "all",
  },
  {
    id: "promo-3",
    code: "FREESHIP",
    discountType: "fixed",
    discountValue: 5,
    minOrderAmount: 15,
    maxUses: 500,
    usedCount: 500,
    validFrom: "2024-11-01",
    validUntil: "2024-12-31",
    isActive: false,
    applicableTo: "all",
  },
  {
    id: "promo-4",
    code: "VIP20",
    discountType: "percentage",
    discountValue: 20,
    minOrderAmount: 50,
    maxUses: 100,
    usedCount: 45,
    validFrom: "2025-01-01",
    validUntil: "2025-06-30",
    isActive: true,
    applicableTo: "all",
  },
  {
    id: "promo-5",
    code: "NEWYEAR25",
    discountType: "percentage",
    discountValue: 25,
    minOrderAmount: 40,
    maxUses: 2000,
    usedCount: 1890,
    validFrom: "2025-01-01",
    validUntil: "2025-01-15",
    isActive: true,
    applicableTo: "all",
  },
];

type StatusFilter = "all" | "active" | "inactive" | "expired";

export default function PromoCodesPage() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [selectedPromo, setSelectedPromo] = useState<string | null>(null);
  const [showCreateModal, setShowCreateModal] = useState(false);

  const today = new Date().toISOString().split("T")[0];

  const getPromoStatus = (promo: typeof MOCK_PROMO_CODES[0]) => {
    if (promo.validUntil < today) return "expired";
    if (!promo.isActive) return "inactive";
    if (promo.maxUses && promo.usedCount >= promo.maxUses) return "exhausted";
    return "active";
  };

  const filteredPromoCodes = MOCK_PROMO_CODES.filter((promo) => {
    const matchesSearch = promo.code.toLowerCase().includes(search.toLowerCase());
    const status = getPromoStatus(promo);
    const matchesStatus =
      statusFilter === "all" ||
      (statusFilter === "active" && status === "active") ||
      (statusFilter === "inactive" && (status === "inactive" || status === "exhausted")) ||
      (statusFilter === "expired" && status === "expired");
    return matchesSearch && matchesStatus;
  });

  // Calculate stats
  const stats = {
    total: MOCK_PROMO_CODES.length,
    active: MOCK_PROMO_CODES.filter((p) => getPromoStatus(p) === "active").length,
    totalUsed: MOCK_PROMO_CODES.reduce((sum, p) => sum + p.usedCount, 0),
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Promo Codes</h1>
          <p className="text-muted-foreground">
            Create and manage promotional discounts
          </p>
        </div>
        <Button onClick={() => setShowCreateModal(true)}>
          <Plus className="w-4 h-4 mr-2" />
          Create Promo Code
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-card rounded-xl border border-border p-4">
          <div className="flex items-center gap-2 mb-2">
            <Tag className="w-4 h-4 text-primary" />
            <span className="text-sm text-muted-foreground">Total Codes</span>
          </div>
          <p className="text-2xl font-bold">{stats.total}</p>
        </div>
        <div className="bg-card rounded-xl border border-border p-4">
          <div className="flex items-center gap-2 mb-2">
            <CheckCircle2 className="w-4 h-4 text-green-600" />
            <span className="text-sm text-muted-foreground">Active</span>
          </div>
          <p className="text-2xl font-bold text-green-600">{stats.active}</p>
        </div>
        <div className="bg-card rounded-xl border border-border p-4">
          <div className="flex items-center gap-2 mb-2">
            <Users className="w-4 h-4 text-blue-600" />
            <span className="text-sm text-muted-foreground">Total Uses</span>
          </div>
          <p className="text-2xl font-bold">{stats.totalUsed.toLocaleString()}</p>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex items-center gap-2 px-3 py-2 bg-secondary rounded-lg flex-1 max-w-md">
          <Search className="w-4 h-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search promo codes..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="bg-transparent border-none outline-none text-sm flex-1"
          />
        </div>

        <div className="flex gap-2">
          {(["all", "active", "inactive", "expired"] as const).map((status) => (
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

      {/* Promo Codes Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredPromoCodes.map((promo) => {
          const status = getPromoStatus(promo);
          const usagePercent = promo.maxUses
            ? Math.round((promo.usedCount / promo.maxUses) * 100)
            : null;

          return (
            <div
              key={promo.id}
              className="bg-card rounded-xl border border-border overflow-hidden"
            >
              {/* Header */}
              <div className="p-4 border-b border-border">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <div
                      className={cn(
                        "w-10 h-10 rounded-lg flex items-center justify-center",
                        promo.discountType === "percentage"
                          ? "bg-purple-100"
                          : "bg-green-100"
                      )}
                    >
                      {promo.discountType === "percentage" ? (
                        <Percent
                          className={cn(
                            "w-5 h-5",
                            promo.discountType === "percentage"
                              ? "text-purple-600"
                              : "text-green-600"
                          )}
                        />
                      ) : (
                        <DollarSign className="w-5 h-5 text-green-600" />
                      )}
                    </div>
                    <div>
                      <p className="font-mono font-bold">{promo.code}</p>
                      <p className="text-sm text-muted-foreground">
                        {promo.discountType === "percentage"
                          ? `${promo.discountValue}% off`
                          : `$${promo.discountValue} off`}
                      </p>
                    </div>
                  </div>
                  <div
                    className={cn(
                      "px-2 py-1 rounded-full text-xs font-medium",
                      status === "active"
                        ? "bg-green-100 text-green-700"
                        : status === "expired"
                        ? "bg-gray-100 text-gray-700"
                        : "bg-red-100 text-red-700"
                    )}
                  >
                    {status === "exhausted" ? "Used Up" : status}
                  </div>
                </div>

                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Calendar className="w-4 h-4" />
                  <span>
                    {promo.validFrom} - {promo.validUntil}
                  </span>
                </div>
              </div>

              {/* Details */}
              <div className="p-4 space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Min. Order</span>
                  <span className="font-medium">{formatPrice(promo.minOrderAmount)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Usage</span>
                  <span className="font-medium">
                    {promo.usedCount.toLocaleString()}
                    {promo.maxUses && ` / ${promo.maxUses.toLocaleString()}`}
                  </span>
                </div>
                {usagePercent !== null && (
                  <div className="w-full h-2 bg-secondary rounded-full overflow-hidden">
                    <div
                      className={cn(
                        "h-full transition-all",
                        usagePercent >= 90
                          ? "bg-red-500"
                          : usagePercent >= 70
                          ? "bg-yellow-500"
                          : "bg-green-500"
                      )}
                      style={{ width: `${usagePercent}%` }}
                    />
                  </div>
                )}
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Applies To</span>
                  <span className="font-medium capitalize">
                    {promo.applicableTo === "new_users" ? "New Users" : "All Users"}
                  </span>
                </div>
              </div>

              {/* Actions */}
              <div className="px-4 pb-4 flex gap-2">
                <Button
                  size="sm"
                  variant="outline"
                  className="flex-1"
                  onClick={() => navigator.clipboard.writeText(promo.code)}
                >
                  <Copy className="w-4 h-4 mr-1" />
                  Copy
                </Button>
                <Button size="sm" variant="outline">
                  <Edit className="w-4 h-4" />
                </Button>
                <Button size="sm" variant="outline" className="text-red-600">
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Create Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-card rounded-2xl w-full max-w-md">
            <div className="p-4 border-b border-border flex items-center justify-between">
              <h2 className="text-lg font-semibold">Create Promo Code</h2>
              <button
                onClick={() => setShowCreateModal(false)}
                className="p-2 hover:bg-secondary rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-4 space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">Code</label>
                <input
                  type="text"
                  placeholder="e.g., SUMMER20"
                  className="w-full px-3 py-2 bg-secondary rounded-lg outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Type</label>
                  <select className="w-full px-3 py-2 bg-secondary rounded-lg outline-none">
                    <option value="percentage">Percentage</option>
                    <option value="fixed">Fixed Amount</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Value</label>
                  <input
                    type="number"
                    placeholder="20"
                    className="w-full px-3 py-2 bg-secondary rounded-lg outline-none"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Min. Order Amount</label>
                <input
                  type="number"
                  placeholder="25"
                  className="w-full px-3 py-2 bg-secondary rounded-lg outline-none"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Valid From</label>
                  <input
                    type="date"
                    className="w-full px-3 py-2 bg-secondary rounded-lg outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Valid Until</label>
                  <input
                    type="date"
                    className="w-full px-3 py-2 bg-secondary rounded-lg outline-none"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Max Uses (optional)</label>
                <input
                  type="number"
                  placeholder="Leave empty for unlimited"
                  className="w-full px-3 py-2 bg-secondary rounded-lg outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Applies To</label>
                <select className="w-full px-3 py-2 bg-secondary rounded-lg outline-none">
                  <option value="all">All Users</option>
                  <option value="new_users">New Users Only</option>
                </select>
              </div>
            </div>
            <div className="p-4 border-t border-border flex gap-3">
              <Button
                variant="outline"
                className="flex-1"
                onClick={() => setShowCreateModal(false)}
              >
                Cancel
              </Button>
              <Button className="flex-1">Create Code</Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
