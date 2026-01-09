// API utility functions for making requests to the backend

const API_BASE = "/api";

interface ApiResponse<T> {
  data?: T;
  error?: string;
}

async function fetchApi<T>(
  endpoint: string,
  options?: RequestInit
): Promise<ApiResponse<T>> {
  try {
    const response = await fetch(`${API_BASE}${endpoint}`, {
      headers: {
        "Content-Type": "application/json",
        ...options?.headers,
      },
      ...options,
    });

    const data = await response.json();

    if (!response.ok) {
      console.error("API Error:", data);
      return { error: data.error || `HTTP ${response.status}: An error occurred` };
    }

    return { data };
  } catch (error: any) {
    console.error("API Error:", error);
    return { error: error.message || "Network error" };
  }
}

// Auth API
export const authApi = {
  sendOtp: (phone: string) =>
    fetchApi<{ message: string; phone: string }>("/auth/send-otp", {
      method: "POST",
      body: JSON.stringify({ phone }),
    }),

  verifyOtp: (phone: string, otp: string) =>
    fetchApi<{
      message: string;
      user: { id: string; phone: string };
      profile: { id: string; name: string; role: string };
      session: { access_token: string };
    }>("/auth/verify-otp", {
      method: "POST",
      body: JSON.stringify({ phone, otp }),
    }),
};

// Restaurants API
export const restaurantsApi = {
  getAll: (params?: {
    cuisine?: string;
    search?: string;
    limit?: number;
    offset?: number;
  }) => {
    const searchParams = new URLSearchParams();
    if (params?.cuisine) searchParams.set("cuisine", params.cuisine);
    if (params?.search) searchParams.set("search", params.search);
    if (params?.limit) searchParams.set("limit", params.limit.toString());
    if (params?.offset) searchParams.set("offset", params.offset.toString());

    return fetchApi<{ restaurants: Restaurant[] }>(
      `/restaurants?${searchParams.toString()}`
    );
  },

  getBySlug: (slug: string) =>
    fetchApi<{ restaurant: RestaurantWithMenu }>(`/restaurants/${slug}`),
};

// Orders API
export const ordersApi = {
  getAll: (params?: {
    customer_id?: string;
    restaurant_id?: string;
    driver_id?: string;
    status?: string;
    limit?: number;
  }) => {
    const searchParams = new URLSearchParams();
    if (params?.customer_id) searchParams.set("customer_id", params.customer_id);
    if (params?.restaurant_id) searchParams.set("restaurant_id", params.restaurant_id);
    if (params?.driver_id) searchParams.set("driver_id", params.driver_id);
    if (params?.status) searchParams.set("status", params.status);
    if (params?.limit) searchParams.set("limit", params.limit.toString());

    return fetchApi<{ orders: Order[] }>(`/orders?${searchParams.toString()}`);
  },

  getById: (id: string) => fetchApi<{ order: Order }>(`/orders/${id}`),

  create: (order: CreateOrderPayload) =>
    fetchApi<{ order: Order }>("/orders", {
      method: "POST",
      body: JSON.stringify(order),
    }),

  updateStatus: (id: string, status: string, extras?: Record<string, unknown>) =>
    fetchApi<{ order: Order }>(`/orders/${id}`, {
      method: "PATCH",
      body: JSON.stringify({ status, ...extras }),
    }),
};

// Profiles API
export const profilesApi = {
  getAll: (params?: {
    role?: string;
    search?: string;
    limit?: number;
    offset?: number;
  }) => {
    const searchParams = new URLSearchParams();
    if (params?.role) searchParams.set("role", params.role);
    if (params?.search) searchParams.set("search", params.search);
    if (params?.limit) searchParams.set("limit", params.limit.toString());
    if (params?.offset) searchParams.set("offset", params.offset.toString());

    return fetchApi<{ profiles: Profile[]; total: number }>(
      `/profiles?${searchParams.toString()}`
    );
  },

  getById: (id: string) => fetchApi<{ profile: Profile }>(`/profiles/${id}`),

  update: (id: string, data: Partial<Profile>) =>
    fetchApi<{ profile: Profile }>(`/profiles/${id}`, {
      method: "PATCH",
      body: JSON.stringify(data),
    }),
};

