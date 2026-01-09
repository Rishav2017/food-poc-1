import { NextRequest, NextResponse } from "next/server";
import { createServerClient } from "@/lib/supabase/server";

// GET /api/admin/activity - Get recent activity logs
export async function GET(request: NextRequest) {
  try {
    const supabase = await createServerClient();
    const { searchParams } = new URL(request.url);
    const limit = parseInt(searchParams.get("limit") || "10");

    const { data, error } = await supabase
      .from("activity_logs")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(limit);

    // If activity_logs table doesn't exist, return empty array
    if (error) {
      if (error.code === "42P01" || error.message.includes("does not exist")) {
        return NextResponse.json({ activities: [] });
      }
      console.error("Supabase error:", error);
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    // Format activity messages
    const activities = (data || []).map((log) => {
      let message = "";
      const timeAgo = getTimeAgo(new Date(log.created_at));

      switch (log.action) {
        case "restaurant_approved":
          message = `${log.details?.restaurant_name || "Restaurant"} was approved`;
          break;
        case "restaurant_rejected":
          message = `${log.details?.restaurant_name || "Restaurant"} was rejected`;
          break;
        case "driver_verified":
          message = `Driver ${log.details?.driver_name || ""} was verified`;
          break;
        case "dispute_resolved":
          message = `Dispute #${log.target_id?.substring(0, 8) || ""} was resolved`;
          break;
        case "promo_created":
          message = `Promo code ${log.details?.code || ""} was created`;
          break;
        case "user_banned":
          message = `User ${log.details?.user_name || ""} was banned`;
          break;
        default:
          message = log.action || "Activity";
      }

      return {
        id: log.id,
        type: log.action,
        message,
        time: timeAgo,
        createdAt: log.created_at,
      };
    });

    return NextResponse.json({ activities });
  } catch (error: any) {
    console.error("API error:", error);
    return NextResponse.json(
      { error: error.message || "Internal server error" },
      { status: 500 }
    );
  }
}

function getTimeAgo(date: Date): string {
  const seconds = Math.floor((new Date().getTime() - date.getTime()) / 1000);
  const intervals = [
    { label: "year", seconds: 31536000 },
    { label: "month", seconds: 2592000 },
    { label: "week", seconds: 604800 },
    { label: "day", seconds: 86400 },
    { label: "hour", seconds: 3600 },
    { label: "minute", seconds: 60 },
  ];

  for (const interval of intervals) {
    const count = Math.floor(seconds / interval.seconds);
    if (count >= 1) {
      return `${count} ${interval.label}${count > 1 ? "s" : ""} ago`;
    }
  }

  return "just now";
}
