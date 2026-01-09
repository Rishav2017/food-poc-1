import { NextRequest, NextResponse } from "next/server";
import { createServerClient } from "@/lib/supabase/server";

// GET /api/drivers/[id] - Get driver by ID
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const supabase = createServerClient();
    const { id } = await params;

    const { data, error } = await supabase
      .from("profiles")
      .select("*")
      .eq("id", id)
      .eq("role", "driver")
      .single();

    if (error) {
      if (error.code === "PGRST116") {
        return NextResponse.json({ error: "Driver not found" }, { status: 404 });
      }
      console.error("Supabase error:", error);
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ driver: data });
  } catch (error) {
    console.error("API error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

// PATCH /api/drivers/[id] - Update driver (verify, suspend, etc.)
export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const supabase = createServerClient();
    const { id } = await params;
    const body = await request.json();

    const {
      is_verified,
      is_online,
      is_banned,
      vehicle_info,
      current_location,
    } = body;

    const updateData: Record<string, unknown> = {};

    if (is_verified !== undefined) {
      updateData.is_verified = is_verified;
      if (is_verified) {
        updateData.verified_at = new Date().toISOString();
      }
    }
    if (is_online !== undefined) updateData.is_online = is_online;
    if (is_banned !== undefined) updateData.is_banned = is_banned;
    if (vehicle_info !== undefined) updateData.vehicle_info = vehicle_info;
    if (current_location !== undefined) updateData.current_location = current_location;

    const { data, error } = await supabase
      .from("profiles")
      .update(updateData)
      .eq("id", id)
      .eq("role", "driver")
      .select()
      .single();

    if (error) {
      console.error("Supabase error:", error);
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ driver: data });
  } catch (error) {
    console.error("API error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
