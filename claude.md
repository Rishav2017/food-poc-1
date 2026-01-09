# FoodDash

An open-source food delivery platform built with Next.js 16, Supabase, and Tailwind CSS.

## Tech Stack

- **Next.js 16** (App Router) with React 19
- **Supabase** for auth (Google OAuth + Magic Link + Phone OTP) and PostgreSQL database
- **Tailwind CSS v4** + **shadcn/ui** for styling
- **Framer Motion** for animations
- **Stripe** for payment processing
- **Google Maps API** for location services and delivery tracking
- **Cloudflare R2** for image uploads (restaurant logos, menu items)
- **Supabase Realtime** for live order status updates
- **Redux Toolkit** for global state management (cart, user, orders)

## Project Structure

```
app/
├── (auth)/                 # Login/signup pages (public)
├── (customer)/             # Customer-facing: home, search, restaurant, cart, checkout, orders
│   ├── page.tsx            # Home with featured restaurants, categories
│   ├── search/             # Restaurant search with filters
│   ├── restaurant/[slug]/  # Restaurant menu page
│   ├── cart/               # Shopping cart
│   ├── checkout/           # Address, payment, order confirmation
│   ├── orders/             # Order history
│   └── orders/[id]/        # Live order tracking
├── (restaurant)/           # Restaurant dashboard (protected)
│   ├── dashboard/          # Overview, stats, recent orders
│   ├── menu/               # Menu management (CRUD items, categories)
│   ├── orders/             # Incoming orders, status management
│   └── settings/           # Restaurant profile, hours, delivery zones
├── (driver)/               # Delivery driver interface (protected)
│   ├── available/          # Available deliveries nearby
│   ├── active/             # Current active delivery with navigation
│   └── earnings/           # Earnings history and stats
├── (admin)/                # Platform admin (protected)
│   ├── dashboard/          # Overview stats, charts, activity
│   ├── restaurants/        # Approve/manage restaurants
│   │   ├── page.tsx        # All restaurants table
│   │   ├── pending/        # Pending approval queue
│   │   └── [id]/           # Restaurant detail/edit
│   ├── users/              # User management
│   │   ├── page.tsx        # All users table
│   │   └── [id]/           # User detail/edit
│   ├── drivers/            # Driver management
│   │   ├── page.tsx        # All drivers table
│   │   ├── pending/        # Pending verification
│   │   └── [id]/           # Driver detail
│   ├── orders/             # All platform orders
│   │   ├── page.tsx        # Orders table with filters
│   │   └── [id]/           # Order detail
│   ├── disputes/           # Disputes & refunds
│   │   ├── page.tsx        # Open disputes
│   │   └── [id]/           # Dispute resolution
│   ├── promo-codes/        # Promo code management
│   │   ├── page.tsx        # All promo codes
│   │   └── new/            # Create promo code
│   ├── analytics/          # Platform-wide analytics
│   │   ├── page.tsx        # Overview
│   │   ├── revenue/        # Revenue reports
│   │   └── orders/         # Order analytics
│   └── settings/           # Platform settings
│       ├── page.tsx        # General settings
│       ├── fees/           # Commission & delivery fees
│       └── zones/          # Service area management
├── api/
│   ├── webhooks/stripe/    # Stripe payment webhooks
│   ├── upload/             # R2 image upload endpoint
│   └── geocode/            # Address geocoding proxy
├── auth/callback/          # Supabase OAuth callback
components/
├── customer/
│   ├── RestaurantCard.tsx  # Restaurant preview card
│   ├── MenuItemCard.tsx    # Menu item with add-to-cart
│   ├── Cart.tsx            # Sliding cart drawer
│   ├── CartItem.tsx        # Individual cart item with quantity controls
│   ├── CategoryFilter.tsx  # Cuisine/category filter chips
│   ├── SearchBar.tsx       # Location-aware search
│   ├── OrderTracker.tsx    # Real-time order status with map
│   └── AddressSelector.tsx # Saved addresses + new address form
├── restaurant/
│   ├── OrderCard.tsx       # Incoming order with accept/reject
│   ├── MenuEditor.tsx      # Menu item form (add/edit)
│   ├── CategoryManager.tsx # Drag-and-drop category ordering
│   ├── StatsCards.tsx      # Revenue, orders, ratings overview
│   └── HoursEditor.tsx     # Operating hours configuration
├── driver/
│   ├── DeliveryCard.tsx    # Available delivery request
│   ├── ActiveDelivery.tsx  # Current delivery with navigation
│   ├── DeliveryMap.tsx     # Google Maps with route
│   └── EarningsSummary.tsx # Daily/weekly earnings
├── shared/
│   ├── Map.tsx             # Google Maps wrapper component
│   ├── RatingStars.tsx     # Star rating display/input
│   ├── PriceDisplay.tsx    # Formatted currency display
│   └── StatusBadge.tsx     # Order status badges
├── admin/
│   ├── Sidebar.tsx         # Admin navigation sidebar
│   ├── StatsCards.tsx      # Platform overview stats
│   ├── RevenueChart.tsx    # Revenue analytics chart
│   ├── OrdersChart.tsx     # Orders trend chart
│   ├── RestaurantApprovalCard.tsx  # Pending restaurant review
│   ├── RestaurantTable.tsx # All restaurants table with actions
│   ├── UserTable.tsx       # User management table
│   ├── DriverTable.tsx     # Driver management with verification
│   ├── OrdersTable.tsx     # Platform-wide orders view
│   ├── DisputeCard.tsx     # Dispute/refund handling
│   ├── PromoCodeForm.tsx   # Create/edit promo codes
│   ├── PromoCodeTable.tsx  # Manage promo codes
│   └── ActivityLog.tsx     # Recent platform activity
├── ui/                     # shadcn/ui primitives
lib/
├── supabase/
│   ├── client.ts           # Browser client
│   ├── server.ts           # Server Components client
│   └── middleware.ts       # Auth middleware
├── stripe/
│   ├── client.ts           # Stripe client-side (Elements)
│   └── server.ts           # Stripe server-side (API)
├── maps/
│   ├── geocode.ts          # Address to coordinates
│   ├── distance.ts         # Distance/duration calculation
│   └── directions.ts       # Route polylines
├── database.types.ts       # TypeScript types matching Supabase schema
├── store/
│   ├── store.ts            # Redux store configuration
│   ├── hooks.ts            # Typed useAppSelector, useAppDispatch
│   ├── cartSlice.ts        # Cart state and actions
│   ├── userSlice.ts        # User profile and addresses
│   ├── orderSlice.ts       # Active order tracking
│   ├── restaurantSlice.ts  # Current restaurant context
│   ├── adminSlice.ts       # Admin dashboard state
│   └── api/
│       ├── baseApi.ts      # RTK Query base API with Supabase
│       ├── restaurantsApi.ts   # Restaurant endpoints
│       ├── menuApi.ts      # Menu items endpoints
│       ├── ordersApi.ts    # Orders endpoints
│       ├── userApi.ts      # User profile endpoints
│       └── adminApi.ts     # Admin dashboard endpoints
├── constants.ts            # Order statuses, cuisine types, etc.
└── utils.ts                # Formatting, validation helpers
```

## Core Patterns

### Supabase Client Usage

```typescript
// Server Components / Route Handlers
import { createClient } from "@/lib/supabase/server";
const supabase = await createClient();

// Client Components
("use client");
import { createClient } from "@/lib/supabase/client";
const supabase = createClient();
```

### Database Schema

Core tables with Row Level Security (RLS):

- **profiles** - User data with role (customer/restaurant_owner/driver/admin), phone, default address
- **restaurants** - Restaurant info: name, slug, description, logo_url, cuisine_type, address, coordinates, rating, is_active, operating_hours (JSONB), delivery_radius_km, minimum_order
- **menu_categories** - Categories per restaurant with sort_order
- **menu_items** - Items with: name, description, price, image_url, category_id, is_available, options (JSONB for sizes/add-ons)
- **orders** - Order record: customer_id, restaurant_id, driver_id, status, items (JSONB), subtotal, delivery_fee, tax, total, delivery_address (JSONB), special_instructions, timestamps (placed_at, accepted_at, picked_up_at, delivered_at)
- **order_items** - Denormalized order items for reporting
- **reviews** - Customer reviews with rating (1-5), comment, order_id
- **addresses** - Saved customer addresses with label (Home/Work/Other), coordinates
- **driver_locations** - Real-time driver GPS coordinates (updated frequently)
- **payouts** - Restaurant and driver payout records
- **disputes** - Customer complaints with status and resolution
- **promo_codes** - Discount codes with usage tracking
- **activity_logs** - Admin action audit trail
- **platform_settings** - Global platform configuration

