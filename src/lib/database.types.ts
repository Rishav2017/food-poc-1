import type {
  OrderStatus,
  UserRole,
  CuisineType,
  PrepTimeCategory,
  VehicleType,
  AddressLabel,
  RestaurantStatus,
  VerificationTier,
  DisputeStatus,
  PromoDiscountType,
  Allergen,
} from "./constants";

// ============================================
// BASE TYPES
// ============================================

export interface Coordinates {
  lat: number;
  lng: number;
}

export interface OperatingHours {
  [day: string]: {
    open: string; // "09:00"
    close: string; // "22:00"
    isClosed?: boolean;
  };
}

// ============================================
// PROFILE / USER
// ============================================

export interface Profile {
  id: string;
  phone: string;
  name: string | null;
  email: string | null;
  avatar_url: string | null;
  role: UserRole;
  is_banned: boolean;
  ban_reason: string | null;
  banned_at: string | null;

  // Driver specific fields
  is_verified?: boolean;
  verified_at?: string | null;
  is_online?: boolean;
  vehicle_info?: VehicleInfo | null;
  current_location?: Coordinates | null;
  driver_license_url?: string | null;
  insurance_url?: string | null;

  created_at: string;
  updated_at: string;
}

export interface VehicleInfo {
  make: string;
  model: string;
  year: number;
  color: string;
  license_plate: string;
  type?: VehicleType;
}

// ============================================
// ADDRESS
// ============================================

export interface Address {
  id: string;
  user_id: string;
  label: AddressLabel;
  street: string;
  apartment?: string | null;
  city: string;
  state: string | null;
  zip_code: string | null;
  country: string;
  coordinates: Coordinates | null;
  delivery_instructions?: string | null;
  is_default: boolean;
  created_at: string;
  updated_at: string;
}

// ============================================
// RESTAURANT
// ============================================

export interface Restaurant {
  id: string;
  owner_id: string | null;
  name: string;
  slug: string;
  description: string | null;
  logo_url: string | null;
  cover_image_url: string | null;
  cuisine_type: CuisineType;
  address: string | null;
  coordinates: Coordinates | null;
  phone: string | null;
  email: string | null;

  // Ratings
  rating: number;
  review_count: number;

  // Status
  status: RestaurantStatus;
  is_active: boolean;
  is_featured: boolean;
  is_open?: boolean; // Computed from operating_hours

  // Operating info
  operating_hours: OperatingHours;
  delivery_radius_km: number;
  minimum_order: number;
  estimated_delivery_time: string;

  // Business
  commission_rate: number;
  verification_tier: VerificationTier;

  // Approval
  rejection_reason?: string | null;
  rejected_at?: string | null;
  approved_at?: string | null;
  suspension_reason?: string | null;
  suspended_at?: string | null;

  created_at: string;
  updated_at: string;

  // Joined fields
  owner?: Profile;
  menu_categories?: MenuCategory[];
  reviews?: Review[];

  // Legacy compatibility
  zone_ids?: string[];
}

// ============================================
// MENU CATEGORY
// ============================================

export interface MenuCategory {
  id: string;
  restaurant_id: string;
  name: string;
  description: string | null;
  sort_order: number;
  is_active: boolean;
  created_at: string;
  updated_at: string;

  // Joined fields
  menu_items?: MenuItem[];
}

// ============================================
// MENU ITEM
// ============================================

export interface ModifierOption {
  id: string;
  name: string;
  price: number;
}

export interface ModifierGroup {
  id: string;
  name: string;
  required: boolean;
  min_selections: number;
  max_selections: number;
  options: ModifierOption[];
}

export interface MenuItem {
  id: string;
  restaurant_id: string;
  category_id: string | null;
  name: string;
  description: string | null;
  price: number;
  image_url: string | null;
  is_available: boolean;
  is_popular: boolean;
  options: ModifierGroup[] | Record<string, unknown>;
  nutritional_info?: Record<string, unknown> | null;
  allergens: Allergen[] | string[];
  sort_order: number;
  created_at: string;
  updated_at: string;

  // Legacy fields
  modifiers?: ModifierGroup[];
  prep_time_category?: PrepTimeCategory;
  is_vegetarian?: boolean;
  is_vegan?: boolean;
  is_gluten_free?: boolean;

  // Joined fields
  category?: MenuCategory;
}

// ============================================
// ORDER ITEM
// ============================================

export interface OrderItem {
  id?: string;
  order_id?: string;
  menu_item_id: string;
  name: string;
  description?: string | null;
  price: number;
  quantity: number;
  options?: Record<string, unknown>;
  modifiers?: {
    group_name: string;
    selections: { name: string; price: number }[];
  }[];
  special_instructions?: string | null;
  subtotal: number;
  created_at?: string;
}

// ============================================
// ORDER
// ============================================

export interface DeliveryAddress {
  street: string;
  apartment?: string;
  city: string;
  state?: string;
  zip_code?: string;
  coordinates?: Coordinates;
  delivery_instructions?: string;
}

export interface Order {
  id: string;
  customer_id: string;
  restaurant_id: string;
  driver_id: string | null;

  // Order details
  items: OrderItem[];
  special_instructions: string | null;

  // Pricing
  subtotal: number;
  delivery_fee: number;
  service_fee: number;
  tax: number;
  tip: number;
  discount: number;
  total: number;

  // Promo
  promo_code_id?: string | null;

  // Delivery
  delivery_address: DeliveryAddress;
  estimated_delivery_time: string | null;

