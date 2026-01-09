/**
 * Get current authenticated user
 * Returns user info if authenticated, 401 if not
 */

import { NextResponse } from "next/server";
import { getCurrentUser, getCurrentUserProfile } from "@/lib/actions/auth";

export async function GET() {
  try {
    const user = await getCurrentUser();
    const profile = await getCurrentUserProfile();

    if (!user) {
      return NextResponse.json(
        { error: "Not authenticated" },
        { status: 401 }
      );
    }

    return NextResponse.json({
      user: {
        id: user.id,
        email: user.email,
        phone: user.phone,
        ...profile,
      },
    });
  } catch (error) {
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