### Order Status Flow

```
PENDING → ACCEPTED → PREPARING → READY_FOR_PICKUP → PICKED_UP → DELIVERED
                 ↘ REJECTED
        ↘ CANCELLED (by customer, before ACCEPTED only)
```

Defined in `lib/constants.ts`:

```typescript
export const ORDER_STATUS = {
  PENDING: "pending", // Just placed, waiting restaurant
  ACCEPTED: "accepted", // Restaurant confirmed
  PREPARING: "preparing", // Kitchen is cooking
  READY_FOR_PICKUP: "ready", // Waiting for driver
  PICKED_UP: "picked_up", // Driver has food
  DELIVERED: "delivered", // Complete
  CANCELLED: "cancelled", // Cancelled by customer
  REJECTED: "rejected", // Rejected by restaurant
} as const;
```

### Real-time Order Tracking

Subscribe to order updates using Supabase Realtime:

```typescript
"use client";
import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";

export function useOrderTracking(orderId: string) {
  const [order, setOrder] = useState<Order | null>(null);
  const supabase = createClient();

  useEffect(() => {
    // Initial fetch
    supabase
      .from("orders")
      .select("*, restaurant:restaurants(*), driver:profiles(*)")
      .eq("id", orderId)
      .single()
      .then(({ data }) => setOrder(data));

    // Real-time subscription
    const channel = supabase
      .channel(`order-${orderId}`)
      .on(
        "postgres_changes",
        {
          event: "UPDATE",
          schema: "public",
          table: "orders",
          filter: `id=eq.${orderId}`,
        },
        (payload) => setOrder(payload.new as Order)
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [orderId]);

  return order;
}
```

### Redux Store Setup

Configure Redux store with persistence:

```typescript
// lib/store/store.ts
import { configureStore, combineReducers } from "@reduxjs/toolkit";
import { persistStore, persistReducer } from "redux-persist";
import storage from "redux-persist/lib/storage";
import cartReducer from "./cartSlice";
import userReducer from "./userSlice";
import orderReducer from "./orderSlice";

const persistConfig = {
  key: "root",
  storage,
  whitelist: ["cart", "user"], // Persist cart and user data
};

const rootReducer = combineReducers({
  cart: cartReducer,
  user: userReducer,
  order: orderReducer,
});

const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ["persist/PERSIST", "persist/REHYDRATE"],
      },
    }),
});

export const persistor = persistStore(store);
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
```

### Typed Redux Hooks

```typescript
// lib/store/hooks.ts
import { useDispatch, useSelector, TypedUseSelectorHook } from "react-redux";
import type { RootState, AppDispatch } from "./store";

export const useAppDispatch = () => useDispatch<AppDispatch>();
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
```

### Cart Slice

```typescript
// lib/store/cartSlice.ts
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface CartItem {
  id: string;
  menuItemId: string;
  name: string;
  price: number;
  quantity: number;
  options?: ItemOptions;
}

interface CartState {
  restaurantId: string | null;
  restaurantName: string | null;
  items: CartItem[];
}

const initialState: CartState = {
  restaurantId: null,
  restaurantName: null,
  items: [],
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addItem: (
      state,
      action: PayloadAction<{
        item: MenuItem;
        quantity: number;
        options?: ItemOptions;
      }>
    ) => {
      const { item, quantity, options } = action.payload;
      const existingItem = state.items.find((i) => i.menuItemId === item.id);

      if (existingItem) {
        existingItem.quantity += quantity;
      } else {
        state.items.push({
          id: crypto.randomUUID(),
          menuItemId: item.id,
          name: item.name,
          price: item.price,
          quantity,
          options,
        });
      }
    },
    removeItem: (state, action: PayloadAction<string>) => {
      state.items = state.items.filter((item) => item.id !== action.payload);
    },
    updateQuantity: (
      state,
      action: PayloadAction<{ id: string; quantity: number }>
    ) => {
      const item = state.items.find((i) => i.id === action.payload.id);
      if (item) {
        item.quantity = action.payload.quantity;
      }
    },
    setRestaurant: (
      state,
      action: PayloadAction<{ id: string; name: string }>
    ) => {
      state.restaurantId = action.payload.id;
      state.restaurantName = action.payload.name;
    },
    clearCart: (state) => {
      state.restaurantId = null;
      state.restaurantName = null;
      state.items = [];
    },
  },
  selectors: {
    selectSubtotal: (state) =>
      state.items.reduce((sum, item) => sum + item.price * item.quantity, 0),
    selectItemCount: (state) =>
      state.items.reduce((sum, item) => sum + item.quantity, 0),
  },
});

export const { addItem, removeItem, updateQuantity, setRestaurant, clearCart } =
  cartSlice.actions;
export const { selectSubtotal, selectItemCount } = cartSlice.selectors;
export default cartSlice.reducer;
```

### User Slice

```typescript
// lib/store/userSlice.ts
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface Address {
  id: string;
  label: "home" | "work" | "other";
  street: string;
  city: string;
  state: string;
  zipCode: string;
  coordinates: { lat: number; lng: number };
  isDefault: boolean;
}

interface UserState {
  profile: {
    id: string;
    email: string;
    name: string;
    phone: string | null;
    role: "customer" | "restaurant_owner" | "driver" | "admin";
  } | null;
  addresses: Address[];
  selectedAddressId: string | null;
  isAuthenticated: boolean;
}

const initialState: UserState = {
  profile: null,
  addresses: [],
  selectedAddressId: null,
  isAuthenticated: false,
};

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    setProfile: (state, action: PayloadAction<UserState["profile"]>) => {
      state.profile = action.payload;
      state.isAuthenticated = !!action.payload;
    },
    clearProfile: (state) => {
      state.profile = null;
      state.isAuthenticated = false;
    },
    setAddresses: (state, action: PayloadAction<Address[]>) => {
      state.addresses = action.payload;
      // Auto-select default address
      const defaultAddr = action.payload.find((a) => a.isDefault);
      if (defaultAddr) state.selectedAddressId = defaultAddr.id;
    },
    addAddress: (state, action: PayloadAction<Address>) => {
      state.addresses.push(action.payload);
    },
    removeAddress: (state, action: PayloadAction<string>) => {
      state.addresses = state.addresses.filter((a) => a.id !== action.payload);
    },
    selectAddress: (state, action: PayloadAction<string>) => {
      state.selectedAddressId = action.payload;
    },
  },
  selectors: {
    selectCurrentAddress: (state) =>
      state.addresses.find((a) => a.id === state.selectedAddressId) || null,
  },
});

export const {
  setProfile,
  clearProfile,
  setAddresses,
  addAddress,
  removeAddress,
  selectAddress,
} = userSlice.actions;
export const { selectCurrentAddress } = userSlice.selectors;
export default userSlice.reducer;
```

### Order Slice