// Drivers API
export const driversApi = {
  getAll: (params?: {
    status?: "verified" | "pending" | "all";
    is_online?: boolean;
    limit?: number;
    offset?: number;
  }) => {
    const searchParams = new URLSearchParams();
    if (params?.status) searchParams.set("status", params.status);
    if (params?.is_online !== undefined)
      searchParams.set("is_online", params.is_online.toString());
    if (params?.limit) searchParams.set("limit", params.limit.toString());
    if (params?.offset) searchParams.set("offset", params.offset.toString());

    return fetchApi<{ drivers: Driver[]; total: number }>(
      `/drivers?${searchParams.toString()}`
    );
  },

  getById: (id: string) => fetchApi<{ driver: Driver }>(`/drivers/${id}`),

  update: (id: string, data: Partial<Driver>) =>
    fetchApi<{ driver: Driver }>(`/drivers/${id}`, {
      method: "PATCH",
      body: JSON.stringify(data),
    }),

  verify: (id: string) =>
    fetchApi<{ driver: Driver }>(`/drivers/${id}`, {
      method: "PATCH",
      body: JSON.stringify({ is_verified: true }),
    }),
};

// Menu API
export const menuApi = {
  getCategories: (restaurantId: string) =>
    fetchApi<{ categories: MenuCategory[] }>(
      `/menu-categories?restaurant_id=${restaurantId}`
    ),

  createCategory: (data: { restaurant_id: string; name: string; sort_order?: number }) =>
    fetchApi<{ category: MenuCategory }>("/menu-categories", {
      method: "POST",
      body: JSON.stringify(data),
    }),

  updateCategory: (id: string, data: { name?: string; sort_order?: number }) =>
    fetchApi<{ category: MenuCategory }>(`/menu-categories/${id}`, {
      method: "PATCH",
      body: JSON.stringify(data),
    }),

  deleteCategory: (id: string) =>
    fetchApi<{ success: boolean }>(`/menu-categories/${id}`, {
      method: "DELETE",
    }),

  getItems: (params?: {
    restaurant_id?: string;
    category_id?: string;
    is_available?: boolean;
  }) => {
    const searchParams = new URLSearchParams();
    if (params?.restaurant_id) searchParams.set("restaurant_id", params.restaurant_id);
    if (params?.category_id) searchParams.set("category_id", params.category_id);
    if (params?.is_available !== undefined)
      searchParams.set("is_available", params.is_available.toString());

    return fetchApi<{ items: MenuItem[] }>(`/menu-items?${searchParams.toString()}`);
  },

  createItem: (data: CreateMenuItemPayload) =>
    fetchApi<{ item: MenuItem }>("/menu-items", {
      method: "POST",
      body: JSON.stringify(data),
    }),

  updateItem: (id: string, data: Partial<MenuItem>) =>
    fetchApi<{ item: MenuItem }>(`/menu-items/${id}`, {
      method: "PATCH",
      body: JSON.stringify(data),
    }),

  deleteItem: (id: string) =>
    fetchApi<{ success: boolean }>(`/menu-items/${id}`, {
      method: "DELETE",
    }),
};

// Reviews API
export const reviewsApi = {
  getAll: (params?: {
    restaurant_id?: string;
    customer_id?: string;
    limit?: number;
  }) => {
    const searchParams = new URLSearchParams();
    if (params?.restaurant_id) searchParams.set("restaurant_id", params.restaurant_id);
    if (params?.customer_id) searchParams.set("customer_id", params.customer_id);
    if (params?.limit) searchParams.set("limit", params.limit.toString());

    return fetchApi<{ reviews: Review[] }>(`/reviews?${searchParams.toString()}`);
  },

  create: (data: CreateReviewPayload) =>
    fetchApi<{ review: Review }>("/reviews", {
      method: "POST",
      body: JSON.stringify(data),
    }),
};

