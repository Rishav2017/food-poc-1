import { NextRequest, NextResponse } from "next/server";
import { createServerClient } from "@/lib/supabase/server";

// GET /api/restaurants - Get all restaurants or filter by query
export async function GET(request: NextRequest) {
  try {
    let supabase;
    try {
      supabase = createServerClient();
    } catch (error: any) {
      console.error("Failed to create Supabase client:", error.message);
      return NextResponse.json(
        { 
          error: "Server configuration error", 
          details: process.env.NODE_ENV === "development" ? error.message : undefined 
        },
        { status: 500 }
      );
    }
    const { searchParams } = new URL(request.url);

    const featured = searchParams.get("featured");
    const cuisine = searchParams.get("cuisine");
    const search = searchParams.get("search");
    const limit = searchParams.get("limit");

    let query = supabase
      .from("restaurants")
      .select("*")
      .eq("is_active", true)
      .eq("status", "active");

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
