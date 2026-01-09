import { NextResponse } from "next/server";
import { createServerClient } from "@/lib/supabase/server";

// GET /api/admin/stats - Get dashboard statistics
export async function GET() {
  try {
    const supabase = createServerClient();

    // Get counts in parallel
    const [
      ordersResult,
      usersResult,
      restaurantsResult,
      driversResult,
      pendingRestaurantsResult,
      pendingDriversResult,
      revenueResult,
      todayOrdersResult,
    ] = await Promise.all([
      // Total orders
      supabase
        .from("orders")
        .select("*", { count: "exact", head: true }),
      // Total users
      supabase
        .from("profiles")
        .select("*", { count: "exact", head: true })
        .eq("role", "customer"),
      // Total restaurants
      supabase
        .from("restaurants")
        .select("*", { count: "exact", head: true })
        .eq("is_active", true),
      // Total drivers
      supabase
        .from("profiles")
        .select("*", { count: "exact", head: true })
        .eq("role", "driver")
        .eq("is_verified", true),
      // Pending restaurants
      supabase
        .from("restaurants")
        .select("*", { count: "exact", head: true })
        .eq("status", "pending"),
      // Pending drivers
      supabase
        .from("profiles")
        .select("*", { count: "exact", head: true })
        .eq("role", "driver")
        .eq("is_verified", false),
      // Total revenue
      supabase
        .from("orders")
        .select("total")
        .eq("status", "delivered"),
      // Today's orders
      supabase
        .from("orders")
        .select("total")
        .gte("placed_at", new Date().toISOString().split("T")[0]),
    ]);

    const totalRevenue =
      revenueResult.data?.reduce((sum, order) => sum + (order.total || 0), 0) || 0;
    const todayRevenue =
      todayOrdersResult.data?.reduce((sum, order) => sum + (order.total || 0), 0) || 0;

    return NextResponse.json({
      stats: {
        totalOrders: ordersResult.count || 0,
        totalUsers: usersResult.count || 0,
        totalRestaurants: restaurantsResult.count || 0,
        totalDrivers: driversResult.count || 0,
        pendingRestaurants: pendingRestaurantsResult.count || 0,
        pendingDrivers: pendingDriversResult.count || 0,
        totalRevenue,
        todayRevenue,
        todayOrders: todayOrdersResult.data?.length || 0,
      },
    });
  } catch (error) {
    console.error("API error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