```typescript
// lib/store/orderSlice.ts
import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { ORDER_STATUS } from "@/lib/constants";

interface ActiveOrder {
  id: string;
  status: keyof typeof ORDER_STATUS;
  restaurantName: string;
  estimatedDelivery: string | null;
  driverName: string | null;
  driverPhone: string | null;
  driverLocation: { lat: number; lng: number } | null;
}

interface OrderState {
  activeOrder: ActiveOrder | null;
  recentOrderIds: string[];
}

const initialState: OrderState = {
  activeOrder: null,
  recentOrderIds: [],
};

const orderSlice = createSlice({
  name: "order",
  initialState,
  reducers: {
    setActiveOrder: (state, action: PayloadAction<ActiveOrder>) => {
      state.activeOrder = action.payload;
    },
    updateOrderStatus: (
      state,
      action: PayloadAction<{ status: ActiveOrder["status"] }>
    ) => {
      if (state.activeOrder) {
        state.activeOrder.status = action.payload.status;
      }
    },
    updateDriverLocation: (
      state,
      action: PayloadAction<{ lat: number; lng: number }>
    ) => {
      if (state.activeOrder) {
        state.activeOrder.driverLocation = action.payload;
      }
    },
    clearActiveOrder: (state) => {
      if (state.activeOrder) {
        state.recentOrderIds.unshift(state.activeOrder.id);
        state.recentOrderIds = state.recentOrderIds.slice(0, 10); // Keep last 10
      }
      state.activeOrder = null;
    },
  },
  selectors: {
    selectIsOrderActive: (state) => !!state.activeOrder,
    selectOrderStatus: (state) => state.activeOrder?.status || null,
  },
});

export const {
  setActiveOrder,
  updateOrderStatus,
  updateDriverLocation,
  clearActiveOrder,
} = orderSlice.actions;
export const { selectIsOrderActive, selectOrderStatus } = orderSlice.selectors;
export default orderSlice.reducer;
```

### Restaurant Slice

```typescript
// lib/store/restaurantSlice.ts
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface RestaurantState {
  // For restaurant owners
  ownedRestaurant: {
    id: string;
    name: string;
    isOpen: boolean;
    pendingOrdersCount: number;
  } | null;
  // For customers viewing a restaurant
  viewingRestaurant: {
    id: string;
    slug: string;
    name: string;
    minimumOrder: number;
    deliveryFee: number;
    estimatedDeliveryTime: string;
  } | null;
}

const initialState: RestaurantState = {
  ownedRestaurant: null,
  viewingRestaurant: null,
};

const restaurantSlice = createSlice({
  name: "restaurant",
  initialState,
  reducers: {
    setOwnedRestaurant: (
      state,
      action: PayloadAction<RestaurantState["ownedRestaurant"]>
    ) => {
      state.ownedRestaurant = action.payload;
    },
    updatePendingCount: (state, action: PayloadAction<number>) => {
      if (state.ownedRestaurant) {
        state.ownedRestaurant.pendingOrdersCount = action.payload;
      }
    },
    toggleRestaurantOpen: (state) => {
      if (state.ownedRestaurant) {
        state.ownedRestaurant.isOpen = !state.ownedRestaurant.isOpen;
      }
    },
    setViewingRestaurant: (
      state,
      action: PayloadAction<RestaurantState["viewingRestaurant"]>
    ) => {
      state.viewingRestaurant = action.payload;
    },
    clearViewingRestaurant: (state) => {
      state.viewingRestaurant = null;
    },
  },
});

export const {
  setOwnedRestaurant,
  updatePendingCount,
  toggleRestaurantOpen,
  setViewingRestaurant,
  clearViewingRestaurant,
} = restaurantSlice.actions;
export default restaurantSlice.reducer;
```

### RTK Query Base API

```typescript
// lib/store/api/baseApi.ts
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { createClient } from "@/lib/supabase/client";

// Custom base query for Supabase
const supabaseBaseQuery = fetchBaseQuery({
  baseUrl: process.env.NEXT_PUBLIC_SUPABASE_URL + "/rest/v1",
  prepareHeaders: async (headers) => {
    const supabase = createClient();
    const {
      data: { session },
    } = await supabase.auth.getSession();

    headers.set("apikey", process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!);
    headers.set("Content-Type", "application/json");

    if (session?.access_token) {
      headers.set("Authorization", `Bearer ${session.access_token}`);
    }

    return headers;
  },
});

export const baseApi = createApi({
  reducerPath: "api",
  baseQuery: supabaseBaseQuery,
  tagTypes: ["Restaurant", "Menu", "Order", "User", "Review", "Address"],
  endpoints: () => ({}),
});
```

### Restaurants API

```typescript
// lib/store/api/restaurantsApi.ts
import { baseApi } from "./baseApi";
import type { Restaurant } from "@/lib/database.types";

interface NearbyRestaurantsParams {
  lat: number;
  lng: number;
  radiusKm?: number;
  cuisine?: string;
  search?: string;
}

export const restaurantsApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getNearbyRestaurants: builder.query<Restaurant[], NearbyRestaurantsParams>({
      query: ({ lat, lng, radiusKm = 10, cuisine, search }) => ({
        url: "/rpc/nearby_restaurants",
        method: "POST",
        body: { lat, lng, radius_km: radiusKm },
      }),
      providesTags: (result) =>
        result
          ? [
              ...result.map(({ id }) => ({ type: "Restaurant" as const, id })),
              "Restaurant",
            ]
          : ["Restaurant"],
    }),

    getRestaurantBySlug: builder.query<Restaurant, string>({
      query: (slug) =>
        `/restaurants?slug=eq.${slug}&select=*,menu_categories(*,menu_items(*))`,
      transformResponse: (response: Restaurant[]) => response[0],
      providesTags: (result) =>
        result ? [{ type: "Restaurant", id: result.id }] : [],
    }),

    getFeaturedRestaurants: builder.query<Restaurant[], void>({
      query: () =>
        "/restaurants?is_featured=eq.true&is_active=eq.true&select=*",
      providesTags: ["Restaurant"],
    }),

    // Restaurant owner endpoints
    updateRestaurant: builder.mutation<
      Restaurant,
      Partial<Restaurant> & { id: string }
    >({
      query: ({ id, ...patch }) => ({
        url: `/restaurants?id=eq.${id}`,
        method: "PATCH",
        body: patch,
      }),
      invalidatesTags: (result, error, { id }) => [{ type: "Restaurant", id }],
    }),
  }),
});

export const {
  useGetNearbyRestaurantsQuery,
  useGetRestaurantBySlugQuery,
  useGetFeaturedRestaurantsQuery,
  useUpdateRestaurantMutation,
} = restaurantsApi;
```

### Menu API

```typescript
// lib/store/api/menuApi.ts
import { baseApi } from "./baseApi";
import type { MenuItem, MenuCategory } from "@/lib/database.types";

export const menuApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getMenuByRestaurant: builder.query<MenuCategory[], string>({
      query: (restaurantId) =>
        `/menu_categories?restaurant_id=eq.${restaurantId}&select=*,menu_items(*)&order=sort_order`,
      providesTags: (result, error, restaurantId) => [
        { type: "Menu", id: restaurantId },
      ],
    }),

    createMenuItem: builder.mutation<
      MenuItem,
      Omit<MenuItem, "id" | "created_at">
    >({
      query: (item) => ({
        url: "/menu_items",
        method: "POST",
        body: item,
      }),
      invalidatesTags: (result, error, { category_id }) => [
        { type: "Menu", id: category_id },
      ],
    }),

    updateMenuItem: builder.mutation<
      MenuItem,
      Partial<MenuItem> & { id: string }
    >({
      query: ({ id, ...patch }) => ({
        url: `/menu_items?id=eq.${id}`,
        method: "PATCH",
        body: patch,
      }),
      invalidatesTags: ["Menu"],
    }),

    deleteMenuItem: builder.mutation<void, string>({
      query: (id) => ({
        url: `/menu_items?id=eq.${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Menu"],
    }),

    toggleItemAvailability: builder.mutation<
      MenuItem,
      { id: string; isAvailable: boolean }
    >({
      query: ({ id, isAvailable }) => ({
        url: `/menu_items?id=eq.${id}`,
        method: "PATCH",
        body: { is_available: isAvailable },
      }),
      // Optimistic update
      async onQueryStarted({ id, isAvailable }, { dispatch, queryFulfilled }) {
        const patchResult = dispatch(
          menuApi.util.updateQueryData("getMenuByRestaurant", id, (draft) => {
            for (const category of draft) {
              const item = category.menu_items?.find((i) => i.id === id);
              if (item) item.is_available = isAvailable;
            }
          })
        );
        try {
          await queryFulfilled;
        } catch {
          patchResult.undo();
        }
      },
    }),
  }),
});

