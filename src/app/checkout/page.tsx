"use client";

import { useState } from "react";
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
import { selectCurrentAddress, selectUserAddresses } from "@/lib/store/userSlice";
import { DELIVERY_FEE_CONFIG } from "@/lib/constants";

const TIP_OPTIONS = [
  { label: "No tip", value: 0 },
  { label: "$2", value: 2 },
  { label: "$4", value: 4 },
  { label: "$6", value: 6 },
  { label: "Custom", value: -1 },
];

export default function CheckoutPage() {
  const router = useRouter();
  const dispatch = useAppDispatch();

  const cartItems = useAppSelector(selectCartItems);
  const cartRestaurant = useAppSelector(selectCartRestaurant);
  const subtotal = useAppSelector(selectCartSubtotal);
  const itemCount = useAppSelector(selectCartItemCount);
  const currentAddress = useAppSelector(selectCurrentAddress);
  const addresses = useAppSelector(selectUserAddresses);

  const [selectedTip, setSelectedTip] = useState(2);
  const [customTip, setCustomTip] = useState("");
  const [isCustomTip, setIsCustomTip] = useState(false);
  const [promoCode, setPromoCode] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [showAddressModal, setShowAddressModal] = useState(false);

  // Mock address for demo
  const deliveryAddress = currentAddress || {
    street: "123 Main Street, Apt 4B",
    city: "New York",
    state: "NY",
    zipCode: "10001",
  };

  // Calculate fees
  const deliveryFee = DELIVERY_FEE_CONFIG.BASE_FEE + (3 * DELIVERY_FEE_CONFIG.PER_KM_RATE);
  const tip = isCustomTip ? parseFloat(customTip) || 0 : selectedTip;
  const taxRate = 0.08;
  const tax = subtotal * taxRate;
  const total = subtotal + deliveryFee + tip + tax;

  const handlePlaceOrder = async () => {
    setIsProcessing(true);

    // Simulate payment processing
    await new Promise((resolve) => setTimeout(resolve, 2000));

    // Clear cart and redirect to confirmation
    dispatch(clearCart());
    router.push("/order-confirmation");
  };

  if (itemCount === 0) {
    router.push("/cart");
    return null;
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
          <button className="w-full p-4 rounded-xl border border-border bg-card hover:border-primary transition-colors text-left">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-600 to-blue-800 flex items-center justify-center">
                  <CreditCard className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="font-medium">Add Payment Method</p>
                  <p className="text-sm text-muted-foreground">
                    Credit or debit card
                  </p>
                </div>
              </div>
              <Plus className="w-5 h-5 text-muted-foreground" />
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
            disabled={isProcessing}
          >
            {isProcessing ? (
              <span className="flex items-center gap-2">
                <span className="w-5 h-5 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                Processing...
              </span>
            ) : (
              `Place Order • ${formatPrice(total)}`
            )}
          </Button>
          <p className="text-xs text-center text-muted-foreground">
            By placing this order, you agree to our Terms of Service
          </p>
        </div>
      </div>
    </div>
  );
}
