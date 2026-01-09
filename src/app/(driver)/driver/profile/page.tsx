"use client";

import { useState } from "react";
import Image from "next/image";
import {
  User,
  Star,
  Package,
  Clock,
  ChevronRight,
  Car,
  FileText,
  Shield,
  HelpCircle,
  LogOut,
  Bell,
  Phone,
  Mail,
  MapPin,
  Camera,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

// Mock driver data
const MOCK_DRIVER = {
  id: "drv-1",
  name: "Michael Davidson",
  email: "michael.d@email.com",
  phone: "+1 (555) 123-4567",
  avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop",
  rating: 4.92,
  totalDeliveries: 1847,
  memberSince: "March 2023",
  completionRate: 98,
  onTimeRate: 96,
  vehicle: {
    make: "Honda",
    model: "Civic",
    year: 2021,
    color: "Silver",
    licensePlate: "ABC 1234",
  },
  documents: [
    { id: "1", name: "Driver's License", status: "verified", expiry: "Dec 2026" },
    { id: "2", name: "Vehicle Registration", status: "verified", expiry: "Jan 2026" },
    { id: "3", name: "Insurance", status: "expiring", expiry: "Feb 2025" },
    { id: "4", name: "Background Check", status: "verified", expiry: null },
  ],
  zone: "San Francisco Bay Area",
};

const MENU_ITEMS = [
  { icon: Car, label: "Vehicle Information", href: "#vehicle" },
  { icon: FileText, label: "Documents", href: "#documents", badge: 1 },
  { icon: Bell, label: "Notification Settings", href: "#notifications" },
  { icon: Shield, label: "Privacy & Security", href: "#privacy" },
  { icon: HelpCircle, label: "Help & Support", href: "#help" },
];

export default function DriverProfilePage() {
  return (
    <div className="space-y-6 pb-8">
      {/* Profile Header */}
      <div className="bg-card rounded-2xl border border-border p-6">
        <div className="flex items-start gap-4">
          <div className="relative">
            <div className="w-20 h-20 rounded-full overflow-hidden bg-secondary">
              <Image
                src={MOCK_DRIVER.avatar}
                alt={MOCK_DRIVER.name}
                width={80}
                height={80}
                className="object-cover w-full h-full"
              />
            </div>
            <button className="absolute -bottom-1 -right-1 w-8 h-8 bg-primary rounded-full flex items-center justify-center shadow-lg">
              <Camera className="w-4 h-4 text-primary-foreground" />
            </button>
          </div>
          <div className="flex-1">
            <h1 className="text-xl font-bold">{MOCK_DRIVER.name}</h1>
            <div className="flex items-center gap-2 mt-1">
              <div className="flex items-center gap-1 text-yellow-500">
                <Star className="w-4 h-4 fill-current" />
                <span className="font-medium text-foreground">{MOCK_DRIVER.rating}</span>
              </div>
              <span className="text-muted-foreground">•</span>
              <span className="text-sm text-muted-foreground">
                {MOCK_DRIVER.totalDeliveries} deliveries
              </span>
            </div>
            <p className="text-sm text-muted-foreground mt-1">
              Driver since {MOCK_DRIVER.memberSince}
            </p>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 gap-4 mt-6 pt-6 border-t border-border">
          <div className="text-center">
            <div className="text-2xl font-bold text-green-600">
              {MOCK_DRIVER.completionRate}%
            </div>
            <p className="text-sm text-muted-foreground">Completion Rate</p>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-600">
              {MOCK_DRIVER.onTimeRate}%
            </div>
            <p className="text-sm text-muted-foreground">On-Time Rate</p>
          </div>
        </div>
      </div>

      {/* Contact Info */}
      <div className="bg-card rounded-2xl border border-border overflow-hidden">
        <div className="p-4 border-b border-border">
          <h2 className="font-semibold">Contact Information</h2>
        </div>
        <div className="divide-y divide-border">
          <div className="p-4 flex items-center gap-3">
            <Mail className="w-5 h-5 text-muted-foreground" />
            <div className="flex-1">
              <p className="text-sm text-muted-foreground">Email</p>
              <p className="font-medium">{MOCK_DRIVER.email}</p>
            </div>
            <button className="text-sm text-primary font-medium">Edit</button>
          </div>
          <div className="p-4 flex items-center gap-3">
            <Phone className="w-5 h-5 text-muted-foreground" />
            <div className="flex-1">
              <p className="text-sm text-muted-foreground">Phone</p>
              <p className="font-medium">{MOCK_DRIVER.phone}</p>
            </div>
            <button className="text-sm text-primary font-medium">Edit</button>
          </div>
          <div className="p-4 flex items-center gap-3">
            <MapPin className="w-5 h-5 text-muted-foreground" />
            <div className="flex-1">
              <p className="text-sm text-muted-foreground">Delivery Zone</p>
              <p className="font-medium">{MOCK_DRIVER.zone}</p>
            </div>
            <button className="text-sm text-primary font-medium">Change</button>
          </div>
        </div>
      </div>

      {/* Vehicle Info */}
      <div className="bg-card rounded-2xl border border-border overflow-hidden">
        <div className="p-4 border-b border-border flex items-center justify-between">
          <h2 className="font-semibold">Vehicle</h2>
          <button className="text-sm text-primary font-medium">Edit</button>
        </div>
        <div className="p-4">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center">
              <Car className="w-6 h-6 text-muted-foreground" />
            </div>
            <div>
              <p className="font-medium">
                {MOCK_DRIVER.vehicle.year} {MOCK_DRIVER.vehicle.make} {MOCK_DRIVER.vehicle.model}
              </p>
              <p className="text-sm text-muted-foreground">
                {MOCK_DRIVER.vehicle.color} • {MOCK_DRIVER.vehicle.licensePlate}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Documents */}
      <div className="bg-card rounded-2xl border border-border overflow-hidden">
        <div className="p-4 border-b border-border flex items-center justify-between">
          <h2 className="font-semibold">Documents</h2>
          <button className="text-sm text-primary font-medium">Manage</button>
        </div>
        <div className="divide-y divide-border">
          {MOCK_DRIVER.documents.map((doc) => (
            <div key={doc.id} className="p-4 flex items-center gap-3">
              <FileText className="w-5 h-5 text-muted-foreground" />
              <div className="flex-1">
                <p className="font-medium">{doc.name}</p>
                {doc.expiry && (
                  <p className="text-sm text-muted-foreground">
                    Expires: {doc.expiry}
                  </p>
                )}
              </div>
              {doc.status === "verified" && (
                <div className="flex items-center gap-1 text-green-600">
                  <CheckCircle2 className="w-4 h-4" />
                  <span className="text-sm font-medium">Verified</span>
                </div>
              )}
              {doc.status === "expiring" && (
                <div className="flex items-center gap-1 text-orange-600">
                  <AlertCircle className="w-4 h-4" />
                  <span className="text-sm font-medium">Expiring Soon</span>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Menu Items */}
      <div className="bg-card rounded-2xl border border-border overflow-hidden">
        <div className="divide-y divide-border">
          {MENU_ITEMS.map((item) => (
            <button
              key={item.label}
              className="w-full p-4 flex items-center gap-3 hover:bg-secondary transition-colors"
            >
              <item.icon className="w-5 h-5 text-muted-foreground" />
              <span className="flex-1 text-left font-medium">{item.label}</span>
              {item.badge && (
                <span className="w-5 h-5 bg-destructive text-destructive-foreground rounded-full text-xs flex items-center justify-center">
                  {item.badge}
                </span>
              )}
              <ChevronRight className="w-5 h-5 text-muted-foreground" />
            </button>
          ))}
        </div>
      </div>

      {/* Sign Out */}
      <Button
        variant="outline"
        size="lg"
        className="w-full h-14 text-destructive hover:text-destructive hover:bg-destructive/10"
      >
        <LogOut className="w-5 h-5 mr-2" />
        Sign Out
      </Button>

      {/* App Version */}
      <p className="text-center text-sm text-muted-foreground">
        SwiftBite Driver v1.0.0
      </p>
    </div>
  );
}
