import { NextRequest, NextResponse } from "next/server";
import { createAnonClient, createServiceRoleClient } from "@/lib/supabase/server";

// POST /api/auth/verify-otp - Verify OTP and sign in
export async function POST(request: NextRequest) {
  try {
    const supabase = createAnonClient();
    const serverSupabase = createServiceRoleClient();
    const body = await request.json();

    const { phone, otp } = body;

    if (!phone || !otp) {
      return NextResponse.json(
        { error: "Phone number and OTP are required" },
        { status: 400 }
      );
    }

    // Format phone number (ensure it has country code)
    // Support both +1 (US) and +91 (India) formats
    const formattedPhone = phone.startsWith("+") ? phone : `+91${phone}`;

    const { data, error } = await supabase.auth.verifyOtp({
      phone: formattedPhone,
      token: otp,
      type: "sms",
    });

    if (error) {
      console.error("Supabase auth error:", error);
      return NextResponse.json({ error: error.message }, { status: 400 });
    }

    if (!data.user) {
      return NextResponse.json(
        { error: "Verification failed" },
        { status: 400 }
      );
    }

    // Check if profile exists, if not create one
    const { data: existingProfile } = await serverSupabase
      .from("profiles")
      .select("*")
      .eq("id", data.user.id)
      .single();

    let profile = existingProfile;

    if (!existingProfile) {
      // Create new profile
      const { data: newProfile, error: profileError } = await serverSupabase
        .from("profiles")
        .insert({
          id: data.user.id,
          phone: formattedPhone,
          role: "customer",
          is_banned: false,
        })
        .select()
        .single();

      if (profileError) {
        console.error("Profile creation error:", profileError);
      } else {
        profile = newProfile;
      }
    }

    return NextResponse.json({
      message: "Verification successful",
      user: data.user,
      profile,
      session: data.session,
    });
  } catch (error) {
    console.error("API error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
