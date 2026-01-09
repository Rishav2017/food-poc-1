"use client";

import { useState, useEffect, useCallback } from "react";
import {
  restaurantsApi,
  ordersApi,
  profilesApi,
  driversApi,
  menuApi,
  reviewsApi,
  promoCodesApi,
  addressesApi,
  adminApi,
  disputesApi,
  Restaurant,
  RestaurantWithMenu,
  Order,
  Profile,
  Driver,
  MenuCategory,
  MenuItem,
  Review,
  PromoCode,
  Address,
  DashboardStats,
  ActivityLog,
  Dispute,
} from "@/lib/api";

// Generic hook for API calls
function useApiCall<T>(
  fetcher: () => Promise<{ data?: T; error?: string }>,
  dependencies: unknown[] = []
) {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetch = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await fetcher();
      if (result.error) {
        setError(result.error);
        setData(null);
      } else if (result.data !== undefined) {
        setData(result.data);
      }
    } catch (err: any) {
      setError(err.message || "An error occurred");
      setData(null);
    } finally {
      setLoading(false);
    }
  }, dependencies);

  useEffect(() => {
    fetch();
  }, [fetch]);

  return { data, loading, error, refetch: fetch };
}

// Restaurants hooks
export function useRestaurants(params?: {
  cuisine?: string;
  search?: string;
  limit?: number;
}) {
  const result = useApiCall(
    () => restaurantsApi.getAll(params),
    [params?.cuisine, params?.search, params?.limit]
  );
  return {
    restaurants: (result.data as { restaurants: Restaurant[] })?.restaurants || [],
    loading: result.loading,
    error: result.error,
    refetch: result.refetch,
  };
}

export function useRestaurant(slug: string) {
  const result = useApiCall(
    () => restaurantsApi.getBySlug(slug),
    [slug]
  );
  return {
    restaurant: (result.data as { restaurant: RestaurantWithMenu })?.restaurant || null,
    loading: result.loading,
    error: result.error,
    refetch: result.refetch,
  };
}

// Orders hooks
export function useOrders(params?: {
  customer_id?: string;
  restaurant_id?: string;
  driver_id?: string;
  status?: string;
  limit?: number;
}) {
  const result = useApiCall(
    () => ordersApi.getAll(params),
    [params?.customer_id, params?.restaurant_id, params?.driver_id, params?.status, params?.limit]
  );
  return {
    orders: (result.data as { orders: Order[] })?.orders || [],
    loading: result.loading,
    error: result.error,
    refetch: result.refetch,
  };
}

export function useOrder(id: string) {
  const result = useApiCall(
    () => ordersApi.getById(id),
    [id]
  );
  return {
    order: (result.data as { order: Order })?.order || null,
    loading: result.loading,
    error: result.error,
    refetch: result.refetch,
  };
}

// Profiles hooks
export function useProfiles(params?: {
  role?: string;
  search?: string;
  limit?: number;
}) {
  const result = useApiCall(
    () => profilesApi.getAll(params),
    [params?.role, params?.search, params?.limit]
  );
  return {
    profiles: (result.data as { profiles: Profile[]; total: number })?.profiles || [],
    total: (result.data as { profiles: Profile[]; total: number })?.total || 0,
    loading: result.loading,
    error: result.error,
    refetch: result.refetch,
  };
}

export function useProfile(id: string) {
  const result = useApiCall(
    () => profilesApi.getById(id),
    [id]
  );
  return {
    profile: (result.data as { profile: Profile })?.profile || null,
    loading: result.loading,
    error: result.error,
    refetch: result.refetch,
  };
}

// Drivers hooks
export function useDrivers(params?: {
  status?: "verified" | "pending" | "all";
  is_online?: boolean;
  limit?: number;
}) {
  const result = useApiCall(
    () => driversApi.getAll(params),
    [params?.status, params?.is_online, params?.limit]
  );
  return {
    drivers: (result.data as { drivers: Driver[]; total: number })?.drivers || [],
    total: (result.data as { drivers: Driver[]; total: number })?.total || 0,
    loading: result.loading,
    error: result.error,
    refetch: result.refetch,
  };
}

export function useDriver(id: string) {
  const result = useApiCall(
    () => driversApi.getById(id),
    [id]
  );
  return {
    driver: (result.data as { driver: Driver })?.driver || null,
    loading: result.loading,
    error: result.error,
    refetch: result.refetch,
  };
}

