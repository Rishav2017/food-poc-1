import { NextRequest, NextResponse } from "next/server";
import { createServerClient } from "@/lib/supabase/server";

// GET /api/orders/[id] - Get order by ID
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const supabase = await createServerClient();
    const { id } = await params;

    const { data, error } = await supabase
      .from("orders")
      .select(`
        *,
        restaurant:restaurants (*),
        customer:profiles!orders_customer_id_fkey (*),
        driver:profiles!orders_driver_id_fkey (*)
      `)
      .eq("id", id)
      .single();

    if (error) {
      if (error.code === "PGRST116") {
        return NextResponse.json({ error: "Order not found" }, { status: 404 });
      }
      console.error("Supabase error:", error);
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ order: data });
  } catch (error) {
    console.error("API error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

// PATCH /api/orders/[id] - Update order status
export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const supabase = await createServerClient();
    const { id } = await params;
    const body = await request.json();

    const { status, driver_id, cancellation_reason } = body;

    const updateData: Record<string, unknown> = {};

    if (status) {
      updateData.status = status;

      // Set timestamp based on status
      const now = new Date().toISOString();
      switch (status) {
        case "accepted":
          updateData.accepted_at = now;
          break;
        case "preparing":
          updateData.preparing_at = now;
          break;
        case "ready":
          updateData.ready_at = now;
          break;
        case "picked_up":
          updateData.picked_up_at = now;
          break;
        case "delivered":
          updateData.delivered_at = now;
          break;
        case "cancelled":
          updateData.cancelled_at = now;
          if (cancellation_reason) {
            updateData.cancellation_reason = cancellation_reason;
          }
          break;
      }
    }

    if (driver_id) {
      updateData.driver_id = driver_id;
    }

    const { data, error } = await supabase
      .from("orders")
      .update(updateData)
      .eq("id", id)
      .select()
      .single();

    if (error) {
      console.error("Supabase error:", error);
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ order: data });
  } catch (error) {
    console.error("API error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