export const {
  useGetMenuByRestaurantQuery,
  useCreateMenuItemMutation,
  useUpdateMenuItemMutation,
  useDeleteMenuItemMutation,
  useToggleItemAvailabilityMutation,
} = menuApi;
```

### Orders API

```typescript
// lib/store/api/ordersApi.ts
import { baseApi } from "./baseApi";
import type { Order } from "@/lib/database.types";

interface CreateOrderPayload {
  restaurantId: string;
  items: Array<{
    menuItemId: string;
    quantity: number;
    options?: Record<string, string>;
    price: number;
  }>;
  deliveryAddress: {
    street: string;
    city: string;
    coordinates: { lat: number; lng: number };
  };
  specialInstructions?: string;
  paymentIntentId: string;
}

export const ordersApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    // Customer endpoints
    createOrder: builder.mutation<Order, CreateOrderPayload>({
      query: (order) => ({
        url: "/orders",
        method: "POST",
        body: order,
      }),
      invalidatesTags: ["Order"],
    }),

    getCustomerOrders: builder.query<Order[], void>({
      query: () =>
        "/orders?select=*,restaurant:restaurants(name,logo_url)&order=created_at.desc",
      providesTags: (result) =>
        result
          ? [
              ...result.map(({ id }) => ({ type: "Order" as const, id })),
              "Order",
            ]
          : ["Order"],
    }),

    getOrderById: builder.query<Order, string>({
      query: (id) =>
        `/orders?id=eq.${id}&select=*,restaurant:restaurants(*),driver:profiles(*)`,
      transformResponse: (response: Order[]) => response[0],
      providesTags: (result) =>
        result ? [{ type: "Order", id: result.id }] : [],
    }),

    // Restaurant owner endpoints
    getRestaurantOrders: builder.query<
      Order[],
      { restaurantId: string; status?: string }
    >({
      query: ({ restaurantId, status }) => {
        let url = `/orders?restaurant_id=eq.${restaurantId}&select=*,customer:profiles(name,phone)`;
        if (status) url += `&status=eq.${status}`;
        return url + "&order=created_at.desc";
      },
      providesTags: ["Order"],
    }),

    updateOrderStatus: builder.mutation<Order, { id: string; status: string }>({
      query: ({ id, status }) => ({
        url: `/orders?id=eq.${id}`,
        method: "PATCH",
        body: {
          status,
          [`${status}_at`]: new Date().toISOString(),
        },
      }),
      invalidatesTags: (result, error, { id }) => [{ type: "Order", id }],
    }),

    // Driver endpoints
    getAvailableDeliveries: builder.query<
      Order[],
      { lat: number; lng: number }
    >({
      query: ({ lat, lng }) => ({
        url: "/rpc/available_deliveries",
        method: "POST",
        body: { driver_lat: lat, driver_lng: lng },
      }),
      providesTags: ["Order"],
    }),

    acceptDelivery: builder.mutation<
      Order,
      { orderId: string; driverId: string }
    >({
      query: ({ orderId, driverId }) => ({
        url: `/orders?id=eq.${orderId}`,
        method: "PATCH",
        body: { driver_id: driverId, status: "picked_up" },
      }),
      invalidatesTags: ["Order"],
    }),
  }),
});

export const {
  useCreateOrderMutation,
  useGetCustomerOrdersQuery,
  useGetOrderByIdQuery,
  useGetRestaurantOrdersQuery,
  useUpdateOrderStatusMutation,
  useGetAvailableDeliveriesQuery,
  useAcceptDeliveryMutation,
} = ordersApi;
```

### User API

```typescript
// lib/store/api/userApi.ts
import { baseApi } from "./baseApi";
import type { Profile, Address } from "@/lib/database.types";

