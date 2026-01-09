"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Package,
  Navigation,
  DollarSign,
  User,
  Menu,
  X,
  Bell,
  Power,
} from "lucide-react";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  {
    label: "Available",
    href: "/driver/available",
    icon: Package,
  },
  {
    label: "Active",
    href: "/driver/active",
    icon: Navigation,
  },
  {
    label: "Earnings",
    href: "/driver/earnings",
    icon: DollarSign,
  },
  {
    label: "Profile",
    href: "/driver/profile",
    icon: User,
  },
];

export default function DriverLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [isOnline, setIsOnline] = useState(true);

  // Mock driver data
  const driver = {
    name: "Michael D.",
    rating: 4.9,
    todayEarnings: 142.50,
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Top Header */}
      <header className="sticky top-0 z-40 bg-card border-b border-border">
        <div className="max-w-lg mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link href="/driver/available" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                <Navigation className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="font-bold text-lg">SwiftBite</span>
              <span className="text-xs text-muted-foreground">Driver</span>
            </Link>

            {/* Right Section */}
            <div className="flex items-center gap-3">
              {/* Online Toggle */}
              <button
                onClick={() => setIsOnline(!isOnline)}
                className={cn(
                  "flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-medium transition-colors",
                  isOnline
                    ? "bg-green-100 text-green-700"
                    : "bg-red-100 text-red-700"
                )}
              >
                <Power className="w-4 h-4" />
                {isOnline ? "Online" : "Offline"}
              </button>

              {/* Notifications */}
              <button className="relative p-2 hover:bg-secondary rounded-lg">
                <Bell className="w-5 h-5" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-primary rounded-full" />
              </button>
            </div>
          </div>

          {/* Today's Stats Bar */}
          {isOnline && (
            <div className="flex items-center justify-between mt-3 pt-3 border-t border-border">
              <div className="text-sm">
                <span className="text-muted-foreground">Today's earnings: </span>
                <span className="font-semibold text-green-600">
                  ${driver.todayEarnings.toFixed(2)}
                </span>
              </div>
              <div className="flex items-center gap-1 text-sm">
                <span className="text-yellow-500">★</span>
                <span className="font-medium">{driver.rating}</span>
              </div>
            </div>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-lg mx-auto w-full px-4 py-4">
        {!isOnline ? (
          <div className="flex flex-col items-center justify-center h-[60vh] text-center">
            <div className="w-20 h-20 rounded-full bg-red-100 flex items-center justify-center mb-4">
              <Power className="w-10 h-10 text-red-600" />
            </div>
            <h2 className="text-xl font-bold mb-2">You're Offline</h2>
            <p className="text-muted-foreground mb-6">
              Go online to start receiving delivery requests
            </p>
            <button
              onClick={() => setIsOnline(true)}
              className="px-6 py-3 bg-primary text-primary-foreground rounded-full font-medium"
            >
              Go Online
            </button>
          </div>
        ) : (
          children
        )}
      </main>

      {/* Bottom Navigation */}
      <nav className="sticky bottom-0 bg-card border-t border-border">
        <div className="max-w-lg mx-auto px-4">
          <div className="flex items-center justify-around py-2">
            {NAV_ITEMS.map((item) => {
              const isActive = pathname === item.href || pathname.startsWith(item.href + "/");
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "flex flex-col items-center gap-1 px-4 py-2 rounded-lg transition-colors",
                    isActive
                      ? "text-primary"
                      : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  <item.icon className="w-6 h-6" />
                  <span className="text-xs font-medium">{item.label}</span>
                </Link>
              );
            })}
          </div>
        </div>
      </nav>
    </div>
  );
}