// Promo Codes API
export const promoCodesApi = {
  getAll: (params?: { is_active?: boolean }) => {
    const searchParams = new URLSearchParams();
    if (params?.is_active !== undefined)
      searchParams.set("is_active", params.is_active.toString());

    return fetchApi<{ promoCodes: PromoCode[] }>(
      `/promo-codes?${searchParams.toString()}`
    );
  },

  create: (data: CreatePromoCodePayload) =>
    fetchApi<{ promoCode: PromoCode }>("/promo-codes", {
      method: "POST",
      body: JSON.stringify(data),
    }),

  update: (id: string, data: Partial<PromoCode>) =>
    fetchApi<{ promoCode: PromoCode }>(`/promo-codes/${id}`, {
      method: "PATCH",
      body: JSON.stringify(data),
    }),

  delete: (id: string) =>
    fetchApi<{ success: boolean }>(`/promo-codes/${id}`, {
      method: "DELETE",
    }),

  validate: (code: string, orderTotal: number) =>
    fetchApi<{
      valid: boolean;
      promoCode: PromoCode;
      discount: number;
    }>("/promo-codes/validate", {
      method: "POST",
      body: JSON.stringify({ code, order_total: orderTotal }),
    }),
};

// Addresses API
export const addressesApi = {
  getAll: (userId: string) =>
    fetchApi<{ addresses: Address[] }>(`/addresses?user_id=${userId}`),

  create: (data: CreateAddressPayload) =>
    fetchApi<{ address: Address }>("/addresses", {
      method: "POST",
      body: JSON.stringify(data),
    }),

  update: (id: string, data: Partial<Address>) =>
    fetchApi<{ address: Address }>(`/addresses/${id}`, {
      method: "PATCH",
      body: JSON.stringify(data),
    }),

  delete: (id: string) =>
    fetchApi<{ success: boolean }>(`/addresses/${id}`, {
      method: "DELETE",
    }),
};

// Admin API
export const adminApi = {
  getStats: (timeRange?: string) => {
    const params = timeRange ? `?timeRange=${timeRange}` : "";
    return fetchApi<{ stats: DashboardStats }>(`/admin/stats${params}`);
  },
  getActivity: (limit?: number) => {
    const params = limit ? `?limit=${limit}` : "";
    return fetchApi<{ activities: ActivityLog[] }>(`/admin/activity${params}`);
  },
};

// Disputes API
export const disputesApi = {
  getAll: (params?: { status?: string; limit?: number }) => {
    const searchParams = new URLSearchParams();
    if (params?.status) searchParams.set("status", params.status);
    if (params?.limit) searchParams.set("limit", params.limit.toString());
    return fetchApi<{ disputes: Dispute[] }>(`/disputes?${searchParams.toString()}`);
  },
};

// Types
export interface Restaurant {
  id: string;
  name: string;
  slug: string;
  description: string;
  logo_url: string;
  cuisine_type: string;
  address: string;
  coordinates: { lat: number; lng: number };
  rating: number;
  review_count: number;
  is_active: boolean;
  is_featured: boolean;
  delivery_fee: number;
  minimum_order: number;
  estimated_delivery_time: string;
  operating_hours: Record<string, { open: string; close: string }>;
  created_at: string;
}

export interface RestaurantWithMenu extends Restaurant {
  menu_categories: MenuCategory[];
  reviews: Review[];
}

export interface MenuCategory {
  id: string;
  restaurant_id: string;
  name: string;
  sort_order: number;
  menu_items?: MenuItem[];
}

export interface MenuItem {
  id: string;
  restaurant_id: string;
  category_id: string;
  name: string;
  description: string;
  price: number;
  image_url: string;
  is_available: boolean;
  options: Record<string, unknown>;
  sort_order: number;
}

export interface Order {
  id: string;
  customer_id: string;
  restaurant_id: string;
  driver_id: string | null;
  status: string;
  items: OrderItem[];
  subtotal: number;
  delivery_fee: number;
  service_fee: number;
  tax: number;
  tip: number;
  total: number;
  delivery_address: {
    street: string;
    city: string;
    coordinates: { lat: number; lng: number };
  };
  special_instructions: string;
  placed_at: string;
  accepted_at: string | null;
  preparing_at: string | null;
  ready_at: string | null;
  picked_up_at: string | null;
  delivered_at: string | null;
  cancelled_at: string | null;
  cancellation_reason: string | null;
  restaurant?: Restaurant;
  customer?: Profile;
  driver?: Profile;
}

