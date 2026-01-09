"use client";

import { useEffect } from "react";
import Link from "next/link";
import { ArrowLeft, Minus, Plus, Trash2, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn, formatPrice } from "@/lib/utils";
import { useAppDispatch, useAppSelector } from "@/lib/store/hooks";
import {
  selectCartItems,
  selectCartRestaurant,
  selectCartSubtotal,
  selectCartItemCount,
  updateQuantity,
  removeItem,
  clearCart,
} from "@/lib/store/cartSlice";
import { DELIVERY_FEE_CONFIG } from "@/lib/constants";

// Helper to validate UUID format
function isValidUUID(id: string | null): boolean {
  if (!id) return false;
  const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
  return uuidRegex.test(id);
}

export default function CartPage() {
  const dispatch = useAppDispatch();
  const cartItems = useAppSelector(selectCartItems);
  const cartRestaurant = useAppSelector(selectCartRestaurant);
  const subtotal = useAppSelector(selectCartSubtotal);
  const itemCount = useAppSelector(selectCartItemCount);

  // Auto-clear cart if it contains invalid (non-UUID) IDs
  useEffect(() => {
    if (cartRestaurant.id && !isValidUUID(cartRestaurant.id)) {
      console.warn("Clearing cart: invalid restaurant ID detected");
      dispatch(clearCart());
    }
  }, [cartRestaurant.id, dispatch]);

  // Calculate fees
  const deliveryFee = DELIVERY_FEE_CONFIG.BASE_FEE + (3 * DELIVERY_FEE_CONFIG.PER_KM_RATE); // Assuming 3km distance
  const taxRate = 0.08; // 8% tax
  const tax = subtotal * taxRate;
  const total = subtotal + deliveryFee + tax;

  if (itemCount === 0) {
    return (
      <div className="min-h-screen bg-background">
        {/* Header */}
        <header className="sticky top-0 z-50 bg-background/95 backdrop-blur-md border-b border-border">
          <div className="max-w-3xl mx-auto px-4 sm:px-6">
            <div className="flex items-center justify-between h-14">
              <Link
                href="/"
                className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
              >
                <ArrowLeft className="w-5 h-5" />
                <span className="text-sm font-medium">Back</span>
              </Link>
              <h1 className="font-semibold">Your Cart</h1>
              <div className="w-16" />
            </div>
          </div>
        </header>

        {/* Empty Cart */}
        <div className="flex flex-col items-center justify-center min-h-[60vh] px-4">
          <div className="w-24 h-24 rounded-full bg-secondary flex items-center justify-center mb-6">
            <ShoppingBag className="w-12 h-12 text-muted-foreground" />
          </div>
          <h2 className="text-2xl font-bold mb-2">Your cart is empty</h2>
          <p className="text-muted-foreground text-center mb-8 max-w-sm">
            Looks like you haven't added any items to your cart yet. Start browsing to find something delicious!
          </p>
          <Link href="/">
            <Button size="lg">Browse Restaurants</Button>
          </Link>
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
              href={cartRestaurant.slug ? `/restaurant/${cartRestaurant.slug}` : "/"}
              className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              <span className="text-sm font-medium">Back</span>
            </Link>
            <h1 className="font-semibold">Your Cart</h1>
            <button
              onClick={() => dispatch(clearCart())}
              className="text-sm text-destructive hover:text-destructive/80 transition-colors"
            >
              Clear
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 sm:px-6 py-6">
        {/* Restaurant Info */}
        <div className="mb-6">
          <Link
            href={`/restaurant/${cartRestaurant.slug}`}
            className="flex items-center gap-3 p-4 rounded-xl bg-secondary/50 hover:bg-secondary transition-colors"
          >
            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
              <span className="text-2xl">🍔</span>
            </div>
            <div>
              <h2 className="font-semibold">{cartRestaurant.name}</h2>
              <p className="text-sm text-muted-foreground">
                {itemCount} {itemCount === 1 ? "item" : "items"}
              </p>
            </div>
          </Link>
        </div>

        {/* Cart Items */}
        <div className="space-y-4 mb-8">
          <h3 className="font-semibold text-lg">Your Items</h3>
          {cartItems.map((item) => (
            <div
              key={item.id}
              className="flex gap-4 p-4 rounded-xl border border-border bg-card"
            >
              <div className="flex-1 min-w-0">
                <h4 className="font-medium text-foreground mb-1">{item.name}</h4>
                {item.modifiers.length > 0 && (
                  <p className="text-sm text-muted-foreground mb-2">
                    {item.modifiers
                      .flatMap((m) => m.selections.map((s) => s.name))
                      .join(", ")}
                  </p>
                )}
                {item.specialInstructions && (
                  <p className="text-sm text-muted-foreground italic mb-2">
                    Note: {item.specialInstructions}
                  </p>
                )}
                <span className="font-semibold text-foreground">
                  {formatPrice(item.subtotal)}
                </span>
              </div>

              {/* Quantity Controls */}
              <div className="flex flex-col items-end gap-2">
                <button
                  onClick={() => dispatch(removeItem(item.id))}
                  className="p-1.5 text-muted-foreground hover:text-destructive transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
                <div className="flex items-center gap-2 bg-secondary rounded-lg">
                  <button
                    onClick={() =>
                      dispatch(updateQuantity({ id: item.id, quantity: item.quantity - 1 }))
                    }
                    className="p-2 hover:bg-secondary/80 rounded-l-lg transition-colors"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-8 text-center font-medium">{item.quantity}</span>
                  <button
                    onClick={() =>
                      dispatch(updateQuantity({ id: item.id, quantity: item.quantity + 1 }))
                    }
                    className="p-2 hover:bg-secondary/80 rounded-r-lg transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Add More Items */}
        <Link
          href={`/restaurant/${cartRestaurant.slug}`}
          className="flex items-center justify-center gap-2 p-4 rounded-xl border border-dashed border-border text-muted-foreground hover:text-foreground hover:border-primary transition-colors mb-8"
        >
          <Plus className="w-5 h-5" />
          <span>Add more items</span>
        </Link>

        {/* Order Summary */}
        <div className="space-y-4">
          <h3 className="font-semibold text-lg">Order Summary</h3>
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
              <span className="text-muted-foreground">Tax</span>
              <span>{formatPrice(tax)}</span>
            </div>
            <div className="border-t border-border pt-3 flex justify-between font-semibold">
              <span>Total</span>
              <span>{formatPrice(total)}</span>
            </div>
          </div>
        </div>
      </main>

      {/* Checkout Footer */}
      <div className="fixed bottom-0 left-0 right-0 bg-background border-t border-border p-4 shadow-lg">
        <div className="max-w-3xl mx-auto space-y-3">
          <div className="flex justify-between text-lg font-semibold">
            <span>Total</span>
            <span>{formatPrice(total)}</span>
          </div>
          <Link href="/checkout">
            <Button className="w-full h-14 text-base" size="lg">
              Proceed to Checkout
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
