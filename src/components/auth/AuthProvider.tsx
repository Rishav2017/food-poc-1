/**
 * Server Component wrapper for auth state
 * Provides user and profile to child components
 */

import { getCurrentUser, getCurrentUserProfile } from "@/lib/actions/auth";
import { redirect } from "next/navigation";

interface AuthProviderProps {
  children: React.ReactNode;
  requireAuth?: boolean;
  requireRole?: "customer" | "restaurant_owner" | "driver" | "admin";
}

export async function AuthProvider({
  children,
  requireAuth = false,
  requireRole,
}: AuthProviderProps) {
  const user = await getCurrentUser();
  const profile = await getCurrentUserProfile();

  if (requireAuth && !user) {
    redirect("/login");
  }

  if (requireRole && profile?.role !== requireRole) {
    redirect("/");
  }

  return <>{children}</>;
}