export interface OrderItem {
  id: string;
  menu_item_id: string;
  name: string;
  price: number;
  quantity: number;
  options?: Record<string, string>;
}

export interface Profile {
  id: string;
  name: string;
  phone: string;
  email?: string;
  avatar_url: string | null;
  role: "customer" | "restaurant_owner" | "driver" | "admin";
  is_banned: boolean;
  is_verified?: boolean;
  created_at: string;
}

export interface Driver extends Profile {
  is_online: boolean;
  is_verified: boolean;
  vehicle_info: {
    make: string;
    model: string;
    year: number;
    color: string;
    license_plate: string;
  };
  current_location: { lat: number; lng: number } | null;
  verified_at: string | null;
}

export interface Review {
  id: string;
  customer_id: string;
  restaurant_id: string;
  order_id: string | null;
  rating: number;
  comment: string;
  created_at: string;
  customer?: { id: string; name: string; avatar_url: string | null };
  restaurant?: { id: string; name: string };
}

export interface PromoCode {
  id: string;
  code: string;
  discount_type: "percentage" | "fixed";
  discount_value: number;
  min_order_amount: number | null;
  max_uses: number | null;
  used_count: number;
  valid_from: string | null;
  valid_until: string | null;
  is_active: boolean;
  created_at: string;
}

export interface Address {
  id: string;
  user_id: string;
  label: "home" | "work" | "other";
  street: string;
  city: string;
  state: string;
  zip_code: string;
  coordinates: { lat: number; lng: number };
  is_default: boolean;
}

export interface DashboardStats {
  totalOrders: number;
  totalUsers: number;
  totalRestaurants: number;
  totalDrivers: number;
  pendingRestaurants: number;
  pendingDrivers: number;
  openDisputes: number;
  totalRevenue: number;
  todayRevenue: number;
  todayOrders: number;
  revenueChange: number;
  ordersChange: number;
}

export interface ActivityLog {
  id: string;
  type: string;
  message: string;
  time: string;
  createdAt: string;
}

export interface Dispute {
  id: string;
  order_id: string;
  customer_id: string;
  reason: string;
  status: "open" | "investigating" | "resolved" | "rejected";
  resolution: string | null;
  refund_amount: number | null;
  created_at: string;
  resolved_at: string | null;
  order?: {
    id: string;
    total: number;
    customer?: { name: string; email: string; phone: string };
  };
}

// Payload types
export interface CreateOrderPayload {
  customer_id: string;
  restaurant_id: string;
  items: OrderItem[];
  subtotal: number;
  delivery_fee?: number;
  service_fee?: number;
  tax?: number;
  tip?: number;
  total: number;
  delivery_address: {
    street: string;
    city: string;
    coordinates: { lat: number; lng: number };
  };
  special_instructions?: string;
}

export interface CreateMenuItemPayload {
  restaurant_id: string;
  category_id: string;
  name: string;
  description?: string;
  price: number;
  image_url?: string;
  is_available?: boolean;
  options?: Record<string, unknown>;
  sort_order?: number;
}

export interface CreateReviewPayload {
  customer_id: string;
  restaurant_id: string;
  order_id?: string;
  rating: number;
  comment?: string;
}

export interface CreatePromoCodePayload {
  code: string;
  discount_type: "percentage" | "fixed";
  discount_value: number;
  min_order_amount?: number;
  max_uses?: number;
  valid_from?: string;
  valid_until?: string;
  is_active?: boolean;
}

export interface CreateAddressPayload {
  user_id: string;
  label?: "home" | "work" | "other";
  street: string;
  city: string;
  state?: string;
  zip_code?: string;
  coordinates?: { lat: number; lng: number };
  is_default?: boolean;
}