  // Status
  status: OrderStatus;
  cancellation_reason: string | null;
  rejection_reason?: string | null;

  // Timestamps
  placed_at: string;
  accepted_at: string | null;
  preparing_at: string | null;
  ready_at: string | null;
  picked_up_at: string | null;
  delivered_at: string | null;
  cancelled_at: string | null;

  // Payment
  payment_intent_id?: string | null;
  payment_status?: string;
  paid_at?: string | null;

  created_at: string;
  updated_at: string;

  // Joined fields
  customer?: Profile;
  restaurant?: Restaurant;
  driver?: Profile;
  promo_code?: PromoCode;
}

// ============================================
// REVIEW
// ============================================

export interface Review {
  id: string;
  customer_id: string;
  restaurant_id: string;
  order_id: string | null;
  rating: number; // 1-5
  comment: string | null;
  reply?: string | null;
  replied_at?: string | null;
  is_visible: boolean;
  created_at: string;
  updated_at: string;

  // Joined fields
  customer?: Profile;
  restaurant?: Restaurant;
  order?: Order;
}

// ============================================
// PROMO CODE
// ============================================

export interface PromoCode {
  id: string;
  code: string;
  description?: string | null;
  discount_type: PromoDiscountType;
  discount_value: number;
  min_order_amount: number | null;
  max_discount?: number | null;
  max_uses: number | null;
  used_count: number;
  valid_from: string | null;
  valid_until: string | null;
  is_active: boolean;
  applicable_to?: string;
  restaurant_ids?: string[] | null;
  created_by?: string | null;
  created_at: string;
  updated_at: string;

  // Legacy
  is_stackable?: boolean;
}

export interface PromoCodeUsage {
  id: string;
  promo_code_id: string;
  user_id: string;
  order_id: string | null;
  discount_applied: number;
  used_at: string;
}

// ============================================
// DRIVER LOCATION
// ============================================

export interface DriverLocation {
  id: string;
  driver_id: string;
  location: Coordinates;
  heading?: number | null;
  speed?: number | null;
  accuracy?: number | null;
  recorded_at: string;

  // Legacy compatibility
  coordinates?: Coordinates;
  vehicle_type?: VehicleType;
  is_online?: boolean;
  updated_at?: string;
}

// ============================================
// PAYOUT
// ============================================

export interface Payout {
  id: string;
  recipient_type: "restaurant" | "driver";
  recipient_id: string;
  amount: number;
  currency: string;
  status: "pending" | "processing" | "completed" | "failed";
  payout_method?: string | null;
  reference_id?: string | null;
  period_start?: string | null;
  period_end?: string | null;
  orders_count?: number | null;
  notes?: string | null;
  processed_at?: string | null;
  created_at: string;
  updated_at: string;
}

// ============================================
// DISPUTE
// ============================================

export interface Dispute {
  id: string;
  order_id: string;
  customer_id: string;
  reason: string;
  description?: string | null;
  evidence_urls?: string[] | null;
  status: DisputeStatus;
  resolution: string | null;
  refund_amount: number | null;
  assigned_to?: string | null;
  resolved_by?: string | null;
  resolved_at: string | null;
  created_at: string;
  updated_at: string;

  // Joined fields
  order?: Order;
  customer?: Profile;
  handler?: Profile;

  // Legacy
  handled_by?: string | null;
}

// ============================================
// ACTIVITY LOG (Admin)
// ============================================

export interface ActivityLog {
  id: string;
  admin_id: string | null;
  admin_name: string | null;
  action: string;
  target_type: string | null;
  target_id: string | null;
  details: Record<string, unknown> | null;
  ip_address?: string | null;
  user_agent?: string | null;
  created_at: string;
}

// ============================================
// PLATFORM SETTINGS
// ============================================

export interface PlatformSetting {
  id: string;
  key: string;
  value: unknown;
  description?: string | null;
  updated_by?: string | null;
  updated_at: string;
}

export interface PlatformSettings {
  id?: string;
  default_commission_rate: number;
  base_delivery_fee: number;
  delivery_fee_per_km: number;
  min_order_amount: number;
  max_delivery_radius_km: number;
  driver_payout_percentage: number;
  tax_rate: number;
  service_fee: number;
  support_email: string;
  support_phone: string;
}

// ============================================
// NOTIFICATION
// ============================================

export interface Notification {
  id: string;
  user_id: string;
  title: string;
  body?: string | null;
  type?: string | null;
  data?: Record<string, unknown> | null;
  is_read: boolean;
  read_at?: string | null;
  created_at: string;
}

// ============================================
// LEGACY TYPES (for backward compatibility)
// ============================================

export interface LoyaltyPoints {
  id: string;
  user_id: string;
  points: number;
  lifetime_points: number;
  updated_at: string;
}

export interface DeliveryZone {
  id: string;
  name: string;
  city: string;
  boundaries: Coordinates[];
  is_active: boolean;
  created_at: string;
}

// ============================================
// DATABASE TYPE HELPERS
// ============================================

export type Tables = {
  profiles: Profile;
  restaurants: Restaurant;
  menu_categories: MenuCategory;
  menu_items: MenuItem;
  orders: Order;
  order_items: OrderItem;
  reviews: Review;
  addresses: Address;
  promo_codes: PromoCode;
  promo_code_usage: PromoCodeUsage;
  driver_locations: DriverLocation;
  payouts: Payout;
  disputes: Dispute;
  activity_logs: ActivityLog;
  platform_settings: PlatformSetting;
  notifications: Notification;
};

export type TableName = keyof Tables;
