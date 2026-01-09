"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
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
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

// Mock pending drivers
const MOCK_PENDING_DRIVERS = [
  {
    id: "drv-p1",
    name: "James Wilson",
    email: "james.w@email.com",
    phone: "+1 (555) 345-6789",
    dateOfBirth: "1990-05-15",
    address: "123 Oak Street, Oakland, CA 94601",
    zone: "Oakland",
    vehicle: {
      make: "Ford",
      model: "Focus",
      year: 2019,
      color: "Blue",
      licensePlate: "ABC 1234",
    },
    documents: [
      { name: "Driver's License", status: "uploaded", expiry: "2026-12-15" },
      { name: "Vehicle Registration", status: "uploaded", expiry: "2025-06-30" },
      { name: "Insurance", status: "uploaded", expiry: "2025-03-15" },
      { name: "Background Check", status: "pending", expiry: null },
    ],
    submittedAt: "3 hours ago",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop",
  },
  {
    id: "drv-p2",
    name: "Robert Kim",
    email: "robert.k@email.com",
    phone: "+1 (555) 567-8901",
    dateOfBirth: "1988-11-22",
    address: "456 Pine Avenue, San Francisco, CA 94102",
    zone: "San Francisco",
    vehicle: {
      make: "Hyundai",
      model: "Elantra",
      year: 2022,
      color: "Silver",
      licensePlate: "XYZ 5678",
    },
    documents: [
      { name: "Driver's License", status: "uploaded", expiry: "2027-08-20" },
      { name: "Vehicle Registration", status: "uploaded", expiry: "2025-09-10" },
      { name: "Insurance", status: "uploaded", expiry: "2025-07-01" },
      { name: "Background Check", status: "uploaded", expiry: null },
    ],
    submittedAt: "1 day ago",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop",
  },
];

export default function PendingDriversPage() {
  const [selectedDriver, setSelectedDriver] = useState<string | null>(
    MOCK_PENDING_DRIVERS[0]?.id || null
  );
  const [rejectReason, setRejectReason] = useState("");
  const [showRejectModal, setShowRejectModal] = useState(false);

  const selected = MOCK_PENDING_DRIVERS.find((d) => d.id === selectedDriver);

  const getDocumentStatusColor = (status: string) => {
    switch (status) {
      case "uploaded":
        return "bg-green-100 text-green-700";
      case "pending":
        return "bg-yellow-100 text-yellow-700";
      case "rejected":
        return "bg-red-100 text-red-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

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
            {MOCK_PENDING_DRIVERS.length} drivers awaiting verification
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Driver List */}
        <div className="space-y-4">
          {MOCK_PENDING_DRIVERS.map((driver) => (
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
                <div className="w-12 h-12 rounded-full overflow-hidden bg-secondary shrink-0">
                  <Image
                    src={driver.avatar}
                    alt={driver.name}
                    width={48}
                    height={48}
                    className="object-cover w-full h-full"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold truncate">{driver.name}</p>
                  <p className="text-sm text-muted-foreground">{driver.zone}</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    <Clock className="w-3 h-3 inline mr-1" />
                    {driver.submittedAt}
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
                  <div className="w-20 h-20 rounded-full overflow-hidden bg-secondary">
                    <Image
                      src={selected.avatar}
                      alt={selected.name}
                      width={80}
                      height={80}
                      className="object-cover w-full h-full"
                    />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold">{selected.name}</h2>
                    <p className="text-muted-foreground">{selected.zone} Area</p>
                    <p className="text-sm text-muted-foreground mt-1">
                      Applied {selected.submittedAt}
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-6 space-y-6">
                {/* Contact Info */}
                <div>
                  <h3 className="font-semibold mb-3">Contact Information</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex items-center gap-3 p-3 bg-secondary rounded-lg">
                      <Mail className="w-5 h-5 text-muted-foreground" />
                      <div>
                        <p className="text-xs text-muted-foreground">Email</p>
                        <p className="font-medium">{selected.email}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 p-3 bg-secondary rounded-lg">
                      <Phone className="w-5 h-5 text-muted-foreground" />
                      <div>
                        <p className="text-xs text-muted-foreground">Phone</p>
                        <p className="font-medium">{selected.phone}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 p-3 bg-secondary rounded-lg">
                      <Calendar className="w-5 h-5 text-muted-foreground" />
                      <div>
                        <p className="text-xs text-muted-foreground">Date of Birth</p>
                        <p className="font-medium">{selected.dateOfBirth}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 p-3 bg-secondary rounded-lg">
                      <MapPin className="w-5 h-5 text-muted-foreground" />
                      <div>
                        <p className="text-xs text-muted-foreground">Address</p>
                        <p className="font-medium text-sm">{selected.address}</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Vehicle Info */}
                <div>
                  <h3 className="font-semibold mb-3">Vehicle Information</h3>
                  <div className="bg-secondary rounded-lg p-4">
                    <div className="flex items-center gap-3 mb-3">
                      <Car className="w-6 h-6 text-muted-foreground" />
                      <div>
                        <p className="font-semibold">
                          {selected.vehicle.year} {selected.vehicle.make} {selected.vehicle.model}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {selected.vehicle.color} • {selected.vehicle.licensePlate}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Documents */}
                <div>
                  <h3 className="font-semibold mb-3">Documents</h3>
                  <div className="space-y-3">
                    {selected.documents.map((doc) => (
                      <div
                        key={doc.name}
                        className="flex items-center justify-between p-3 bg-secondary rounded-lg"
                      >
                        <div className="flex items-center gap-3">
                          <FileText className="w-5 h-5 text-muted-foreground" />
                          <div>
                            <p className="font-medium">{doc.name}</p>
                            {doc.expiry && (
                              <p className="text-xs text-muted-foreground">
                                Expires: {doc.expiry}
                              </p>
                            )}
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <span
                            className={cn(
                              "px-2 py-1 rounded-full text-xs font-medium capitalize",
                              getDocumentStatusColor(doc.status)
                            )}
                          >
                            {doc.status}
                          </span>
                          {doc.status === "uploaded" && (
                            <button className="text-primary hover:underline">
                              <ExternalLink className="w-4 h-4" />
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Verification Checklist */}
                <div>
                  <h3 className="font-semibold mb-3">Verification Checklist</h3>
                  <div className="space-y-2">
                    {[
                      { label: "Valid driver's license", checked: true },
                      { label: "Vehicle registration matches", checked: true },
                      { label: "Insurance is current", checked: true },
                      { label: "Background check passed", checked: false },
                    ].map((item) => (
                      <div
                        key={item.label}
                        className="flex items-center gap-3 p-2"
                      >
                        <div
                          className={cn(
                            "w-5 h-5 rounded-full flex items-center justify-center",
                            item.checked ? "bg-green-100" : "bg-gray-100"
                          )}
                        >
                          {item.checked ? (
                            <CheckCircle2 className="w-4 h-4 text-green-600" />
                          ) : (
                            <Clock className="w-3 h-3 text-gray-400" />
                          )}
                        </div>
                        <span
                          className={cn(
                            item.checked ? "text-foreground" : "text-muted-foreground"
                          )}
                        >
                          {item.label}
                        </span>
                      </div>
                    ))}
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