// Menu hooks
export function useMenuCategories(restaurantId: string) {
  const result = useApiCall(
    () => menuApi.getCategories(restaurantId),
    [restaurantId]
  );
  return {
    categories: (result.data as { categories: MenuCategory[] })?.categories || [],
    loading: result.loading,
    error: result.error,
    refetch: result.refetch,
  };
}

export function useMenuItems(params?: {
  restaurant_id?: string;
  category_id?: string;
  is_available?: boolean;
}) {
  const result = useApiCall(
    () => menuApi.getItems(params),
    [params?.restaurant_id, params?.category_id, params?.is_available]
  );
  return {
    items: (result.data as { items: MenuItem[] })?.items || [],
    loading: result.loading,
    error: result.error,
    refetch: result.refetch,
  };
}

// Reviews hooks
export function useReviews(params?: {
  restaurant_id?: string;
  customer_id?: string;
  limit?: number;
}) {
  const result = useApiCall(
    () => reviewsApi.getAll(params),
    [params?.restaurant_id, params?.customer_id, params?.limit]
  );
  return {
    reviews: (result.data as { reviews: Review[] })?.reviews || [],
    loading: result.loading,
    error: result.error,
    refetch: result.refetch,
  };
}

// Promo codes hooks
export function usePromoCodes(params?: { is_active?: boolean }) {
  const result = useApiCall(
    () => promoCodesApi.getAll(params),
    [params?.is_active]
  );
  return {
    promoCodes: (result.data as { promoCodes: PromoCode[] })?.promoCodes || [],
    loading: result.loading,
    error: result.error,
    refetch: result.refetch,
  };
}

// Addresses hooks
export function useAddresses(userId: string) {
  const result = useApiCall(
    () => addressesApi.getAll(userId),
    [userId]
  );
  return {
    addresses: (result.data as { addresses: Address[] })?.addresses || [],
    loading: result.loading,
    error: result.error,
    refetch: result.refetch,
  };
}

// Admin hooks
export function useAdminStats(timeRange?: string) {
  const result = useApiCall(
    () => adminApi.getStats(timeRange),
    [timeRange]
  );
  return {
    stats: (result.data as { stats: DashboardStats })?.stats || null,
    loading: result.loading,
    error: result.error,
    refetch: result.refetch,
  };
}

export function useActivity(limit?: number) {
  const result = useApiCall(
    () => adminApi.getActivity(limit),
    [limit]
  );
  return {
    activities: (result.data as { activities: ActivityLog[] })?.activities || [],
    loading: result.loading,
    error: result.error,
    refetch: result.refetch,
  };
}

// Disputes hooks
export function useDisputes(params?: { status?: string; limit?: number }) {
  const result = useApiCall(
    () => disputesApi.getAll(params),
    [params?.status, params?.limit]
  );
  return {
    disputes: (result.data as { disputes: Dispute[] })?.disputes || [],
    loading: result.loading,
    error: result.error,
    refetch: result.refetch,
  };
}

// Mutation hooks
export function useCreateOrder() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const createOrder = async (order: Parameters<typeof ordersApi.create>[0]) => {
    setLoading(true);
    setError(null);
    const result = await ordersApi.create(order);
    setLoading(false);
    if (result.error) {
      setError(result.error);
      return null;
    }
    return (result.data as { order: Order })?.order;
  };

  return { createOrder, loading, error };
}

export function useUpdateOrderStatus() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const updateStatus = async (
    id: string,
    status: string,
    extras?: Record<string, unknown>
  ) => {
    setLoading(true);
    setError(null);
    const result = await ordersApi.updateStatus(id, status, extras);
    setLoading(false);
    if (result.error) {
      setError(result.error);
      return null;
    }
    return (result.data as { order: Order })?.order;
  };

  return { updateStatus, loading, error };
}

export function useVerifyDriver() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const verify = async (id: string) => {
    setLoading(true);
    setError(null);
    const result = await driversApi.verify(id);
    setLoading(false);
    if (result.error) {
      setError(result.error);
      return null;
    }
    return (result.data as { driver: Driver })?.driver;
  };

  return { verify, loading, error };
}

export function useValidatePromoCode() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const validate = async (code: string, orderTotal: number) => {
    setLoading(true);
    setError(null);
    const result = await promoCodesApi.validate(code, orderTotal);
    setLoading(false);
    if (result.error) {
      setError(result.error);
      return null;
    }
    return result.data as {
      valid: boolean;
      promoCode: PromoCode;
      discount: number;
    };
  };

  return { validate, loading, error };
}
