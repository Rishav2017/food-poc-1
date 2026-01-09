import { NextRequest, NextResponse } from "next/server";
import { createServerClient } from "@/lib/supabase/server";

// GET /api/restaurants/[slug] - Get restaurant by slug with menu
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const supabase = await createServerClient();
    const { slug } = await params;

    // Get restaurant
    const { data: restaurant, error: restaurantError } = await supabase
      .from("restaurants")
      .select("*")
      .eq("slug", slug)
      .single();

    if (restaurantError) {
      if (restaurantError.code === "PGRST116") {
        return NextResponse.json(
          { error: "Restaurant not found" },
          { status: 404 }
        );
      }
      console.error("Supabase error:", restaurantError);
      return NextResponse.json(
        { error: restaurantError.message },
        { status: 500 }
      );
    }

    // Get menu categories with items
    const { data: categories, error: menuError } = await supabase
      .from("menu_categories")
      .select(`
        *,
        menu_items (*)
      `)
      .eq("restaurant_id", restaurant.id)
      .order("sort_order", { ascending: true });

    if (menuError) {
      console.error("Menu error:", menuError);
    }

    // Get reviews
    const { data: reviews, error: reviewsError } = await supabase
      .from("reviews")
      .select(`
        *,
        customer:profiles (name)
      `)
      .eq("restaurant_id", restaurant.id)
      .order("created_at", { ascending: false })
      .limit(10);

    if (reviewsError) {
      console.error("Reviews error:", reviewsError);
    }

    return NextResponse.json({
      restaurant: {
        ...restaurant,
        menu_categories: categories || [],
        reviews: reviews || [],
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
