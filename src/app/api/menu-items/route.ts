import { NextRequest, NextResponse } from "next/server";
import { createServerClient } from "@/lib/supabase/server";

// GET /api/menu-items - Get menu items for a restaurant
export async function GET(request: NextRequest) {
  try {
    const supabase = createServerClient();
    const { searchParams } = new URL(request.url);

    const restaurantId = searchParams.get("restaurant_id");
    const categoryId = searchParams.get("category_id");
    const isAvailable = searchParams.get("is_available");

    let query = supabase.from("menu_items").select(`
      *,
      category:menu_categories (id, name)
    `);

    if (restaurantId) {
      query = query.eq("restaurant_id", restaurantId);
    }

    if (categoryId) {
      query = query.eq("category_id", categoryId);
    }

    if (isAvailable !== null) {
      query = query.eq("is_available", isAvailable === "true");
    }

    query = query.order("sort_order", { ascending: true });

    const { data, error } = await query;

    if (error) {
      console.error("Supabase error:", error);
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ items: data || [] });
  } catch (error) {
    console.error("API error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

// POST /api/menu-items - Create a new menu item
export async function POST(request: NextRequest) {
  try {
    const supabase = createServerClient();
    const body = await request.json();

    const {
      restaurant_id,
      category_id,
      name,
      description,
      price,
      image_url,
      is_available,
      options,
      sort_order,
    } = body;

    if (!restaurant_id || !category_id || !name || !price) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    const { data, error } = await supabase
      .from("menu_items")
      .insert({
        restaurant_id,
        category_id,
        name,
        description,
        price,
        image_url,
        is_available: is_available ?? true,
        options,
        sort_order: sort_order ?? 0,
      })
      .select()
      .single();

    if (error) {
      console.error("Supabase error:", error);
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ item: data }, { status: 201 });
  } catch (error) {
    console.error("API error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
