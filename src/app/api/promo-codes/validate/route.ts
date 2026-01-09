import { NextRequest, NextResponse } from "next/server";
import { createServerClient } from "@/lib/supabase/server";

// POST /api/promo-codes/validate - Validate a promo code
export async function POST(request: NextRequest) {
  try {
    const supabase = createServerClient();
    const body = await request.json();

    const { code, order_total } = body;

    if (!code) {
      return NextResponse.json(
        { error: "Promo code is required" },
        { status: 400 }
      );
    }

    const { data: promoCode, error } = await supabase
      .from("promo_codes")
      .select("*")
      .eq("code", code.toUpperCase())
      .single();

    if (error || !promoCode) {
      return NextResponse.json(
        { error: "Invalid promo code" },
        { status: 400 }
      );
    }

    // Check if active
    if (!promoCode.is_active) {
      return NextResponse.json(
        { error: "This promo code is no longer active" },
        { status: 400 }
      );
    }

    // Check validity dates
    const now = new Date();
    if (promoCode.valid_from && new Date(promoCode.valid_from) > now) {
      return NextResponse.json(
        { error: "This promo code is not yet valid" },
        { status: 400 }
      );
    }
    if (promoCode.valid_until && new Date(promoCode.valid_until) < now) {
      return NextResponse.json(
        { error: "This promo code has expired" },
        { status: 400 }
      );
    }

    // Check max uses
    if (promoCode.max_uses && promoCode.used_count >= promoCode.max_uses) {
      return NextResponse.json(
        { error: "This promo code has reached its usage limit" },
        { status: 400 }
      );
    }

    // Check minimum order amount
    if (promoCode.min_order_amount && order_total < promoCode.min_order_amount) {
      return NextResponse.json(
        {
          error: `Minimum order amount of $${promoCode.min_order_amount} required`,
        },
        { status: 400 }
      );
    }

    // Calculate discount
    let discount = 0;
    if (promoCode.discount_type === "percentage") {
      discount = (order_total * promoCode.discount_value) / 100;
    } else {
      discount = promoCode.discount_value;
    }

    return NextResponse.json({
      valid: true,
      promoCode: {
        id: promoCode.id,
        code: promoCode.code,
        discount_type: promoCode.discount_type,
        discount_value: promoCode.discount_value,
      },
      discount: Math.min(discount, order_total), // Can't exceed order total
    });
  } catch (error) {
    console.error("API error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
