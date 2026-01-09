import { NextRequest, NextResponse } from "next/server";
import { createAnonClient } from "@/lib/supabase/server";

// POST /api/auth/send-otp - Send OTP to phone number
export async function POST(request: NextRequest) {
  try {
    const supabase = createAnonClient();
    const body = await request.json();

    const { phone } = body;

    if (!phone) {
      return NextResponse.json(
        { error: "Phone number is required" },
        { status: 400 }
      );
    }

    // Format phone number (ensure it has country code)
    // Support both +1 (US) and +91 (India) formats
    const formattedPhone = phone.startsWith("+") ? phone : `+91${phone}`;

    const { data, error } = await supabase.auth.signInWithOtp({
      phone: formattedPhone,
    });

    if (error) {
      console.error("Supabase auth error:", error);
      return NextResponse.json({ error: error.message }, { status: 400 });
    }

    return NextResponse.json({
      message: "OTP sent successfully",
      phone: formattedPhone,
    });
  } catch (error) {
    console.error("API error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
