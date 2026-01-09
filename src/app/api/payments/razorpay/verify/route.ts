import { NextRequest, NextResponse } from "next/server";
import Razorpay from "razorpay";
import crypto from "crypto";
import { createServerClient, createServiceRoleClient } from "@/lib/supabase/server";

// Initialize Razorpay instance
const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID || "",
  key_secret: process.env.RAZORPAY_KEY_SECRET || "",
});

export async function POST(request: NextRequest) {
  try {
    const supabase = await createServerClient();
    
    // Get authenticated user
    const { data: { user }, error: authError } = await supabase.auth.getUser();

    if (authError || !user) {
      return NextResponse.json(
        { error: "Authentication required" },
        { status: 401 }
      );
    }

    const body = await request.json();
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature, order_id } = body;

    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature || !order_id) {
      return NextResponse.json(
        { error: "Missing required payment parameters" },
        { status: 400 }
      );
    }

    // Verify the payment signature
    const text = `${razorpay_order_id}|${razorpay_payment_id}`;
    const generatedSignature = crypto
      .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET || "")
      .update(text)
      .digest("hex");

    if (generatedSignature !== razorpay_signature) {
      return NextResponse.json(
        { error: "Invalid payment signature" },
        { status: 400 }
      );
    }

    // Verify payment with Razorpay
    const payment = await razorpay.payments.fetch(razorpay_payment_id);

    console.log("🔍 Payment verification:", {
      paymentId: razorpay_payment_id,
      status: payment.status,
      orderId: order_id,
    });

    if (payment.status !== "captured" && payment.status !== "authorized") {
      console.error("❌ Payment not successful:", payment.status);
      return NextResponse.json(
        { error: "Payment not successful" },
        { status: 400 }
      );
    }

    // Update order in database with payment details
    const serviceClient = createServiceRoleClient();
    const { error: updateError } = await serviceClient
      .from("orders")
      .update({
        payment_intent_id: razorpay_payment_id,
        payment_status: "paid",
        status: "pending", // Order is now confirmed and sent to restaurant
      })
      .eq("id", order_id)
      .eq("customer_id", user.id); // Ensure user owns this order

    if (updateError) {
      console.error("❌ Error updating order:", updateError);
      return NextResponse.json(
        { error: "Failed to update order" },
        { status: 500 }
      );
    }

    console.log("✅ Payment verified and order updated:", {
      paymentId: razorpay_payment_id,
      orderId: order_id,
    });

    return NextResponse.json({
      success: true,
      payment_id: razorpay_payment_id,
      order_id: order_id,
    });
  } catch (error: any) {
    console.error("Payment verification error:", error);
    return NextResponse.json(
      { error: error.message || "Payment verification failed" },
      { status: 500 }
    );
  }
}
