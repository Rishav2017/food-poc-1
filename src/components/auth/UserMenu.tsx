/**
 * User Menu Component
 * Shows user dropdown with profile options or Sign In button
 */

"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  User,
  Settings,
  MapPin,
  ShoppingBag,
  HelpCircle,
  LogOut,
  ChevronDown,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuLabel,
} from "@/components/ui/dropdown-menu";
import { signOutAction } from "@/lib/actions/auth";

export function UserMenu() {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    async function checkAuth() {
      try {
        const response = await fetch("/api/auth/user");
        if (response.ok) {
          const data = await response.json();
          setUser(data.user);
        }
      } catch (error) {
        // Not authenticated
      } finally {
        setLoading(false);
      }
    }

    checkAuth();
  }, []);

  const handleSignOut = async () => {
    await signOutAction();
    setUser(null);
    router.refresh();
  };

  if (loading) {
    return (
      <Button variant="outline" size="sm" disabled>
        <div className="w-4 h-4 border-2 border-muted-foreground/30 border-t-muted-foreground rounded-full animate-spin" />
      </Button>
    );
  }

  if (user) {
    const displayName = user.name || user.phone || user.email || "User";
    const initials = displayName
      .split(" ")
      .map((n: string) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);

    return (
      <DropdownMenu>
        <DropdownMenuTrigger>
          <div className="flex items-center gap-2 px-3 py-2 rounded-full bg-secondary hover:bg-secondary/80 transition-colors cursor-pointer">
            {/* Avatar */}
            <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-semibold">
              {initials}
            </div>
            {/* Name (hidden on mobile) */}
            <span className="text-sm font-medium hidden sm:inline max-w-[120px] truncate">
              {displayName}
            </span>
            <ChevronDown className="w-4 h-4 text-muted-foreground hidden sm:block" />
          </div>
        </DropdownMenuTrigger>

        <DropdownMenuContent align="end">
          {/* User Info */}
          <DropdownMenuLabel>
            <div className="flex flex-col">
              <span className="font-medium text-foreground">{displayName}</span>
              <span className="text-xs text-muted-foreground font-normal">
                {user.email || user.phone}
              </span>
            </div>
          </DropdownMenuLabel>

          <DropdownMenuSeparator />

          {/* Profile & Settings */}
          <DropdownMenuItem onClick={() => router.push("/profile")}>
            <User className="w-4 h-4" />
            My Profile
          </DropdownMenuItem>

          <DropdownMenuItem onClick={() => router.push("/profile/addresses")}>
            <MapPin className="w-4 h-4" />
            Saved Addresses
          </DropdownMenuItem>

          <DropdownMenuItem onClick={() => router.push("/orders")}>
            <ShoppingBag className="w-4 h-4" />
            Order History
          </DropdownMenuItem>

          <DropdownMenuSeparator />

          <DropdownMenuItem onClick={() => router.push("/profile/settings")}>
            <Settings className="w-4 h-4" />
            Settings
          </DropdownMenuItem>

          <DropdownMenuItem onClick={() => router.push("/help")}>
            <HelpCircle className="w-4 h-4" />
            Help & Support
          </DropdownMenuItem>

          <DropdownMenuSeparator />

          {/* Sign Out */}
          <DropdownMenuItem onClick={handleSignOut} destructive>
            <LogOut className="w-4 h-4" />
            Sign Out
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    );
  }

  return (
    <Link href="/login">
      <Button variant="outline" size="sm">
        Sign In
      </Button>
    </Link>
  );
}
