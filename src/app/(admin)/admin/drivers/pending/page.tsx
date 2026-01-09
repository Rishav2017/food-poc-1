"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Truck,
  Phone,
  Mail,
  Clock,
  CheckCircle2,
  XCircle,
  ExternalLink,
  FileText,
  User,
  Car,
  MapPin,
  Calendar,
  Shield,
  Loader2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useDrivers } from "@/lib/hooks/useApi";

export default function PendingDriversPage() {
  const [selectedDriver, setSelectedDriver] = useState<string | null>(null);
  const [rejectReason, setRejectReason] = useState("");
  const [showRejectModal, setShowRejectModal] = useState(false);

  // Fetch pending drivers from API
  const { drivers, loading, error } = useDrivers({ status: "pending" });
  const pendingDrivers = drivers.filter((d) => !d.is_verified);

  useEffect(() => {
    if (pendingDrivers.length > 0 && !selectedDriver) {
      setSelectedDriver(pendingDrivers[0].id);
    }
  }, [pendingDrivers, selectedDriver]);

  const selected = pendingDrivers.find((d) => d.id === selectedDriver);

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
          Failed to load pending drivers: {error}
        </div>
      </div>
    );
  }

  if (pendingDrivers.length === 0) {
    return (
      <div className="space-y-6">
        <div className="flex items-center gap-4">
          <Link href="/admin/drivers">
            <Button variant="ghost" size="sm">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </Button>
          </Link>
          <div>
            <h1 className="text-2xl font-bold">Driver Verification</h1>
            <p className="text-muted-foreground">No drivers awaiting verification</p>
          </div>
        </div>
        <div className="bg-card rounded-xl border border-border p-12 text-center">
          <Truck className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
          <p className="font-medium">All drivers have been verified</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Link href="/admin/drivers">
          <Button variant="ghost" size="sm">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>
        </Link>
        <div>
          <h1 className="text-2xl font-bold">Driver Verification</h1>
          <p className="text-muted-foreground">
            {pendingDrivers.length} drivers awaiting verification
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Driver List */}
        <div className="space-y-4">
          {pendingDrivers.map((driver) => (
            <button
              key={driver.id}
              onClick={() => setSelectedDriver(driver.id)}
              className={cn(
                "w-full text-left bg-card rounded-xl border p-4 transition-all",
                selectedDriver === driver.id
                  ? "border-primary ring-2 ring-primary/20"
                  : "border-border hover:border-primary/50"
              )}
            >
              <div className="flex items-start gap-3">
                <div className="w-12 h-12 rounded-full bg-secondary shrink-0 flex items-center justify-center font-medium">
                  {driver.name
                    ? driver.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")
                        .toUpperCase()
                        .slice(0, 2)
                    : driver.email?.[0]?.toUpperCase() || "D"}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold truncate">{driver.name || "No name"}</p>
                  <p className="text-sm text-muted-foreground">
                    {driver.email || driver.phone || "—"}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    <Clock className="w-3 h-3 inline mr-1" />
                    {driver.created_at
                      ? new Date(driver.created_at).toLocaleDateString()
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
              {/* Profile Header */}
              <div className="p-6 border-b border-border">
                <div className="flex items-start gap-4">
                  <div className="w-20 h-20 rounded-full bg-secondary flex items-center justify-center font-medium text-2xl">
                    {selected.name
                      ? selected.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")
                          .toUpperCase()
                          .slice(0, 2)
                      : selected.email?.[0]?.toUpperCase() || "D"}
                  </div>
                  <div>
                    <h2 className="text-xl font-bold">{selected.name || "No name"}</h2>
                    <p className="text-muted-foreground">
                      {selected.created_at
                        ? `Applied ${new Date(selected.created_at).toLocaleDateString()}`
                        : "—"}
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-6 space-y-6">
                {/* Contact Info */}
                <div>
                  <h3 className="font-semibold mb-3">Contact Information</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {selected.email && (
                      <div className="flex items-center gap-3 p-3 bg-secondary rounded-lg">
                        <Mail className="w-5 h-5 text-muted-foreground" />
                        <div>
                          <p className="text-xs text-muted-foreground">Email</p>
                          <p className="font-medium">{selected.email}</p>
                        </div>
                      </div>
                    )}
                    {selected.phone && (
                      <div className="flex items-center gap-3 p-3 bg-secondary rounded-lg">
                        <Phone className="w-5 h-5 text-muted-foreground" />
                        <div>
                          <p className="text-xs text-muted-foreground">Phone</p>
                          <p className="font-medium">{selected.phone}</p>
                        </div>
                      </div>
                    )}
                  </div>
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
                    <Shield className="w-4 h-4 mr-2" />
                    Verify Driver
                  </Button>
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-card rounded-xl border border-border p-12 text-center">
              <Truck className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
              <p className="font-medium">Select a driver</p>
              <p className="text-sm text-muted-foreground">
                Click on a driver to review their application
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Reject Modal */}
      {showRejectModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-card rounded-2xl w-full max-w-md p-6">
            <h3 className="text-lg font-semibold mb-4">Reject Driver Application</h3>
            <p className="text-muted-foreground mb-4">
              Please provide a reason for rejecting this driver application.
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
