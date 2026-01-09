/**
 * Server Actions for Authentication
 * All authentication logic runs on the server
 */

"use server";

import { createServerClient, createServiceRoleClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

/**
 * Send OTP to phone number
 */
export async function sendOtpAction(phone: string) {
  const supabase = await createServerClient();
  // Support both +1 (US) and +91 (India) formats
  const formattedPhone = phone.startsWith("+") ? phone : `+91${phone}`;

  const { data, error } = await supabase.auth.signInWithOtp({
    phone: formattedPhone,
  });

  if (error) {
    return {
      success: false,
      error: error.message,
    };
  }

  return {
    success: true,
    message: "OTP sent successfully",
    phone: formattedPhone,
  };
}

/**
 * Verify OTP and sign in
 */
export async function verifyOtpAction(phone: string, token: string) {
  const supabase = await createServerClient();
  const serviceSupabase = createServiceRoleClient();
  // Support both +1 (US) and +91 (India) formats
  const formattedPhone = phone.startsWith("+") ? phone : `+91${phone}`;

  const { data, error } = await supabase.auth.verifyOtp({
    phone: formattedPhone,
    token,
    type: "sms",
  });

  if (error) {
    return {
      success: false,
      error: error.message,
    };
  }

  if (!data.user) {
    return {
      success: false,
      error: "Verification failed",
    };
  }

  // Check if profile exists, create if not
  const { data: existingProfile } = await serviceSupabase
    .from("profiles")
    .select("*")
    .eq("id", data.user.id)
    .single();

  if (!existingProfile) {
    await serviceSupabase.from("profiles").insert({
      id: data.user.id,
      phone: formattedPhone,
      role: "customer",
      is_banned: false,
    });
  }

  revalidatePath("/");
  return {
    success: true,
    message: "Verification successful",
    user: data.user,
    session: data.session,
  };
}

/**
 * Sign in with email (magic link)
 */
export async function signInWithEmailAction(email: string) {
  const supabase = await createServerClient();

  const { data, error } = await supabase.auth.signInWithOtp({
    email,
    options: {
      emailRedirectTo: `${process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"}/auth/callback`,
    },
  });

  if (error) {
    return {
      success: false,
      error: error.message,
    };
  }

  return {
    success: true,
    message: "Check your email for the magic link",
  };
}

/**
 * Sign in with Google OAuth
 */
export async function signInWithGoogleAction() {
  const supabase = await createServerClient();

  const { data, error } = await supabase.auth.signInWithOAuth({
    provider: "google",
    options: {
      redirectTo: `${process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"}/auth/callback`,
    },
  });

  if (error) {
    return {
      success: false,
      error: error.message,
    };
  }

  if (data.url) {
    redirect(data.url);
  }

  return {
    success: false,
    error: "Failed to initiate Google sign-in",
  };
}

/**
 * Sign out
 */
export async function signOutAction() {
  const supabase = await createServerClient();
  const { error } = await supabase.auth.signOut();

  if (error) {
    return {
      success: false,
      error: error.message,
    };
  }

  revalidatePath("/");
  redirect("/login");
}

/**
 * Get current user (server-side)
 */
export async function getCurrentUser() {
  const supabase = await createServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  return user;
}

/**
 * Get current user profile (server-side)
 */
export async function getCurrentUserProfile() {
  const supabase = await createServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return null;
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .single();

  return profile;
}
