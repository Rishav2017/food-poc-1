"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  MapPin,
  Clock,
  CreditCard,
  Check,
  ChevronRight,
  Plus,
  Smartphone,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn, formatPrice } from "@/lib/utils";
import { useAppDispatch, useAppSelector } from "@/lib/store/hooks";
import {
  selectCartItems,
  selectCartRestaurant,
  selectCartSubtotal,
  selectCartItemCount,
  clearCart,
} from "@/lib/store/cartSlice";
import {
  selectCurrentAddress,
  selectUserAddresses,
  setCurrentAddress,
  addAddress,
  Address,
} from "@/lib/store/userSlice";
import { DELIVERY_FEE_CONFIG } from "@/lib/constants";
import { AddressModal } from "@/components/shared/AddressModal";

// Declare Razorpay types
declare global {
  interface Window {
    Razorpay: any;
  }
}

const TIP_OPTIONS = [
  { label: "No tip", value: 0 },
  { label: "$2", value: 2 },
  { label: "$4", value: 4 },
  { label: "$6", value: 6 },
  { label: "Custom", value: -1 },
];

// Helper to validate UUID format
function isValidUUID(id: string | null): boolean {
  if (!id) return false;
  const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
  return uuidRegex.test(id);
}

export default function CheckoutPage() {
  const router = useRouter();
  const dispatch = useAppDispatch();

  const cartItems = useAppSelector(selectCartItems);
  const cartRestaurant = useAppSelector(selectCartRestaurant);
  const subtotal = useAppSelector(selectCartSubtotal);
  const itemCount = useAppSelector(selectCartItemCount);
  const currentAddress = useAppSelector(selectCurrentAddress);
  const addresses = useAppSelector(selectUserAddresses);

  // Redirect to cart if restaurant ID is invalid (non-UUID)
  useEffect(() => {
    if (cartRestaurant.id && !isValidUUID(cartRestaurant.id)) {
      console.warn("Invalid restaurant ID in cart, redirecting...");
      dispatch(clearCart());
      router.push("/cart");
    }
  }, [cartRestaurant.id, dispatch, router]);

  // Load Razorpay script
  useEffect(() => {
    if (razorpayLoaded.current) return;

    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;
    script.onload = () => {
      razorpayLoaded.current = true;
    };
    script.onerror = () => {
      console.error("Failed to load Razorpay script");
    };
    document.body.appendChild(script);

    return () => {
      // Cleanup if component unmounts
      if (document.body.contains(script)) {
        document.body.removeChild(script);
      }
    };
  }, []);

  const [selectedTip, setSelectedTip] = useState(2);
  const [customTip, setCustomTip] = useState("");
  const [isCustomTip, setIsCustomTip] = useState(false);
  const [promoCode, setPromoCode] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [showAddressModal, setShowAddressModal] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<"upi" | null>(null);
  const [paymentSuccess, setPaymentSuccess] = useState(false);
  const razorpayLoaded = useRef(false);

  // Delivery address (from store or default)
  const deliveryAddress = currentAddress || {
    id: "default",
    label: "other" as const,
    street: "123 Main Street, Apt 4B",
    city: "New York",
    state: "NY",
    zipCode: "10001",
    coordinates: { lat: 40.7128, lng: -74.006 },
    isDefault: false,
  };

  // Handle address selection
  const handleSelectAddress = (address: Address) => {
    dispatch(setCurrentAddress(address));
    setShowAddressModal(false);
  };

  // Handle adding new address
  const handleAddAddress = async (newAddress: Omit<Address, "id">) => {
    const addressWithId: Address = {
      ...newAddress,
      id: "addr-" + Date.now(),
    };
    dispatch(addAddress(addressWithId));
    dispatch(setCurrentAddress(addressWithId));
  };

  // Calculate fees
  const deliveryFee = DELIVERY_FEE_CONFIG.BASE_FEE + (3 * DELIVERY_FEE_CONFIG.PER_KM_RATE);
  const tip = isCustomTip ? parseFloat(customTip) || 0 : selectedTip;
  const taxRate = 0.08;
  const tax = subtotal * taxRate;
  const total = subtotal + deliveryFee + tip + tax;

  const handlePlaceOrder = async () => {
    if (!cartRestaurant.id) {
      alert("Please select a restaurant");
      return;
    }

    if (!paymentMethod) {
      alert("Please select a payment method");
      return;
    }

    setIsProcessing(true);

    try {
      // Get current user
      const userResponse = await fetch("/api/auth/user");
      const userData = await userResponse.json();
      
      if (!userData.user?.id) {
        router.push("/login");
        return;
      }

      // Prepare order items
      const orderItems = cartItems.map((item) => ({
        menu_item_id: item.menuItemId,
        name: item.name,
        quantity: item.quantity,
        price: item.price,
        options: item.modifiers || {},
      }));

      // Calculate fees
      const deliveryFee = DELIVERY_FEE_CONFIG.BASE_FEE + (3 * DELIVERY_FEE_CONFIG.PER_KM_RATE);
      const tip = isCustomTip ? parseFloat(customTip) || 0 : selectedTip;
      const taxRate = 0.08;
      const tax = subtotal * taxRate;
      const total = subtotal + deliveryFee + tip + tax;

      // Create order first (with pending payment status)
      const orderResponse = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customer_id: userData.user.id,
          restaurant_id: cartRestaurant.id,
          items: orderItems,
          subtotal,
          delivery_fee: deliveryFee,
          service_fee: 0,
          tax,
          tip,
          total,
          delivery_address: {
            street: currentAddress?.street || deliveryAddress.street,
            city: currentAddress?.city || deliveryAddress.city,
            state: currentAddress?.state || deliveryAddress.state,
            zipCode: currentAddress?.zipCode || deliveryAddress.zipCode,
            coordinates: currentAddress?.coordinates || deliveryAddress.coordinates,
          },
          special_instructions: "",
        }),
      });

      const orderData = await orderResponse.json();

      if (!orderResponse.ok) {
        throw new Error(orderData.error || "Failed to create order");
      }

      const orderId = orderData.order.id;

      // Create Razorpay order
      // Note: Razorpay expects amounts in INR
      // If your cart uses USD, convert: 1 USD ≈ 83 INR (adjust as needed)
      // For now, assuming amounts are already in INR or need conversion
      
      // If amounts are in USD, convert to INR (1 USD = 83 INR approximately)
      // Uncomment and adjust the conversion rate if needed:
      // const USD_TO_INR_RATE = 83;
      // const totalInINR = total * USD_TO_INR_RATE;
      
      // For now, use total as-is (assuming it's already in INR)
      const totalInINR = total;
      
      console.log("💳 Initiating Razorpay payment:", {
        originalTotal: total,
        totalInINR,
        orderId,
        currency: "INR",
        amountInPaise: totalInINR * 100,
      });

      const razorpayOrderResponse = await fetch("/api/payments/razorpay/create-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          amount: totalInINR, // Amount in INR (will be converted to paise in API)
          currency: "INR",
          orderId: orderId,
        }),
      });

      const razorpayOrderData = await razorpayOrderResponse.json();

      if (!razorpayOrderResponse.ok) {
        console.error("❌ Razorpay order creation failed:", razorpayOrderData);
        const errorMsg = razorpayOrderData.error || "Failed to initialize payment";
        const details = razorpayOrderData.details ? `\n\nDetails: ${JSON.stringify(razorpayOrderData.details, null, 2)}` : "";
        throw new Error(`${errorMsg}${details}`);
      }

      // Wait for Razorpay script to load
      if (!razorpayLoaded.current) {
        await new Promise((resolve) => {
          const checkRazorpay = setInterval(() => {
            if (window.Razorpay) {
              clearInterval(checkRazorpay);
              resolve(true);
            }
          }, 100);
        });
      }

      // Open Razorpay checkout
      const options = {
        key: razorpayOrderData.key,
        amount: razorpayOrderData.amount,
        currency: razorpayOrderData.currency,
        name: "FoodDash",
        description: `Order #${orderId}`,
        order_id: razorpayOrderData.id,
        handler: async function (response: any) {
          try {
            // Verify payment
            const verifyResponse = await fetch("/api/payments/razorpay/verify", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature,
                order_id: orderId,
              }),
            });

            const verifyData = await verifyResponse.json();

            if (!verifyResponse.ok) {
              throw new Error(verifyData.error || "Payment verification failed");
            }

            // Payment successful - redirect immediately with hard redirect
            // This ensures redirect happens before any state updates trigger cart redirect
            dispatch(clearCart());
            window.location.href = `/order-successful?orderId=${orderId}`;
          } catch (error: any) {
            console.error("Payment verification error:", error);
            alert(error.message || "Payment verification failed. Please contact support.");
            setIsProcessing(false);
          }
        },
        prefill: {
          name: userData.user.name || userData.user.email || "",
          email: userData.user.email || "",
          contact: userData.user.phone || "",
        },
        theme: {
          color: "#000000",
        },
        method: {
          upi: true,
        },
        modal: {
          ondismiss: function() {
            setIsProcessing(false);
          },
        },
      };

      const razorpay = new window.Razorpay(options);
      razorpay.on("payment.failed", function (response: any) {
        console.error("Payment failed:", response);
        alert(`Payment failed: ${response.error.description || "Unknown error"}`);
        setIsProcessing(false);
      });
      
      razorpay.open();
    } catch (error: any) {
      console.error("Order creation error:", error);
      alert(error.message || "Failed to place order. Please try again.");
      setIsProcessing(false);
    }
  };

  // Don't redirect to cart if payment was successful (we're about to redirect to success page)
  if (itemCount === 0 && !paymentSuccess && !isProcessing) {
    router.push("/cart");
    return null;
  }
  
  // If payment was successful, show loading state until redirect happens
  if (paymentSuccess) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-lg font-medium">Payment successful! Redirecting...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pb-48">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-background/95 backdrop-blur-md border-b border-border">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-14">
            <Link
              href="/cart"
              className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              <span className="text-sm font-medium">Back</span>
            </Link>
            <h1 className="font-semibold">Checkout</h1>
            <div className="w-16" />
          </div>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 sm:px-6 py-6 space-y-6">
        {/* Delivery Address */}
        <section className="space-y-3">
          <h2 className="font-semibold text-lg flex items-center gap-2">
            <MapPin className="w-5 h-5 text-primary" />
            Delivery Address
          </h2>
          <button
            onClick={() => setShowAddressModal(true)}
            className="w-full p-4 rounded-xl border border-border bg-card hover:border-primary transition-colors text-left"
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="font-medium">{deliveryAddress.street}</p>
                <p className="text-sm text-muted-foreground">
                  {deliveryAddress.city}, {deliveryAddress.state} {deliveryAddress.zipCode}
                </p>
              </div>
              <ChevronRight className="w-5 h-5 text-muted-foreground" />
            </div>
          </button>
        </section>

        {/* Delivery Time */}
        <section className="space-y-3">
          <h2 className="font-semibold text-lg flex items-center gap-2">
            <Clock className="w-5 h-5 text-primary" />
            Delivery Time
          </h2>
          <div className="p-4 rounded-xl border border-primary bg-primary/5">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Standard Delivery</p>
                <p className="text-sm text-muted-foreground">25-40 min</p>
              </div>
              <Check className="w-5 h-5 text-primary" />
            </div>
          </div>
        </section>

        {/* Order Items Summary */}
        <section className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="font-semibold text-lg">Order Summary</h2>
            <Link
              href="/cart"
              className="text-sm text-primary hover:underline"
            >
              Edit
            </Link>
          </div>
          <div className="p-4 rounded-xl border border-border bg-card">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <span className="text-lg">🍔</span>
              </div>
              <div>
                <p className="font-medium">{cartRestaurant.name}</p>
                <p className="text-sm text-muted-foreground">{itemCount} items</p>
              </div>
            </div>
            <div className="space-y-2 pt-3 border-t border-border">
              {cartItems.map((item) => (
                <div key={item.id} className="flex justify-between text-sm">
                  <span className="text-muted-foreground">
                    {item.quantity}x {item.name}
                  </span>
                  <span>{formatPrice(item.subtotal)}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Tip Section */}
        <section className="space-y-3">
          <h2 className="font-semibold text-lg">Add a tip for your driver</h2>
          <p className="text-sm text-muted-foreground">
            100% of your tip goes to the driver
          </p>
          <div className="flex gap-2 flex-wrap">
            {TIP_OPTIONS.map((option) => (
              <button
                key={option.label}
                onClick={() => {
                  if (option.value === -1) {
                    setIsCustomTip(true);
                    setSelectedTip(0);
                  } else {
                    setIsCustomTip(false);
                    setSelectedTip(option.value);
                  }
                }}
                className={cn(
                  "px-4 py-2 rounded-full text-sm font-medium transition-all",
                  (option.value === -1 && isCustomTip) ||
                    (option.value !== -1 && !isCustomTip && selectedTip === option.value)
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                )}
              >
                {option.label}
              </button>
            ))}
          </div>
          {isCustomTip && (
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                $
              </span>
              <Input
                type="number"
                placeholder="Enter custom amount"
                value={customTip}
                onChange={(e) => setCustomTip(e.target.value)}
                className="pl-7"
                min="0"
                step="0.5"
              />
            </div>
          )}
        </section>

        {/* Promo Code */}
        <section className="space-y-3">
          <h2 className="font-semibold text-lg">Promo Code</h2>
          <div className="flex gap-2">
            <Input
              type="text"
              placeholder="Enter promo code"
              value={promoCode}
              onChange={(e) => setPromoCode(e.target.value.toUpperCase())}
              className="flex-1"
            />
            <Button variant="outline" disabled={!promoCode}>
              Apply
            </Button>
          </div>
        </section>

        {/* Payment Method */}
        <section className="space-y-3">
          <h2 className="font-semibold text-lg flex items-center gap-2">
            <CreditCard className="w-5 h-5 text-primary" />
            Payment Method
          </h2>
          <button
            onClick={() => setPaymentMethod("upi")}
            className={cn(
              "w-full p-4 rounded-xl border transition-colors text-left",
              paymentMethod === "upi"
                ? "border-primary bg-primary/5"
                : "border-border bg-card hover:border-primary"
            )}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center">
                  <Smartphone className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="font-medium">UPI Payment</p>
                  <p className="text-sm text-muted-foreground">
                    Pay via UPI apps (GPay, PhonePe, Paytm, etc.)
                  </p>
                </div>
              </div>
              {paymentMethod === "upi" && (
                <Check className="w-5 h-5 text-primary" />
              )}
            </div>
          </button>
        </section>

        {/* Price Breakdown */}
        <section className="space-y-3">
          <h2 className="font-semibold text-lg">Price Details</h2>
          <div className="p-4 rounded-xl border border-border bg-card space-y-3">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Subtotal</span>
              <span>{formatPrice(subtotal)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Delivery Fee</span>
              <span>{formatPrice(deliveryFee)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Tip</span>
              <span>{formatPrice(tip)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Tax</span>
              <span>{formatPrice(tax)}</span>
            </div>
            <div className="border-t border-border pt-3 flex justify-between font-semibold text-lg">
              <span>Total</span>
              <span>{formatPrice(total)}</span>
            </div>
          </div>
        </section>
      </main>

      {/* Place Order Footer */}
      <div className="fixed bottom-0 left-0 right-0 bg-background border-t border-border p-4 shadow-lg">
        <div className="max-w-3xl mx-auto space-y-3">
          <div className="flex justify-between text-lg font-semibold">
            <span>Total</span>
            <span>{formatPrice(total)}</span>
          </div>
          <Button
            className="w-full h-14 text-base"
            size="lg"
            onClick={handlePlaceOrder}
            disabled={isProcessing || !paymentMethod}
          >
            {isProcessing ? (
              <span className="flex items-center gap-2">
                <span className="w-5 h-5 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                Processing Payment...
              </span>
            ) : !paymentMethod ? (
              "Select Payment Method"
            ) : (
              `Pay with UPI • ${formatPrice(total)}`
            )}
          </Button>
          <p className="text-xs text-center text-muted-foreground">
            By placing this order, you agree to our Terms of Service
          </p>
        </div>
      </div>

      {/* Address Selection Modal */}
      <AddressModal
        isOpen={showAddressModal}
        onClose={() => setShowAddressModal(false)}
        savedAddresses={addresses}
        selectedAddressId={currentAddress?.id}
        onSelectAddress={handleSelectAddress}
        onAddAddress={handleAddAddress}
      />
    </div>
  );
}