export const userApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getProfile: builder.query<Profile, string>({
      query: (userId) => `/profiles?id=eq.${userId}&select=*`,
      transformResponse: (response: Profile[]) => response[0],
      providesTags: ["User"],
    }),

    updateProfile: builder.mutation<Profile, Partial<Profile> & { id: string }>(
      {
        query: ({ id, ...patch }) => ({
          url: `/profiles?id=eq.${id}`,
          method: "PATCH",
          body: patch,
        }),
        invalidatesTags: ["User"],
      }
    ),

    getAddresses: builder.query<Address[], string>({
      query: (userId) => `/addresses?user_id=eq.${userId}&select=*`,
      providesTags: (result) =>
        result
          ? [
              ...result.map(({ id }) => ({ type: "Address" as const, id })),
              "Address",
            ]
          : ["Address"],
    }),

    addAddress: builder.mutation<Address, Omit<Address, "id" | "created_at">>({
      query: (address) => ({
        url: "/addresses",
        method: "POST",
        body: address,
      }),
      invalidatesTags: ["Address"],
    }),

    updateAddress: builder.mutation<Address, Partial<Address> & { id: string }>(
      {
        query: ({ id, ...patch }) => ({
          url: `/addresses?id=eq.${id}`,
          method: "PATCH",
          body: patch,
        }),
        invalidatesTags: (result, error, { id }) => [{ type: "Address", id }],
      }
    ),

    deleteAddress: builder.mutation<void, string>({
      query: (id) => ({
        url: `/addresses?id=eq.${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Address"],
    }),

    setDefaultAddress: builder.mutation<
      void,
      { userId: string; addressId: string }
    >({
      query: ({ userId, addressId }) => ({
        url: "/rpc/set_default_address",
        method: "POST",
        body: { user_id: userId, address_id: addressId },
      }),
      invalidatesTags: ["Address"],
    }),
  }),
});

export const {
  useGetProfileQuery,
  useUpdateProfileMutation,
  useGetAddressesQuery,
  useAddAddressMutation,
  useUpdateAddressMutation,
  useDeleteAddressMutation,
  useSetDefaultAddressMutation,
} = userApi;
```

### Admin Slice

```typescript
// lib/store/adminSlice.ts
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface DashboardStats {
  totalOrders: number;
  totalRevenue: number;
  totalUsers: number;
  totalRestaurants: number;
  totalDrivers: number;
  pendingRestaurants: number;
  pendingDrivers: number;
  openDisputes: number;
  ordersToday: number;
  revenueToday: number;
}

interface AdminFilters {
  dateRange: "today" | "week" | "month" | "year" | "custom";
  customStartDate: string | null;
  customEndDate: string | null;
  status: string | null;
  search: string;
}

interface AdminState {
  stats: DashboardStats | null;
  filters: AdminFilters;
  selectedRestaurantId: string | null;
  selectedUserId: string | null;
  selectedOrderId: string | null;
  sidebarCollapsed: boolean;
}

const initialState: AdminState = {
  stats: null,
  filters: {
    dateRange: "week",
    customStartDate: null,
    customEndDate: null,
    status: null,
    search: "",
  },
  selectedRestaurantId: null,
  selectedUserId: null,
  selectedOrderId: null,
  sidebarCollapsed: false,
};

const adminSlice = createSlice({
  name: "admin",
  initialState,
  reducers: {
    setStats: (state, action: PayloadAction<DashboardStats>) => {
      state.stats = action.payload;
    },
    setDateRange: (state, action: PayloadAction<AdminFilters["dateRange"]>) => {
      state.filters.dateRange = action.payload;
    },
    setCustomDateRange: (
      state,
      action: PayloadAction<{ start: string; end: string }>
    ) => {
      state.filters.dateRange = "custom";
      state.filters.customStartDate = action.payload.start;
      state.filters.customEndDate = action.payload.end;
    },
    setStatusFilter: (state, action: PayloadAction<string | null>) => {
      state.filters.status = action.payload;
    },
    setSearch: (state, action: PayloadAction<string>) => {
      state.filters.search = action.payload;
    },
    clearFilters: (state) => {
      state.filters = initialState.filters;
    },
    selectRestaurant: (state, action: PayloadAction<string | null>) => {
      state.selectedRestaurantId = action.payload;
    },
    selectUser: (state, action: PayloadAction<string | null>) => {
      state.selectedUserId = action.payload;
    },
    selectOrder: (state, action: PayloadAction<string | null>) => {
      state.selectedOrderId = action.payload;
    },
    toggleSidebar: (state) => {
      state.sidebarCollapsed = !state.sidebarCollapsed;
    },
  },
  selectors: {
    selectPendingCount: (state) =>
      (state.stats?.pendingRestaurants ?? 0) +
      (state.stats?.pendingDrivers ?? 0),
    selectFilters: (state) => state.filters,
  },
});

export const {
  setStats,
  setDateRange,
  setCustomDateRange,
  setStatusFilter,
  setSearch,
  clearFilters,
  selectRestaurant,
  selectUser,
  selectOrder,
  toggleSidebar,
} = adminSlice.actions;
export const { selectPendingCount, selectFilters } = adminSlice.selectors;
export default adminSlice.reducer;
```

### Admin API

```typescript
// lib/store/api/adminApi.ts
import { baseApi } from "./baseApi";
import type { Restaurant, Profile, Order } from "@/lib/database.types";

interface DashboardStats {
  totalOrders: number;
  totalRevenue: number;
  totalUsers: number;
  totalRestaurants: number;
  totalDrivers: number;
  pendingRestaurants: number;
  pendingDrivers: number;
  openDisputes: number;
  ordersToday: number;
  revenueToday: number;
}

interface RevenueData {
  date: string;
  revenue: number;
  orders: number;
  commission: number;
}

interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
}

interface PromoCode {
  id: string;
  code: string;
  discountType: "percentage" | "fixed";
  discountValue: number;
  minOrderAmount: number | null;
  maxUses: number | null;
  usedCount: number;
  validFrom: string;
  validUntil: string;
  isActive: boolean;
  createdAt: string;
}

interface Dispute {
  id: string;
  orderId: string;
  customerId: string;
  reason: string;
  status: "open" | "investigating" | "resolved" | "rejected";
  resolution: string | null;
  refundAmount: number | null;
  createdAt: string;
  resolvedAt: string | null;
}

export const adminApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    // Dashboard
    getDashboardStats: builder.query<DashboardStats, { dateRange: string }>({
      query: ({ dateRange }) => ({
        url: "/rpc/get_dashboard_stats",
        method: "POST",
        body: { date_range: dateRange },
      }),
      providesTags: ["AdminStats"],
    }),

    getRevenueAnalytics: builder.query<
      RevenueData[],
      { startDate: string; endDate: string }
    >({
      query: ({ startDate, endDate }) => ({
        url: "/rpc/get_revenue_analytics",
        method: "POST",
        body: { start_date: startDate, end_date: endDate },
      }),
      providesTags: ["AdminStats"],
    }),

    getRecentActivity: builder.query<ActivityLog[], { limit?: number }>({
      query: ({ limit = 20 }) =>
        `/activity_logs?order=created_at.desc&limit=${limit}`,
      providesTags: ["Activity"],
    }),

    // Restaurant Management
    getPendingRestaurants: builder.query<Restaurant[], void>({
      query: () =>
        "/restaurants?status=eq.pending&select=*,owner:profiles(name,email,phone)",
      providesTags: ["PendingRestaurants"],
    }),

    getAllRestaurants: builder.query<
      PaginatedResponse<Restaurant>,
      { page: number; pageSize: number; search?: string; status?: string }
    >({
      query: ({ page, pageSize, search, status }) => {
        let url = `/restaurants?select=*,owner:profiles(name,email)&order=created_at.desc`;
        url += `&offset=${(page - 1) * pageSize}&limit=${pageSize}`;
        if (search)
          url += `&or=(name.ilike.*${search}*,email.ilike.*${search}*)`;
        if (status) url += `&status=eq.${status}`;
        return url;
      },
      providesTags: ["Restaurant"],
    }),

    approveRestaurant: builder.mutation<
      Restaurant,
      { id: string; commissionRate?: number }
    >({
      query: ({ id, commissionRate = 15 }) => ({
        url: `/restaurants?id=eq.${id}`,
        method: "PATCH",
        body: {
          status: "active",
          is_active: true,
          commission_rate: commissionRate,
          approved_at: new Date().toISOString(),
        },
      }),
      invalidatesTags: ["PendingRestaurants", "Restaurant", "AdminStats"],
    }),

    rejectRestaurant: builder.mutation<
      Restaurant,
      { id: string; reason: string }
    >({
      query: ({ id, reason }) => ({
        url: `/restaurants?id=eq.${id}`,
        method: "PATCH",
        body: {
          status: "rejected",
          rejection_reason: reason,
          rejected_at: new Date().toISOString(),
        },
      }),
      invalidatesTags: ["PendingRestaurants", "Restaurant", "AdminStats"],
    }),

    suspendRestaurant: builder.mutation<
      Restaurant,
      { id: string; reason: string }
    >({
      query: ({ id, reason }) => ({
        url: `/restaurants?id=eq.${id}`,
        method: "PATCH",
        body: {
          is_active: false,
          suspension_reason: reason,
          suspended_at: new Date().toISOString(),
        },
      }),
      invalidatesTags: ["Restaurant"],
    }),

    // User Management
    getAllUsers: builder.query<
      PaginatedResponse<Profile>,
      { page: number; pageSize: number; role?: string; search?: string }
    >({
      query: ({ page, pageSize, role, search }) => {
        let url = `/profiles?select=*&order=created_at.desc`;
        url += `&offset=${(page - 1) * pageSize}&limit=${pageSize}`;
        if (role) url += `&role=eq.${role}`;
        if (search)
          url += `&or=(name.ilike.*${search}*,email.ilike.*${search}*)`;
        return url;
      },
      providesTags: ["User"],
    }),

    updateUserRole: builder.mutation<Profile, { id: string; role: string }>({
      query: ({ id, role }) => ({
        url: `/profiles?id=eq.${id}`,
        method: "PATCH",
        body: { role },
      }),
      invalidatesTags: ["User", "AdminStats"],
    }),

    banUser: builder.mutation<Profile, { id: string; reason: string }>({
      query: ({ id, reason }) => ({
        url: `/profiles?id=eq.${id}`,
        method: "PATCH",
        body: {
          is_banned: true,
          ban_reason: reason,
          banned_at: new Date().toISOString(),
        },
      }),
      invalidatesTags: ["User"],
    }),

    unbanUser: builder.mutation<Profile, string>({
      query: (id) => ({
        url: `/profiles?id=eq.${id}`,
        method: "PATCH",
        body: {
          is_banned: false,
          ban_reason: null,
          banned_at: null,
        },
      }),
      invalidatesTags: ["User"],
    }),

    // Driver Management
    getPendingDrivers: builder.query<Profile[], void>({
      query: () =>
        "/profiles?role=eq.driver&is_verified=eq.false&select=*,vehicle_info",
      providesTags: ["PendingDrivers"],
    }),

    getAllDrivers: builder.query<
      PaginatedResponse<Profile>,
      { page: number; pageSize: number; status?: string }
    >({
      query: ({ page, pageSize, status }) => {
        let url = `/profiles?role=eq.driver&select=*,vehicle_info,driver_stats&order=created_at.desc`;
        url += `&offset=${(page - 1) * pageSize}&limit=${pageSize}`;
        if (status === "verified") url += "&is_verified=eq.true";
        if (status === "pending") url += "&is_verified=eq.false";
        return url;
      },
      providesTags: ["Driver"],
    }),

    verifyDriver: builder.mutation<Profile, { id: string }>({
      query: ({ id }) => ({
        url: `/profiles?id=eq.${id}`,
        method: "PATCH",
        body: {
          is_verified: true,
          verified_at: new Date().toISOString(),
        },
      }),
      invalidatesTags: ["PendingDrivers", "Driver", "AdminStats"],
    }),

    rejectDriver: builder.mutation<Profile, { id: string; reason: string }>({
      query: ({ id, reason }) => ({
        url: `/profiles?id=eq.${id}`,
        method: "PATCH",
        body: {
          role: "customer", // Demote back to customer
          rejection_reason: reason,
        },
      }),
      invalidatesTags: ["PendingDrivers", "Driver", "AdminStats"],
    }),

    // Orders Management
    getAllOrders: builder.query<
      PaginatedResponse<Order>,
      { page: number; pageSize: number; status?: string; dateRange?: string }
    >({
      query: ({ page, pageSize, status, dateRange }) => {
        let url = `/orders?select=*,customer:profiles(name,email),restaurant:restaurants(name),driver:profiles(name)&order=created_at.desc`;
        url += `&offset=${(page - 1) * pageSize}&limit=${pageSize}`;
        if (status) url += `&status=eq.${status}`;
        return url;
      },
      providesTags: ["Order"],
    }),

    getOrderDetails: builder.query<Order, string>({
      query: (id) =>
        `/orders?id=eq.${id}&select=*,customer:profiles(*),restaurant:restaurants(*),driver:profiles(*),items:order_items(*)`,
      transformResponse: (response: Order[]) => response[0],
      providesTags: (result) =>
        result ? [{ type: "Order", id: result.id }] : [],
    }),

    // Disputes & Refunds
    getDisputes: builder.query<Dispute[], { status?: string }>({
      query: ({ status }) => {
        let url =
          "/disputes?select=*,order:orders(*,customer:profiles(name,email)),customer:profiles(name,email)";
        if (status) url += `&status=eq.${status}`;
        return url + "&order=created_at.desc";
      },
      providesTags: ["Dispute"],
    }),

    resolveDispute: builder.mutation<
      Dispute,
      { id: string; resolution: string; refundAmount?: number }
    >({
      query: ({ id, resolution, refundAmount }) => ({
        url: `/disputes?id=eq.${id}`,
        method: "PATCH",
        body: {
          status: "resolved",
          resolution,
          refund_amount: refundAmount,
          resolved_at: new Date().toISOString(),
        },
      }),
      invalidatesTags: ["Dispute", "AdminStats"],
    }),

    rejectDispute: builder.mutation<Dispute, { id: string; reason: string }>({
      query: ({ id, reason }) => ({
        url: `/disputes?id=eq.${id}`,
        method: "PATCH",
        body: {
          status: "rejected",
          resolution: reason,
          resolved_at: new Date().toISOString(),
        },
      }),
      invalidatesTags: ["Dispute", "AdminStats"],
    }),

    issueRefund: builder.mutation<
      void,
      { orderId: string; amount: number; reason: string }
    >({
      query: (body) => ({
        url: "/rpc/issue_refund",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Order", "Dispute"],
    }),

    // Promo Codes
    getPromoCodes: builder.query<PromoCode[], { isActive?: boolean }>({
      query: ({ isActive }) => {
        let url = "/promo_codes?order=created_at.desc";
        if (isActive !== undefined) url += `&is_active=eq.${isActive}`;
        return url;
      },
      providesTags: ["PromoCode"],
    }),

    createPromoCode: builder.mutation<
      PromoCode,
      Omit<PromoCode, "id" | "usedCount" | "createdAt">
    >({
      query: (promoCode) => ({
        url: "/promo_codes",
        method: "POST",
        body: promoCode,
      }),
      invalidatesTags: ["PromoCode"],
    }),

    updatePromoCode: builder.mutation<
      PromoCode,
      Partial<PromoCode> & { id: string }
    >({
      query: ({ id, ...patch }) => ({
        url: `/promo_codes?id=eq.${id}`,
        method: "PATCH",
        body: patch,
      }),
      invalidatesTags: ["PromoCode"],
    }),

    deletePromoCode: builder.mutation<void, string>({
      query: (id) => ({
        url: `/promo_codes?id=eq.${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["PromoCode"],
    }),

    // Platform Settings
    getPlatformSettings: builder.query<PlatformSettings, void>({
      query: () => "/platform_settings?limit=1",
      transformResponse: (response: PlatformSettings[]) => response[0],
      providesTags: ["Settings"],
    }),

    updatePlatformSettings: builder.mutation<
      PlatformSettings,
      Partial<PlatformSettings>
    >({
      query: (settings) => ({
        url: "/platform_settings?id=eq.1",
        method: "PATCH",
        body: settings,
      }),
      invalidatesTags: ["Settings"],
    }),
  }),
});

