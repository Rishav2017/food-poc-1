import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import type { MenuItem, ModifierGroup } from "../database.types";

interface CartItemModifier {
  groupName: string;
  selections: { name: string; price: number }[];
}

interface CartItem {
  id: string;
  menuItemId: string;
  name: string;
  price: number;
  quantity: number;
  modifiers: CartItemModifier[];
  specialInstructions: string | null;
  subtotal: number;
}

interface CartState {
  restaurantId: string | null;
  restaurantName: string | null;
  restaurantSlug: string | null;
  items: CartItem[];
}

const initialState: CartState = {
  restaurantId: null,
  restaurantName: null,
  restaurantSlug: null,
  items: [],
};

// Helper to calculate item subtotal
function calculateItemSubtotal(
  price: number,
  quantity: number,
  modifiers: CartItemModifier[]
): number {
  const modifierTotal = modifiers.reduce(
    (sum, mod) =>
      sum + mod.selections.reduce((s, sel) => s + sel.price, 0),
    0
  );
  return (price + modifierTotal) * quantity;
}

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addItem: (
      state,
      action: PayloadAction<{
        item: MenuItem;
        quantity: number;
        modifiers?: CartItemModifier[];
        specialInstructions?: string;
      }>
    ) => {
      const { item, quantity, modifiers = [], specialInstructions = null } = action.payload;

      // Check if same item with same modifiers exists
      const existingItem = state.items.find(
        (i) =>
          i.menuItemId === item.id &&
          JSON.stringify(i.modifiers) === JSON.stringify(modifiers)
      );

      if (existingItem) {
        existingItem.quantity += quantity;
        existingItem.subtotal = calculateItemSubtotal(
          existingItem.price,
          existingItem.quantity,
          existingItem.modifiers
        );
      } else {
        const newItem: CartItem = {
          id: crypto.randomUUID(),
          menuItemId: item.id,
          name: item.name,
          price: item.price,
          quantity,
          modifiers,
          specialInstructions,
          subtotal: calculateItemSubtotal(item.price, quantity, modifiers),
        };
        state.items.push(newItem);
      }
    },

    removeItem: (state, action: PayloadAction<string>) => {
      state.items = state.items.filter((item) => item.id !== action.payload);
      // Clear restaurant if cart is empty
      if (state.items.length === 0) {
        state.restaurantId = null;
        state.restaurantName = null;
        state.restaurantSlug = null;
      }
    },

    updateQuantity: (
      state,
      action: PayloadAction<{ id: string; quantity: number }>
    ) => {
      const { id, quantity } = action.payload;
      const item = state.items.find((i) => i.id === id);
      if (item) {
        if (quantity <= 0) {
          state.items = state.items.filter((i) => i.id !== id);
          if (state.items.length === 0) {
            state.restaurantId = null;
            state.restaurantName = null;
            state.restaurantSlug = null;
          }
        } else {
          item.quantity = quantity;
          item.subtotal = calculateItemSubtotal(item.price, quantity, item.modifiers);
        }
      }
    },

    updateSpecialInstructions: (
      state,
      action: PayloadAction<{ id: string; instructions: string | null }>
    ) => {
      const item = state.items.find((i) => i.id === action.payload.id);
      if (item) {
        item.specialInstructions = action.payload.instructions;
      }
    },

    setRestaurant: (
      state,
      action: PayloadAction<{ id: string; name: string; slug: string }>
    ) => {
      state.restaurantId = action.payload.id;
      state.restaurantName = action.payload.name;
      state.restaurantSlug = action.payload.slug;
    },

    clearCart: (state) => {
      state.restaurantId = null;
      state.restaurantName = null;
      state.restaurantSlug = null;
      state.items = [];
    },
  },
});

export const {
  addItem,
  removeItem,
  updateQuantity,
  updateSpecialInstructions,
  setRestaurant,
  clearCart,
} = cartSlice.actions;

// Selectors
export const selectCartItems = (state: { cart: CartState }) => state.cart.items;
export const selectCartRestaurant = (state: { cart: CartState }) => ({
  id: state.cart.restaurantId,
  name: state.cart.restaurantName,
  slug: state.cart.restaurantSlug,
});
export const selectCartSubtotal = (state: { cart: CartState }) =>
  state.cart.items.reduce((sum, item) => sum + item.subtotal, 0);
export const selectCartItemCount = (state: { cart: CartState }) =>
  state.cart.items.reduce((sum, item) => sum + item.quantity, 0);
export const selectIsCartEmpty = (state: { cart: CartState }) =>
  state.cart.items.length === 0;

export default cartSlice.reducer;
