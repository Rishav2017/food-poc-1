import { NextRequest, NextResponse } from "next/server";
import { createServerClient } from "@/lib/supabase/server";

// GET /api/orders - Get orders for a user
export async function GET(request: NextRequest) {
  try {
    const supabase = createServerClient();
    const { searchParams } = new URL(request.url);

    const customerId = searchParams.get("customer_id");
    const restaurantId = searchParams.get("restaurant_id");
    const driverId = searchParams.get("driver_id");
    const status = searchParams.get("status");
    const limit = searchParams.get("limit");

    let query = supabase
      .from("orders")
      .select(`
        *,
        restaurant:restaurants (id, name, logo_url, address),
        customer:profiles!orders_customer_id_fkey (id, name, phone),
        driver:profiles!orders_driver_id_fkey (id, name, phone)
      `);

    if (customerId) {
      query = query.eq("customer_id", customerId);
    }

    if (restaurantId) {
      query = query.eq("restaurant_id", restaurantId);
    }

    if (driverId) {
      query = query.eq("driver_id", driverId);
    }

    if (status) {
      query = query.eq("status", status);
    }

    if (limit) {
      query = query.limit(parseInt(limit));
    }

    query = query.order("placed_at", { ascending: false });

    const { data, error } = await query;

    if (error) {
      console.error("Supabase error:", error);
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ orders: data || [] });
  } catch (error) {
    console.error("API error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

// POST /api/orders - Create a new order
export async function POST(request: NextRequest) {
  try {
    const supabase = createServerClient();
    const body = await request.json();

    const {
      customer_id,
      restaurant_id,
      items,
      subtotal,
      delivery_fee,
      service_fee,
      tax,
      tip,
      total,
      delivery_address,
      special_instructions,
    } = body;

    // Validate required fields
    if (!customer_id || !restaurant_id || !items || !delivery_address) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    const { data, error } = await supabase
      .from("orders")
      .insert({
        customer_id,
        restaurant_id,
        items,
        subtotal,
        delivery_fee: delivery_fee || 0,
        service_fee: service_fee || 0,
        tax: tax || 0,
        tip: tip || 0,
        total,
        delivery_address,
        special_instructions,
        status: "pending",
        placed_at: new Date().toISOString(),
      })
      .select()
      .single();

    if (error) {
      console.error("Supabase error:", error);
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ order: data }, { status: 201 });
  } catch (error) {
    console.error("API error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