export const {
  // Dashboard
  useGetDashboardStatsQuery,
  useGetRevenueAnalyticsQuery,
  useGetRecentActivityQuery,
  // Restaurants
  useGetPendingRestaurantsQuery,
  useGetAllRestaurantsQuery,
  useApproveRestaurantMutation,
  useRejectRestaurantMutation,
  useSuspendRestaurantMutation,
  // Users
  useGetAllUsersQuery,
  useUpdateUserRoleMutation,
  useBanUserMutation,
  useUnbanUserMutation,
  // Drivers
  useGetPendingDriversQuery,
  useGetAllDriversQuery,
  useVerifyDriverMutation,
  useRejectDriverMutation,
  // Orders
  useGetAllOrdersQuery,
  useGetOrderDetailsQuery,
  // Disputes
  useGetDisputesQuery,
  useResolveDisputeMutation,
  useRejectDisputeMutation,
  useIssueRefundMutation,
  // Promo Codes
  useGetPromoCodesQuery,
  useCreatePromoCodeMutation,
  useUpdatePromoCodeMutation,
  useDeletePromoCodeMutation,
  // Settings
  useGetPlatformSettingsQuery,
  useUpdatePlatformSettingsMutation,
} = adminApi;
```

## Admin Dashboard Features

### Dashboard Overview (`/admin/dashboard`)

Real-time platform metrics displayed in a grid:

```typescript
interface DashboardStats {
  totalOrders: number; // All-time orders
  totalRevenue: number; // All-time revenue
  totalUsers: number; // Registered users
  totalRestaurants: number; // Active restaurants
  totalDrivers: number; // Verified drivers
  pendingRestaurants: number; // Awaiting approval
  pendingDrivers: number; // Awaiting verification
  openDisputes: number; // Unresolved disputes
  ordersToday: number; // Today's orders
  revenueToday: number; // Today's revenue
}
```

**Charts included:**

- Revenue trend (daily/weekly/monthly)
- Orders trend
- Top restaurants by revenue
- Top cuisines by orders
- Peak hours heatmap

### Restaurant Approval Workflow

```
Restaurant Signup → Pending Review → Admin Reviews → Approve/Reject
                                          ↓
                              Set commission rate (default 15%)
                                          ↓
                              Restaurant goes live
```

**Review checklist:**

- Business name and description
- Address verification
- Menu review
- Profile completeness
- Owner identity verification

### User Management

| Action         | Description                        |
| -------------- | ---------------------------------- |
| View all users | Paginated table with search/filter |
| Change role    | Promote/demote user roles          |
| Ban user       | Block account with reason          |
| Unban user     | Restore account access             |
| View activity  | User's order history, reviews      |

### Driver Verification

```
Driver Signup → Submit Documents → Admin Verification → Approve/Reject
                     ↓
            - Driver's license
            - Vehicle registration
            - Insurance
            - Background check consent
```

### Dispute Resolution

```typescript
type DisputeStatus = "open" | "investigating" | "resolved" | "rejected";

interface Dispute {
  id: string;
  orderId: string;
  customerId: string;
  reason: string; // Customer's complaint
  status: DisputeStatus;
  resolution: string | null; // Admin's resolution notes
  refundAmount: number | null; // Partial/full refund
  createdAt: string;
  resolvedAt: string | null;
}
```

**Resolution options:**

- Full refund
- Partial refund
- Credit to account
- Reject with explanation
- Escalate to support

### Promo Code Management

```typescript
interface PromoCode {
  code: string; // e.g., "WELCOME50"
  discountType: "percentage" | "fixed";
  discountValue: number; // 50 (%) or 500 (cents)
  minOrderAmount: number; // Minimum order to apply
  maxUses: number | null; // null = unlimited
  usedCount: number; // Current usage
  validFrom: string; // Start date
  validUntil: string; // Expiry date
  isActive: boolean; // Can be toggled
  applicableTo: "all" | "new_users" | "specific_restaurants";
  restaurantIds?: string[]; // If specific_restaurants
}
```

### Platform Settings

```typescript
interface PlatformSettings {
  defaultCommissionRate: number; // Default restaurant commission (%)
  baseDeliveryFee: number; // Base delivery fee
  deliveryFeePerKm: number; // Additional fee per km
  minOrderAmount: number; // Platform minimum order
  maxDeliveryRadius: number; // Maximum delivery distance (km)
  driverPayoutPercentage: number; // Driver's cut of delivery fee
  taxRate: number; // Tax percentage
  serviceFee: number; // Platform service fee
  supportEmail: string;
  supportPhone: string;
}
```

### Admin Activity Log

Track all admin actions:

```typescript
interface ActivityLog {
  id: string;
  adminId: string;
  adminName: string;
  action: string; // 'approve_restaurant', 'ban_user', etc.
  targetType: string; // 'restaurant', 'user', 'order'
  targetId: string;
  details: Record<string, any>;
  createdAt: string;
}
```

### Using Admin Dashboard Components

```typescript
"use client";
import {
  useGetDashboardStatsQuery,
  useGetPendingRestaurantsQuery,
} from "@/lib/store/api/adminApi";
import { useAppDispatch, useAppSelector } from "@/lib/store/hooks";
import { setDateRange, selectFilters } from "@/lib/store/adminSlice";

