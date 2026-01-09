import { NextRequest, NextResponse } from "next/server";
import Razorpay from "razorpay";
import { createServerClient } from "@/lib/supabase/server";

// Initialize Razorpay instance (lazy initialization to catch errors early)
function getRazorpayInstance() {
  const keyId = process.env.RAZORPAY_KEY_ID;
  const keySecret = process.env.RAZORPAY_KEY_SECRET;

  if (!keyId || !keySecret) {
    throw new Error("Razorpay keys not configured. Please set RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET in your .env file.");
  }

  if (!keyId.startsWith("rzp_test_") && !keyId.startsWith("rzp_live_")) {
    throw new Error(`Invalid Razorpay Key ID format. Expected format: rzp_test_xxxxx or rzp_live_xxxxx. Got: ${keyId.substring(0, 10)}...`);
  }

  try {
    return new Razorpay({
      key_id: keyId,
      key_secret: keySecret,
    });
  } catch (error: any) {
    throw new Error(`Failed to initialize Razorpay: ${error.message}`);
  }
}

export async function POST(request: NextRequest) {
  try {
    // Initialize Razorpay instance (will throw if keys are invalid)
    let razorpay;
    try {
      razorpay = getRazorpayInstance();
    } catch (initError: any) {
      console.error("❌ Razorpay initialization failed:", initError.message);
      return NextResponse.json(
        { error: initError.message },
        { status: 500 }
      );
    }

    const supabase = await createServerClient();
    
    // Get authenticated user
    const { data: { user }, error: authError } = await supabase.auth.getUser();

    if (authError) {
      console.error("❌ Auth error:", authError);
      return NextResponse.json(
        { error: `Authentication error: ${authError.message}` },
        { status: 401 }
      );
    }

    if (!user) {
      console.error("❌ No user found");
      return NextResponse.json(
        { error: "Authentication required. Please log in to continue." },
        { status: 401 }
      );
    }

    console.log("✅ User authenticated:", { userId: user.id, email: user.email });

    const body = await request.json();
    const { amount, currency = "INR", orderId } = body;

    console.log("📦 Creating Razorpay order:", {
      amount,
      currency,
      orderId,
      userId: user.id,
    });

    if (!amount || amount <= 0) {
      return NextResponse.json(
        { error: `Invalid amount: ${amount}. Amount must be greater than 0.` },
        { status: 400 }
      );
    }

    if (!orderId) {
      return NextResponse.json(
        { error: "Order ID is required" },
        { status: 400 }
      );
    }

    // Convert amount to paise (Razorpay expects amount in smallest currency unit)
    // If amount is in dollars (e.g., 10.50), convert to INR first, then to paise
    // For now, assuming amount is already in INR
    const amountInPaise = Math.round(amount * 100);

    if (amountInPaise < 100) {
      return NextResponse.json(
        { error: `Amount too small. Minimum amount is ₹1.00 (100 paise). Received: ${amountInPaise} paise.` },
        { status: 400 }
      );
    }

    console.log("💰 Amount conversion:", {
      originalAmount: amount,
      amountInPaise,
      currency,
    });

    // Create Razorpay order
    // Receipt must be max 40 characters, so use shortened format
    // Format: ord_<first8chars_of_orderId>_<timestamp_last6digits>
    // Example: ord_12345678_456789 (total: 21 chars, well under 40)
    const receiptId = `ord_${orderId.substring(0, 8)}_${Date.now().toString().slice(-6)}`;
    
    console.log("📝 Receipt ID:", { receiptId, length: receiptId.length, maxLength: 40 });
    
    let razorpayOrder;
    try {
      razorpayOrder = await razorpay.orders.create({
        amount: amountInPaise,
        currency: currency,
        receipt: receiptId, // Max 40 characters
        notes: {
          order_id: orderId,
          user_id: user.id,
        },
      });
    } catch (razorpayError: any) {
      console.error("❌ Razorpay API error:", {
        error: razorpayError,
        errorType: typeof razorpayError,
        errorKeys: razorpayError ? Object.keys(razorpayError) : [],
        errorString: JSON.stringify(razorpayError, null, 2),
        errorMessage: razorpayError?.message,
        errorDescription: razorpayError?.description,
        errorError: razorpayError?.error,
      });
      
      // Razorpay errors are usually in error.error or error.description
      const errorMsg = razorpayError?.error?.description 
        || razorpayError?.description 
        || razorpayError?.error?.reason
        || razorpayError?.message
        || "Failed to create Razorpay order";
      
      throw new Error(errorMsg);
    }

    console.log("✅ Razorpay order created:", {
      razorpayOrderId: razorpayOrder.id,
      amount: amountInPaise,
      orderId: orderId,
    });

    return NextResponse.json({
      id: razorpayOrder.id,
      amount: razorpayOrder.amount,
      currency: razorpayOrder.currency,
      key: process.env.RAZORPAY_KEY_ID, // Key ID is public-safe, returned to client for checkout
    });
  } catch (error: any) {
    // Log the full error for debugging
    console.error("❌ Razorpay order creation error (catch block):", {
      name: error?.name,
      message: error?.message,
      stack: error?.stack,
      errorType: typeof error,
      errorKeys: error ? Object.keys(error) : [],
      errorString: JSON.stringify(error, Object.getOwnPropertyNames(error), 2),
    });

    // Extract error message - Razorpay errors can be nested
    let errorMessage = "Failed to create payment order";
    let errorDetails: any = {};

    // Try multiple ways to extract the error message
    if (error?.message) {
      errorMessage = error.message;
      errorDetails.message = error.message;
    } else if (error?.error?.description) {
      errorMessage = error.error.description;
      errorDetails.description = error.error.description;
    } else if (error?.error?.reason) {
      errorMessage = error.error.reason;
      errorDetails.reason = error.error.reason;
    } else if (error?.description) {
      errorMessage = error.description;
      errorDetails.description = error.description;
    } else if (typeof error === "string") {
      errorMessage = error;
    } else {
      // Last resort - stringify the error
      errorMessage = JSON.stringify(error);
    }

    // Check for common Razorpay API errors
    if (error?.error?.field) {
      errorDetails.field = error.error.field;
      errorMessage = `${errorMessage} (Field: ${error.error.field})`;
    }

    // Check for authentication errors
    if (errorMessage?.toLowerCase().includes("key") || errorMessage?.toLowerCase().includes("auth") || errorMessage?.toLowerCase().includes("unauthorized")) {
      errorMessage = "Invalid Razorpay credentials. Please verify your API keys in the .env file.";
    }

    // Check for amount errors
    if (errorMessage?.toLowerCase().includes("amount") || errorMessage?.toLowerCase().includes("minimum")) {
      errorMessage = `Invalid payment amount: ${errorMessage}`;
    }

    return NextResponse.json(
      { 
        error: errorMessage,
        details: process.env.NODE_ENV === "development" ? {
          ...errorDetails,
          errorType: typeof error,
          errorKeys: error ? Object.keys(error) : [],
          rawError: error?.error || error,
        } : undefined,
      },
      { status: 500 }
    );
  }
}
