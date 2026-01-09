import { NextRequest, NextResponse } from "next/server";
import { createServerClient } from "@/lib/supabase/server";

// GET /api/reviews - Get reviews with filters
export async function GET(request: NextRequest) {
  try {
    const supabase = createServerClient();
    const { searchParams } = new URL(request.url);

    const restaurantId = searchParams.get("restaurant_id");
    const customerId = searchParams.get("customer_id");
    const limit = searchParams.get("limit");

    let query = supabase.from("reviews").select(`
      *,
      customer:profiles (id, name, avatar_url),
      restaurant:restaurants (id, name)
    `);

    if (restaurantId) {
      query = query.eq("restaurant_id", restaurantId);
    }

    if (customerId) {
      query = query.eq("customer_id", customerId);
    }

    if (limit) {
      query = query.limit(parseInt(limit));
    }

    query = query.order("created_at", { ascending: false });

    const { data, error } = await query;

    if (error) {
      console.error("Supabase error:", error);
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ reviews: data || [] });
  } catch (error) {
    console.error("API error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

// POST /api/reviews - Create a new review
export async function POST(request: NextRequest) {
  try {
    const supabase = createServerClient();
    const body = await request.json();

    const { customer_id, restaurant_id, order_id, rating, comment } = body;

    if (!customer_id || !restaurant_id || !rating) {
      return NextResponse.json(
        { error: "customer_id, restaurant_id, and rating are required" },
        { status: 400 }
      );
    }

    if (rating < 1 || rating > 5) {
      return NextResponse.json(
        { error: "Rating must be between 1 and 5" },
        { status: 400 }
      );
    }

    const { data, error } = await supabase
      .from("reviews")
      .insert({
        customer_id,
        restaurant_id,
        order_id,
        rating,
        comment,
      })
      .select()
      .single();

    if (error) {
      console.error("Supabase error:", error);
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    // Update restaurant average rating
    const { data: avgData } = await supabase
      .from("reviews")
      .select("rating")
      .eq("restaurant_id", restaurant_id);

    if (avgData && avgData.length > 0) {
      const avgRating =
        avgData.reduce((sum, r) => sum + r.rating, 0) / avgData.length;

      await supabase
        .from("restaurants")
        .update({
          rating: Math.round(avgRating * 10) / 10,
          review_count: avgData.length,
        })
        .eq("id", restaurant_id);
    }

    return NextResponse.json({ review: data }, { status: 201 });
  } catch (error) {
    console.error("API error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
