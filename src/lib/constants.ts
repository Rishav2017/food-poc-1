// Order Status Flow
export const ORDER_STATUS = {
  PENDING: "pending",
  ACCEPTED: "accepted",
  PREPARING: "preparing",
  READY_FOR_PICKUP: "ready",
  PICKED_UP: "picked_up",
  DELIVERED: "delivered",
  CANCELLED: "cancelled",
  REJECTED: "rejected",
} as const;

export type OrderStatus = (typeof ORDER_STATUS)[keyof typeof ORDER_STATUS];

// User Roles
export const USER_ROLES = {
  CUSTOMER: "customer",
  RESTAURANT_OWNER: "restaurant_owner",
  DRIVER: "driver",
  ADMIN: "admin",
} as const;

export type UserRole = (typeof USER_ROLES)[keyof typeof USER_ROLES];

// Cuisine Types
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

export type CuisineType = (typeof CUISINE_TYPES)[number];

// Cuisine Display Names & Icons
export const CUISINE_CONFIG: Record<
  CuisineType,
  { label: string; emoji: string }
> = {
  american: { label: "American", emoji: "🍔" },
  chinese: { label: "Chinese", emoji: "🥡" },
  indian: { label: "Indian", emoji: "🍛" },
  italian: { label: "Italian", emoji: "🍝" },
  japanese: { label: "Japanese", emoji: "🍱" },
  korean: { label: "Korean", emoji: "🍜" },
  mexican: { label: "Mexican", emoji: "🌮" },
  thai: { label: "Thai", emoji: "🍲" },
  vietnamese: { label: "Vietnamese", emoji: "🍜" },
  mediterranean: { label: "Mediterranean", emoji: "🥙" },
  fast_food: { label: "Fast Food", emoji: "🍟" },
  pizza: { label: "Pizza", emoji: "🍕" },
  burgers: { label: "Burgers", emoji: "🍔" },
  sushi: { label: "Sushi", emoji: "🍣" },
  healthy: { label: "Healthy", emoji: "🥗" },
  desserts: { label: "Desserts", emoji: "🍰" },
  coffee: { label: "Coffee", emoji: "☕" },
  bakery: { label: "Bakery", emoji: "🥐" },
};

// Prep Time Categories
export const PREP_TIME_CATEGORIES = {
  FAST_FOOD: "fast_food",
  CASUAL: "casual",
  FINE_DINING: "fine_dining",
} as const;

export type PrepTimeCategory =
  (typeof PREP_TIME_CATEGORIES)[keyof typeof PREP_TIME_CATEGORIES];

export const PREP_TIME_ESTIMATES: Record<PrepTimeCategory, { min: number; max: number }> = {
  fast_food: { min: 10, max: 15 },
  casual: { min: 20, max: 30 },
  fine_dining: { min: 40, max: 50 },
};

// Vehicle Types
export const VEHICLE_TYPES = {
  CAR: "car",
  BIKE: "bike",
  SCOOTER: "scooter",
} as const;

export type VehicleType = (typeof VEHICLE_TYPES)[keyof typeof VEHICLE_TYPES];

// Address Labels
export const ADDRESS_LABELS = {
  HOME: "home",
  WORK: "work",
  OTHER: "other",
} as const;

export type AddressLabel = (typeof ADDRESS_LABELS)[keyof typeof ADDRESS_LABELS];

// Restaurant Status
export const RESTAURANT_STATUS = {
  PENDING: "pending",
  ACTIVE: "active",
  REJECTED: "rejected",
  SUSPENDED: "suspended",
} as const;

export type RestaurantStatus =
  (typeof RESTAURANT_STATUS)[keyof typeof RESTAURANT_STATUS];

// Verification Tiers
export const VERIFICATION_TIERS = {
  BASIC: "basic",
  ENHANCED: "enhanced",
} as const;

export type VerificationTier =
  (typeof VERIFICATION_TIERS)[keyof typeof VERIFICATION_TIERS];

// Dispute Status
export const DISPUTE_STATUS = {
  OPEN: "open",
  INVESTIGATING: "investigating",
  RESOLVED: "resolved",
  REJECTED: "rejected",
} as const;

export type DisputeStatus =
  (typeof DISPUTE_STATUS)[keyof typeof DISPUTE_STATUS];

// Promo Code Types
export const PROMO_DISCOUNT_TYPES = {
  PERCENTAGE: "percentage",
  FIXED: "fixed",
} as const;

export type PromoDiscountType =
  (typeof PROMO_DISCOUNT_TYPES)[keyof typeof PROMO_DISCOUNT_TYPES];

// Common Allergens
export const ALLERGENS = [
  "nuts",
  "peanuts",
  "dairy",
  "gluten",
  "soy",
  "shellfish",
  "fish",
  "eggs",
  "sesame",
] as const;

export type Allergen = (typeof ALLERGENS)[number];

// Delivery Fee Configuration
export const DELIVERY_FEE_CONFIG = {
  BASE_FEE: 1.99,
  PER_KM_RATE: 0.5,
  MAX_DISTANCE_KM: 15,
};

// Platform Commission (percentage)
export const PLATFORM_COMMISSION = 18; // 18%

// Refund Authority Limits (in USD)
export const REFUND_LIMITS = {
  SUPPORT_AGENT: 25,
  SENIOR_SUPPORT: 100,
  ADMIN: Infinity,
};

// Driver Auto-Reassign Threshold (in minutes)
export const DRIVER_REASSIGN_THRESHOLD_MINUTES = 10;

// GPS Update Interval (in milliseconds)
export const GPS_UPDATE_INTERVAL = 5000; // 5 seconds

// Re-engagement Notification Threshold (in days)
export const REENGAGEMENT_DAYS = 7;
