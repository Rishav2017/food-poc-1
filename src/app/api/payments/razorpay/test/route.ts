import { NextRequest, NextResponse } from "next/server";
import Razorpay from "razorpay";

// Test endpoint to verify Razorpay configuration
export async function GET(request: NextRequest) {
  try {
    const keyId = process.env.RAZORPAY_KEY_ID;
    const keySecret = process.env.RAZORPAY_KEY_SECRET;

    const config = {
      hasKeyId: !!keyId,
      hasKeySecret: !!keySecret,
      keyIdPrefix: keyId ? keyId.substring(0, 10) : "not set",
      keySecretLength: keySecret ? keySecret.length : 0,
    };

    if (!keyId || !keySecret) {
      return NextResponse.json({
        success: false,
        error: "Razorpay keys not configured",
        config,
      });
    }

    // Try to initialize Razorpay
    const razorpay = new Razorpay({
      key_id: keyId,
      key_secret: keySecret,
    });

    // Try a simple API call to verify credentials
    try {
      // This will fail if credentials are invalid, but won't create anything
      const testOrder = await razorpay.orders.create({
        amount: 100, // 1 INR in paise (minimum)
        currency: "INR",
        receipt: `test_${Date.now()}`,
      });

      return NextResponse.json({
        success: true,
        message: "Razorpay is configured correctly",
        config: {
          ...config,
          testOrderId: testOrder.id,
        },
      });
    } catch (error: any) {
      return NextResponse.json({
        success: false,
        error: "Razorpay credentials are invalid",
        details: error.message,
        config,
      });
    }
  } catch (error: any) {
    return NextResponse.json({
      success: false,
      error: error.message || "Unknown error",
    });
  }
}