export function AdminDashboard() {
  const dispatch = useAppDispatch();
  const filters = useAppSelector(selectFilters);

  const { data: stats, isLoading: statsLoading } = useGetDashboardStatsQuery({
    dateRange: filters.dateRange,
  });

  const { data: pendingRestaurants } = useGetPendingRestaurantsQuery();

  return (
    <div className="p-6">
      {/* Date range selector */}
      <div className="flex gap-2 mb-6">
        {["today", "week", "month", "year"].map((range) => (
          <button
            key={range}
            onClick={() => dispatch(setDateRange(range))}
            className={filters.dateRange === range ? "bg-primary" : "bg-muted"}
          >
            {range}
          </button>
        ))}
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        <StatsCard title="Today's Revenue" value={stats?.revenueToday} />
        <StatsCard title="Today's Orders" value={stats?.ordersToday} />
        <StatsCard
          title="Pending Approvals"
          value={stats?.pendingRestaurants}
          alert
        />
        <StatsCard title="Open Disputes" value={stats?.openDisputes} alert />
      </div>

      {/* Pending restaurants */}
      {pendingRestaurants?.length > 0 && (
        <section>
          <h2>Pending Restaurant Approvals</h2>
          {pendingRestaurants.map((restaurant) => (
            <RestaurantApprovalCard
              key={restaurant.id}
              restaurant={restaurant}
            />
          ))}
        </section>
      )}
    </div>
  );
}
```

### Restaurant Approval Component

```typescript
"use client";
import {
  useApproveRestaurantMutation,
  useRejectRestaurantMutation,
} from "@/lib/store/api/adminApi";

export function RestaurantApprovalCard({
  restaurant,
}: {
  restaurant: Restaurant;
}) {
  const [approve, { isLoading: approving }] = useApproveRestaurantMutation();
  const [reject, { isLoading: rejecting }] = useRejectRestaurantMutation();
  const [commissionRate, setCommissionRate] = useState(15);
  const [rejectReason, setRejectReason] = useState("");

  const handleApprove = async () => {
    try {
      await approve({ id: restaurant.id, commissionRate }).unwrap();
      toast.success(`${restaurant.name} approved!`);
    } catch (error) {
      toast.error("Failed to approve restaurant");
    }
  };

  const handleReject = async () => {
    if (!rejectReason) {
      toast.error("Please provide a rejection reason");
      return;
    }
    try {
      await reject({ id: restaurant.id, reason: rejectReason }).unwrap();
      toast.success("Restaurant rejected");
    } catch (error) {
      toast.error("Failed to reject restaurant");
    }
  };

  return (
    <div className="border rounded-lg p-4">
      <h3>{restaurant.name}</h3>
      <p>{restaurant.description}</p>
      <p>
        Owner: {restaurant.owner?.name} ({restaurant.owner?.email})
      </p>
      <p>Address: {restaurant.address}</p>

      <div className="flex gap-4 mt-4">
        <div>
          <label>Commission Rate (%)</label>
          <input
            type="number"
            value={commissionRate}
            onChange={(e) => setCommissionRate(Number(e.target.value))}
          />
        </div>
        <button onClick={handleApprove} disabled={approving}>
          {approving ? "Approving..." : "Approve"}
        </button>
      </div>

      <div className="mt-4">
        <textarea
          placeholder="Rejection reason..."
          value={rejectReason}
          onChange={(e) => setRejectReason(e.target.value)}
        />
        <button
          onClick={handleReject}
          disabled={rejecting}
          className="text-red-500"
        >
          {rejecting ? "Rejecting..." : "Reject"}
        </button>
      </div>
    </div>
  );
}
```

### Updated Store Configuration

```typescript
// lib/store/store.ts
import { configureStore, combineReducers } from "@reduxjs/toolkit";
import { persistStore, persistReducer } from "redux-persist";
import storage from "redux-persist/lib/storage";
import { setupListeners } from "@reduxjs/toolkit/query";
import { baseApi } from "./api/baseApi";
import cartReducer from "./cartSlice";
import userReducer from "./userSlice";
import orderReducer from "./orderSlice";
import restaurantReducer from "./restaurantSlice";
import adminReducer from "./adminSlice";

const persistConfig = {
  key: "root",
  storage,
  whitelist: ["cart", "user", "admin"], // Persist cart, user, and admin filters
  blacklist: [baseApi.reducerPath], // Don't persist API cache
};

const rootReducer = combineReducers({
  cart: cartReducer,
  user: userReducer,
  order: orderReducer,
  restaurant: restaurantReducer,
  admin: adminReducer,
  [baseApi.reducerPath]: baseApi.reducer,
});

const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ["persist/PERSIST", "persist/REHYDRATE"],
      },
    }).concat(baseApi.middleware),
});

// Enable refetchOnFocus/refetchOnReconnect
setupListeners(store.dispatch);

export const persistor = persistStore(store);
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
```

### Using RTK Query in Components

```typescript
"use client";
import { useGetNearbyRestaurantsQuery } from "@/lib/store/api/restaurantsApi";
import { useAppSelector } from "@/lib/store/hooks";
import { selectCurrentAddress } from "@/lib/store/userSlice";

export function RestaurantList() {
  const currentAddress = useAppSelector(selectCurrentAddress);

  const {
    data: restaurants,
    isLoading,
    isError,
    refetch,
  } = useGetNearbyRestaurantsQuery(
    {
      lat: currentAddress?.coordinates.lat ?? 0,
      lng: currentAddress?.coordinates.lng ?? 0,
    },
    { skip: !currentAddress } // Skip query if no address selected
  );

  if (isLoading) return <RestaurantSkeleton />;
  if (isError) return <ErrorState onRetry={refetch} />;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {restaurants?.map((restaurant) => (
        <RestaurantCard key={restaurant.id} restaurant={restaurant} />
      ))}
    </div>
  );
}
```

### Optimistic Updates with RTK Query

```typescript
// Example: Toggle menu item availability with instant UI feedback
"use client";
import { useToggleItemAvailabilityMutation } from "@/lib/store/api/menuApi";

export function MenuItemToggle({ item }: { item: MenuItem }) {
  const [toggleAvailability, { isLoading }] =
    useToggleItemAvailabilityMutation();

  const handleToggle = async () => {
    try {
      await toggleAvailability({
        id: item.id,
        isAvailable: !item.is_available,
      }).unwrap();
      toast.success(item.is_available ? "Item hidden" : "Item visible");
    } catch (error) {
      toast.error("Failed to update item");
    }
  };

  return (
    <Switch
      checked={item.is_available}
      onCheckedChange={handleToggle}
      disabled={isLoading}
    />
  );
}
```

### Polling & Real-time with RTK Query

````typescript
// Poll for new orders every 30 seconds (restaurant dashboard)
const { data: orders } = useGetRestaurantOrdersQuery(
  { restaurantId, status: 'pending' },
  { pollingInterval: 30000 }
)

// Combine with Supabase Realtime for instant updates
useEffect(() => {
  const channel = supabase
    .channel('new-orders')
    .on('postgres_changes',
      { event: 'INSERT', schema: 'public', table: 'orders', filter: `restaurant_id=eq.${restaurantId}` },
      () => {
        // Invalidate RTK Query cache to refetch
        dispatch(ordersApi.util.invalidateTags(['Order']))
      }
    )
    .subscribe()

  return () => { supabase.removeChannel(channel) }
}, [restaurantId])

### Redux Provider Setup

```typescript
// app/providers.tsx
'use client'
import { Provider } from 'react-redux'
import { PersistGate } from 'redux-persist/integration/react'
import { store, persistor } from '@/lib/store/store'

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        {children}
      </PersistGate>
    </Provider>
  )
}
````

