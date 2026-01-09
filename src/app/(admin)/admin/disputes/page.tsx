"use client";

import React, { useState } from "react";
import {
  Search,
  AlertTriangle,
  Clock,
  CheckCircle2,
  XCircle,
  MessageSquare,
  DollarSign,
  ChevronRight,
  Eye,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn, formatPrice } from "@/lib/utils";

// Mock disputes data
const MOCK_DISPUTES = [
  {
    id: "DSP-1001",
    orderId: "ORD-8950",
    customer: { name: "John D.", email: "john.d@email.com" },
    restaurant: "Burger Palace",
    reason: "missing_items",
    description: "My order was missing the fries and one burger. I only received part of my order.",
    status: "open",
    orderTotal: 34.97,
    requestedRefund: 15.99,
    createdAt: "2025-01-09 10:30",
    lastUpdate: "2025-01-09 10:30",
  },
  {
    id: "DSP-1002",
    orderId: "ORD-8945",
    customer: { name: "Sarah M.", email: "sarah.m@email.com" },
    restaurant: "Sushi Master",
    reason: "wrong_order",
    description: "Received completely wrong items. Ordered salmon rolls but got California rolls instead.",
    status: "investigating",
    orderTotal: 52.50,
    requestedRefund: 52.50,
    createdAt: "2025-01-08 18:45",
    lastUpdate: "2025-01-09 09:15",
  },
  {
    id: "DSP-1003",
    orderId: "ORD-8940",
    customer: { name: "Mike R.", email: "mike.r@email.com" },
    restaurant: "Pizza Heaven",
    reason: "food_quality",
    description: "Pizza arrived cold and soggy. Completely inedible.",
    status: "open",
    orderTotal: 28.99,
    requestedRefund: 28.99,
    createdAt: "2025-01-08 20:15",
    lastUpdate: "2025-01-08 20:15",
  },
  {
    id: "DSP-1004",
    orderId: "ORD-8935",
    customer: { name: "Emily K.", email: "emily.k@email.com" },
    restaurant: "Thai Spice",
    reason: "late_delivery",
    description: "Order arrived 1.5 hours late. Food was cold.",
    status: "resolved",
    orderTotal: 41.25,
    requestedRefund: 20.00,
    refundedAmount: 15.00,
    resolution: "Partial refund issued for delivery delay",
    createdAt: "2025-01-07 19:30",
    lastUpdate: "2025-01-08 11:00",
  },
  {
    id: "DSP-1005",
    orderId: "ORD-8930",
    customer: { name: "David L.", email: "david.l@email.com" },
    restaurant: "Burger Palace",
    reason: "never_received",
    description: "Order marked as delivered but I never received it. Driver never showed up.",
    status: "rejected",
    orderTotal: 19.99,
    requestedRefund: 19.99,
    resolution: "GPS confirms delivery to correct address. Photo proof available.",
    createdAt: "2025-01-07 14:00",
    lastUpdate: "2025-01-08 10:30",
  },
];

type StatusFilter = "all" | "open" | "investigating" | "resolved" | "rejected";

const STATUS_STYLES: Record<string, { bg: string; text: string; icon: any }> = {
  open: { bg: "bg-red-100", text: "text-red-700", icon: AlertTriangle },
  investigating: { bg: "bg-yellow-100", text: "text-yellow-700", icon: Clock },
  resolved: { bg: "bg-green-100", text: "text-green-700", icon: CheckCircle2 },
  rejected: { bg: "bg-gray-100", text: "text-gray-700", icon: XCircle },
};

const REASON_LABELS: Record<string, string> = {
  missing_items: "Missing Items",
  wrong_order: "Wrong Order",
  food_quality: "Food Quality",
  late_delivery: "Late Delivery",
  never_received: "Never Received",
  other: "Other",
};

