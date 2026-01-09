import { NextRequest, NextResponse } from "next/server";
import { createServerClient } from "@/lib/supabase/server";

// GET /api/admin/stats - Get dashboard statistics
export async function GET(request: NextRequest) {
  try {
    const supabase = await createServerClient();
    const { searchParams } = new URL(request.url);
    const timeRange = searchParams.get("timeRange") || "month";

    // Calculate date range
    const now = new Date();
    let startDate: Date;
    let previousStartDate: Date;

    switch (timeRange) {
      case "today":
        startDate = new Date(now.setHours(0, 0, 0, 0));
        previousStartDate = new Date(startDate);
        previousStartDate.setDate(previousStartDate.getDate() - 1);
        break;
      case "week":
        startDate = new Date(now);
        startDate.setDate(startDate.getDate() - 7);
        previousStartDate = new Date(startDate);
        previousStartDate.setDate(previousStartDate.getDate() - 7);
        break;
      case "month":
        startDate = new Date(now.getFullYear(), now.getMonth(), 1);
        previousStartDate = new Date(startDate);
        previousStartDate.setMonth(previousStartDate.getMonth() - 1);
        break;
      case "year":
        startDate = new Date(now.getFullYear(), 0, 1);
        previousStartDate = new Date(startDate);
        previousStartDate.setFullYear(previousStartDate.getFullYear() - 1);
        break;
      default:
        startDate = new Date(now.getFullYear(), now.getMonth(), 1);
        previousStartDate = new Date(startDate);
        previousStartDate.setMonth(previousStartDate.getMonth() - 1);
    }

    const startDateStr = startDate.toISOString();
    const previousStartDateStr = previousStartDate.toISOString();
    const endDateStr = new Date().toISOString();

    // Get counts in parallel
    const [
      ordersResult,
      previousOrdersResult,
      usersResult,
      restaurantsResult,
      driversResult,
      pendingRestaurantsResult,
      pendingDriversResult,
      revenueResult,
      previousRevenueResult,
      todayOrdersResult,
      todayRevenueResult,
      disputesResult,
    ] = await Promise.all([
      // Total orders (current period)
      supabase
        .from("orders")
        .select("*", { count: "exact", head: true })
        .gte("placed_at", startDateStr),
      // Previous period orders (for comparison)
      supabase
        .from("orders")
        .select("*", { count: "exact", head: true })
        .gte("placed_at", previousStartDateStr)
        .lt("placed_at", startDateStr),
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
      // Total revenue (current period)
      supabase
        .from("orders")
        .select("total")
        .eq("status", "delivered")
        .gte("placed_at", startDateStr),
      // Previous period revenue
      supabase
        .from("orders")
        .select("total")
        .eq("status", "delivered")
        .gte("placed_at", previousStartDateStr)
        .lt("placed_at", startDateStr),
      // Today's orders count
      supabase
        .from("orders")
        .select("*", { count: "exact", head: true })
        .gte("placed_at", new Date().toISOString().split("T")[0]),
      // Today's revenue
      supabase
        .from("orders")
        .select("total")
        .eq("status", "delivered")
        .gte("placed_at", new Date().toISOString().split("T")[0]),
      // Open disputes
      supabase
        .from("disputes")
        .select("*", { count: "exact", head: true })
        .in("status", ["open", "investigating"]),
    ]);

    const totalRevenue =
      revenueResult.data?.reduce((sum, order) => sum + (order.total || 0), 0) || 0;
    const previousRevenue =
      previousRevenueResult.data?.reduce((sum, order) => sum + (order.total || 0), 0) || 0;
    const todayRevenue =
      todayRevenueResult.data?.reduce((sum, order) => sum + (order.total || 0), 0) || 0;

    const ordersCount = ordersResult.count || 0;
    const previousOrdersCount = previousOrdersResult.count || 0;
    const revenueChange =
      previousRevenue > 0 ? ((totalRevenue - previousRevenue) / previousRevenue) * 100 : 0;
    const ordersChange =
      previousOrdersCount > 0
        ? ((ordersCount - previousOrdersCount) / previousOrdersCount) * 100
        : 0;

    return NextResponse.json({
      stats: {
        totalOrders: ordersCount,
        totalUsers: usersResult.count || 0,
        totalRestaurants: restaurantsResult.count || 0,
        totalDrivers: driversResult.count || 0,
        pendingRestaurants: pendingRestaurantsResult.count || 0,
        pendingDrivers: pendingDriversResult.count || 0,
        openDisputes: disputesResult.count || 0,
        totalRevenue,
        todayRevenue,
        todayOrders: todayOrdersResult.count || 0,
        revenueChange: Math.round(revenueChange * 10) / 10,
        ordersChange: Math.round(ordersChange * 10) / 10,
      },
    });
  } catch (error: any) {
    console.error("API error:", error);
    return NextResponse.json(
      { error: error.message || "Internal server error" },
      { status: 500 }
    );
  }
}
