import { NextRequest, NextResponse } from "next/server";
import { createServerClient } from "@/lib/supabase/server";

// GET /api/drivers - Get drivers with filters
export async function GET(request: NextRequest) {
  try {
    const supabase = await createServerClient();
    const { searchParams } = new URL(request.url);

    const status = searchParams.get("status"); // 'verified', 'pending', 'all'
    const isOnline = searchParams.get("is_online");
    const limit = searchParams.get("limit");
    const offset = searchParams.get("offset");

    let query = supabase
      .from("profiles")
      .select("*", { count: "exact" })
      .eq("role", "driver");

    if (status === "verified") {
      query = query.eq("is_verified", true);
    } else if (status === "pending") {
      query = query.eq("is_verified", false);
    }

    if (isOnline !== null) {
      query = query.eq("is_online", isOnline === "true");
    }

    if (limit) {
      query = query.limit(parseInt(limit));
    }

    if (offset) {
      query = query.range(
        parseInt(offset),
        parseInt(offset) + parseInt(limit || "10") - 1
      );
    }

    query = query.order("created_at", { ascending: false });

    const { data, error, count } = await query;

    if (error) {
      console.error("Supabase error:", error);
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ drivers: data || [], total: count });
  } catch (error) {
    console.error("API error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