### Using Redux in Components

```typescript
'use client'
import { useAppDispatch, useAppSelector } from '@/lib/store/hooks'
import { addItem, selectSubtotal } from '@/lib/store/cartSlice'

export function MenuItemCard({ item }: { item: MenuItem }) {
  const dispatch = useAppDispatch()
  const subtotal = useAppSelector(selectSubtotal)

  const handleAddToCart = () => {
    dispatch(addItem({ item, quantity: 1 }))
  }

  return (
    // ... component JSX
  )
}
```

**Important:** When adding items from a different restaurant, prompt user to clear cart first.

### Payment Flow (Stripe)

1. Customer reaches checkout → Create PaymentIntent on server
2. Display Stripe Elements (card input)
3. Confirm payment client-side
4. Webhook receives `payment_intent.succeeded`
5. Create order record, notify restaurant via Realtime

```typescript
// app/api/webhooks/stripe/route.ts
export async function POST(req: Request) {
  const body = await req.text();
  const sig = req.headers.get("stripe-signature")!;

  const event = stripe.webhooks.constructEvent(body, sig, WEBHOOK_SECRET);

  if (event.type === "payment_intent.succeeded") {
    const paymentIntent = event.data.object;
    const { orderId } = paymentIntent.metadata;

    await supabase
      .from("orders")
      .update({ status: "pending", paid: true })
      .eq("id", orderId);
  }

  return NextResponse.json({ received: true });
}
```

### Location & Delivery Zone

Restaurants define `delivery_radius_km`. Search filters restaurants by distance:

```typescript
// Use PostGIS extension in Supabase
const { data: restaurants } = await supabase.rpc("nearby_restaurants", {
  lat: userLat,
  lng: userLng,
  radius_km: 10,
});
```

SQL function (create in Supabase dashboard):

```sql
CREATE OR REPLACE FUNCTION nearby_restaurants(lat float, lng float, radius_km float)
RETURNS SETOF restaurants AS $$
  SELECT *
  FROM restaurants
  WHERE is_active = true
    AND ST_DWithin(
      coordinates::geography,
      ST_MakePoint(lng, lat)::geography,
      radius_km * 1000
    )
  ORDER BY coordinates <-> ST_MakePoint(lng, lat)
$$ LANGUAGE sql;
```

## Key Conventions

- **'use client'** only where needed (interactivity, hooks, browser APIs)
- **Server Components** for data fetching and auth checks
- **Route groups** `(customer)`, `(restaurant)`, `(driver)`, `(admin)` for layout/role separation
- **Cart state** uses Redux Toolkit with redux-persist for localStorage persistence
- **Global state** managed via Redux slices (cart, user, order, restaurant)
- **API data fetching** uses RTK Query with automatic caching, refetching, and optimistic updates
- **Cache invalidation** via RTK Query tags + Supabase Realtime for instant updates
- **Toast notifications** via `sonner` (`toast.success()`, `toast.error()`)
- **Animations** use Framer Motion's `motion` components with `AnimatePresence`
- **Currency formatting** always use `formatCurrency()` from `lib/utils.ts`
- **Optimistic updates** for cart operations, order status changes
- **Image optimization** use Next.js `<Image>` component with R2 URLs

## Auth Flow

### Customer

1. User visits `/login` → Google OAuth, Magic Link, or Phone OTP
2. Supabase redirects to `/auth/callback` → exchanges code for session
3. Profile created automatically with `role: 'customer'`

### Restaurant Owner

1. Same auth flow, but must request restaurant role
2. Admin approves and creates restaurant record linked to profile
3. Middleware checks `role` and `restaurant_id` for `/restaurant/*` routes

### Driver

1. Separate driver signup flow with vehicle info
2. Admin approves driver application
3. Profile updated with `role: 'driver'`

### Admin

1. Admins are manually assigned via database or super-admin
2. First admin created during platform setup
3. Existing admins can promote users to admin role
4. Admin actions are logged to `activity_logs` table

## Role-Based Middleware

```typescript
// lib/supabase/middleware.ts
const roleRoutes = {
  "/restaurant": ["restaurant_owner", "admin"],
  "/driver": ["driver", "admin"],
  "/admin": ["admin"],
};

// Check user role against route requirements
```

## Cuisine Types

Defined in `lib/constants.ts`:

```typescript
export const CUISINE_TYPES = [
  "american",
  "chinese",
  "indian",
  "italian",
  "japanese",
  "korean",
  "mexican",
  "thai",
  "vietnamese",
  "mediterranean",
  "fast_food",
  "pizza",
  "burgers",
  "sushi",
  "healthy",
  "desserts",
  "coffee",
  "bakery",
] as const;
```

## File Uploads

Configure R2 env vars for restaurant logos and menu item images:

```typescript
// app/api/upload/route.ts
// Accepts: image/jpeg, image/png, image/webp
// Max size: 5MB
// Returns: { url: string }
```

## Environment Variables

```bash
# Supabase
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=

# Stripe
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=
STRIPE_SECRET_KEY=
STRIPE_WEBHOOK_SECRET=

# Google Maps
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=
GOOGLE_MAPS_SERVER_KEY=

# R2 Storage
R2_ACCOUNT_ID=
R2_ACCESS_KEY_ID=
R2_SECRET_ACCESS_KEY=
R2_BUCKET_NAME=
R2_PUBLIC_URL=
```

## Commands

```bash
npm run dev      # Development server (localhost:3000)
npm run build    # Production build
npm run lint     # ESLint
npm run db:types # Regenerate database.types.ts from Supabase
```

## Required Packages

```bash
# Redux & State Management
npm install @reduxjs/toolkit react-redux redux-persist

# UI & Styling
npm install tailwindcss @tailwindcss/forms clsx tailwind-merge
npm install framer-motion sonner lucide-react
npx shadcn@latest init

# Supabase
npm install @supabase/supabase-js @supabase/ssr

# Payments
npm install @stripe/stripe-js @stripe/react-stripe-js stripe

# Maps
npm install @react-google-maps/api

# Utilities
npm install zod date-fns
```

## Adding New Features

### New Cuisine Type

1. Add to `CUISINE_TYPES` in `lib/constants.ts`
2. Add icon mapping in `lib/cuisine-icons.ts`
3. Update `CategoryFilter` component if needed

### New Order Status

1. Add to `ORDER_STATUS` in `lib/constants.ts`
2. Update `StatusBadge` component colors
3. Add handling in restaurant and driver dashboards
4. Update order flow documentation

### New Payment Method

1. Add Stripe payment method type in checkout
2. Update PaymentIntent creation
3. Add UI in `CheckoutForm` component

### New RTK Query Endpoint

1. Create endpoint in appropriate API file (`lib/store/api/`)
2. Add appropriate `providesTags` for caching
3. Add `invalidatesTags` for mutations
4. Export generated hook
5. Use hook in component with proper loading/error states

### New Redux Slice

1. Create slice file in `lib/store/`
2. Define initial state interface
3. Create slice with `createSlice()`
4. Add to `rootReducer` in `store.ts`
5. Add to `whitelist` in `persistConfig` if persistence needed
6. Export actions and selectors

### New Admin Feature

1. Add route in `app/(admin)/`
2. Create component in `components/admin/`
3. Add API endpoint in `lib/store/api/adminApi.ts`
4. Add appropriate cache tags
5. Log admin actions to `activity_logs`
6. Add to admin sidebar navigation

### New Dispute Reason

1. Add to `DISPUTE_REASONS` in `lib/constants.ts`
2. Update dispute form dropdown
3. Add handling in resolution workflow

### New Platform Setting

1. Add to `PlatformSettings` interface
2. Add migration for `platform_settings` table
3. Add UI in admin settings page
4. Apply setting where needed in codebase