export default function DisputesPage() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [selectedDispute, setSelectedDispute] = useState<string | null>(null);

  const filteredDisputes = MOCK_DISPUTES.filter((dispute) => {
    const matchesSearch =
      dispute.id.toLowerCase().includes(search.toLowerCase()) ||
      dispute.orderId.toLowerCase().includes(search.toLowerCase()) ||
      dispute.customer.name.toLowerCase().includes(search.toLowerCase());
    const matchesStatus =
      statusFilter === "all" || dispute.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  // Calculate stats
  const stats = {
    total: MOCK_DISPUTES.length,
    open: MOCK_DISPUTES.filter((d) => d.status === "open").length,
    investigating: MOCK_DISPUTES.filter((d) => d.status === "investigating").length,
    resolved: MOCK_DISPUTES.filter((d) => d.status === "resolved").length,
    rejected: MOCK_DISPUTES.filter((d) => d.status === "rejected").length,
  };

  const selectedDisputeData = MOCK_DISPUTES.find((d) => d.id === selectedDispute);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold">Disputes & Refunds</h1>
        <p className="text-muted-foreground">
          Handle customer complaints and process refunds
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        <div className="bg-card rounded-xl border border-border p-4">
          <p className="text-sm text-muted-foreground">Total</p>
          <p className="text-2xl font-bold">{stats.total}</p>
        </div>
        <div className="bg-card rounded-xl border border-border p-4">
          <p className="text-sm text-muted-foreground">Open</p>
          <p className="text-2xl font-bold text-red-600">{stats.open}</p>
        </div>
        <div className="bg-card rounded-xl border border-border p-4">
          <p className="text-sm text-muted-foreground">Investigating</p>
          <p className="text-2xl font-bold text-yellow-600">{stats.investigating}</p>
        </div>
        <div className="bg-card rounded-xl border border-border p-4">
          <p className="text-sm text-muted-foreground">Resolved</p>
          <p className="text-2xl font-bold text-green-600">{stats.resolved}</p>
        </div>
        <div className="bg-card rounded-xl border border-border p-4">
          <p className="text-sm text-muted-foreground">Rejected</p>
          <p className="text-2xl font-bold text-gray-600">{stats.rejected}</p>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        {/* Search */}
        <div className="flex items-center gap-2 px-3 py-2 bg-secondary rounded-lg flex-1 max-w-md">
          <Search className="w-4 h-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search disputes or orders..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="bg-transparent border-none outline-none text-sm flex-1"
          />
        </div>

        {/* Status Filter */}
        <div className="flex gap-2 overflow-x-auto">
          {(["all", "open", "investigating", "resolved", "rejected"] as const).map(
            (status) => (
              <button
                key={status}
                onClick={() => setStatusFilter(status)}
                className={cn(
                  "px-3 py-2 text-sm font-medium rounded-lg transition-colors capitalize whitespace-nowrap",
                  statusFilter === status
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary text-muted-foreground hover:text-foreground"
                )}
              >
                {status}
              </button>
            )
          )}
        </div>
      </div>

      {/* Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Disputes List */}
        <div className="lg:col-span-2 space-y-4">
          {filteredDisputes.map((dispute) => {
            const statusStyle = STATUS_STYLES[dispute.status];
            const StatusIcon = statusStyle.icon;
            const isSelected = selectedDispute === dispute.id;

            return (
              <div
                key={dispute.id}
                onClick={() => setSelectedDispute(dispute.id)}
                className={cn(
                  "bg-card rounded-xl border p-4 cursor-pointer transition-all",
                  isSelected
                    ? "border-primary ring-2 ring-primary/20"
                    : "border-border hover:border-primary/50"
                )}
              >
                <div className="flex items-start justify-between gap-4 mb-3">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-mono font-medium">{dispute.id}</span>
                      <span className="text-muted-foreground">•</span>
                      <span className="text-sm text-muted-foreground">
                        {dispute.orderId}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {dispute.customer.name} • {dispute.restaurant}
                    </p>
                  </div>
                  <div
                    className={cn(
                      "flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium",
                      statusStyle.bg,
                      statusStyle.text
                    )}
                  >
                    <StatusIcon className="w-3 h-3" />
                    <span className="capitalize">{dispute.status}</span>
                  </div>
                </div>

                <div className="flex items-center gap-4 text-sm">
                  <span className="px-2 py-1 bg-secondary rounded text-muted-foreground">
                    {REASON_LABELS[dispute.reason]}
                  </span>
                  <span className="text-muted-foreground">
                    Requested: {formatPrice(dispute.requestedRefund)}
                  </span>
                </div>

                <p className="text-sm text-muted-foreground mt-3 line-clamp-2">
                  {dispute.description}
                </p>

                <div className="flex items-center justify-between mt-3 pt-3 border-t border-border">
                  <span className="text-xs text-muted-foreground">
                    Created {dispute.createdAt}
                  </span>
                  <ChevronRight className="w-4 h-4 text-muted-foreground" />
                </div>
              </div>
            );
          })}
        </div>

        {/* Detail Panel */}
        <div className="bg-card rounded-xl border border-border overflow-hidden">
          {selectedDisputeData ? (
            <>
              <div className="p-4 border-b border-border">
                <h3 className="font-semibold">Dispute Details</h3>
                <p className="text-sm text-muted-foreground">
                  {selectedDisputeData.id}
                </p>
              </div>

              <div className="p-4 space-y-4">
                {/* Status */}
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Status</p>
                  <div
                    className={cn(
                      "inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium",
                      STATUS_STYLES[selectedDisputeData.status].bg,
                      STATUS_STYLES[selectedDisputeData.status].text
                    )}
                  >
                    {React.createElement(STATUS_STYLES[selectedDisputeData.status].icon, {
                      className: "w-3 h-3",
                    })}
                    <span className="capitalize">{selectedDisputeData.status}</span>
                  </div>
                </div>

                {/* Customer */}
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Customer</p>
                  <p className="font-medium">{selectedDisputeData.customer.name}</p>
                  <p className="text-sm text-muted-foreground">
                    {selectedDisputeData.customer.email}
                  </p>
                </div>

                {/* Order */}
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Order</p>
                  <p className="font-medium">{selectedDisputeData.orderId}</p>
                  <p className="text-sm text-muted-foreground">
                    {selectedDisputeData.restaurant}
                  </p>
                </div>

                {/* Reason */}
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Reason</p>
                  <p className="font-medium">
                    {REASON_LABELS[selectedDisputeData.reason]}
                  </p>
                </div>

                {/* Description */}
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Description</p>
                  <p className="text-sm">{selectedDisputeData.description}</p>
                </div>

                {/* Amounts */}
                <div className="bg-secondary rounded-lg p-3 space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Order Total</span>
                    <span>{formatPrice(selectedDisputeData.orderTotal)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Requested Refund</span>
                    <span className="text-red-600">
                      {formatPrice(selectedDisputeData.requestedRefund)}
                    </span>
                  </div>
                  {selectedDisputeData.refundedAmount !== undefined && (
                    <div className="flex justify-between text-sm pt-2 border-t border-border">
                      <span className="text-muted-foreground">Refunded</span>
                      <span className="text-green-600 font-medium">
                        {formatPrice(selectedDisputeData.refundedAmount)}
                      </span>
                    </div>
                  )}
                </div>

                {/* Resolution */}
                {selectedDisputeData.resolution && (
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Resolution</p>
                    <p className="text-sm">{selectedDisputeData.resolution}</p>
                  </div>
                )}

                {/* Actions */}
                {selectedDisputeData.status === "open" ||
                selectedDisputeData.status === "investigating" ? (
                  <div className="pt-4 space-y-2">
                    <Button className="w-full" variant="outline">
                      <MessageSquare className="w-4 h-4 mr-2" />
                      Contact Customer
                    </Button>
                    <Button className="w-full" variant="outline">
                      <Eye className="w-4 h-4 mr-2" />
                      View Order Details
                    </Button>
                    <div className="grid grid-cols-2 gap-2">
                      <Button variant="outline" className="text-red-600">
                        <XCircle className="w-4 h-4 mr-2" />
                        Reject
                      </Button>
                      <Button className="bg-green-600 hover:bg-green-700">
                        <DollarSign className="w-4 h-4 mr-2" />
                        Refund
                      </Button>
                    </div>
                  </div>
                ) : null}
              </div>
            </>
          ) : (
            <div className="p-8 text-center">
              <AlertTriangle className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
              <p className="font-medium mb-1">Select a dispute</p>
              <p className="text-sm text-muted-foreground">
                Click on a dispute to view details and take action
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
