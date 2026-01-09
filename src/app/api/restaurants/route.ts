import { NextRequest, NextResponse } from "next/server";
import { createServerClient } from "@/lib/supabase/server";

// GET /api/restaurants - Get all restaurants or filter by query
export async function GET(request: NextRequest) {
  try {
    const supabase = await createServerClient();
    const { searchParams } = new URL(request.url);

    const featured = searchParams.get("featured");
    const cuisine = searchParams.get("cuisine");
    const search = searchParams.get("search");
    const status = searchParams.get("status");
    const limit = searchParams.get("limit");

    let query = supabase.from("restaurants").select("*");

    // Only filter by is_active if status is not specified
    if (!status) {
      query = query.eq("is_active", true);
    }

    // Filter by status if provided
    if (status && status !== "all") {
      query = query.eq("status", status);
    }

    if (featured === "true") {
      query = query.eq("is_featured", true);
    }

    if (cuisine) {
      query = query.eq("cuisine_type", cuisine);
    }

    if (search) {
      query = query.or(`name.ilike.%${search}%,description.ilike.%${search}%`);
    }

    if (limit) {
      query = query.limit(parseInt(limit));
    }

    query = query.order("rating", { ascending: false });

    const { data, error } = await query;

    if (error) {
      console.error("Supabase error:", error);
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ restaurants: data || [] });
  } catch (error) {
    console.error("API error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
