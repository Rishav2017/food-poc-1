import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { DELIVERY_FEE_CONFIG, ORDER_STATUS, type OrderStatus } from "./constants";

// Tailwind class merger
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// Currency formatting (USD)
export function formatCurrency(cents: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(cents / 100);
}

// Format price from dollars (for display)
export function formatPrice(dollars: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(dollars);
}

// Calculate delivery fee based on distance
export function calculateDeliveryFee(distanceKm: number): number {
  const { BASE_FEE, PER_KM_RATE, MAX_DISTANCE_KM } = DELIVERY_FEE_CONFIG;

  if (distanceKm > MAX_DISTANCE_KM) {
    return -1; // Out of delivery range
  }

  return BASE_FEE + distanceKm * PER_KM_RATE;
}

// Format distance
export function formatDistance(km: number): string {
  if (km < 1) {
    return `${Math.round(km * 1000)}m`;
  }
  return `${km.toFixed(1)}km`;
}

// Format duration (minutes)
export function formatDuration(minutes: number): string {
  if (minutes < 60) {
    return `${minutes} min`;
  }
  const hours = Math.floor(minutes / 60);
  const remainingMinutes = minutes % 60;
  if (remainingMinutes === 0) {
    return `${hours}h`;
  }
  return `${hours}h ${remainingMinutes}min`;
}

// Format estimated time range
export function formatTimeRange(minMinutes: number, maxMinutes: number): string {
  return `${minMinutes}-${maxMinutes} min`;
}

// Format date
export function formatDate(date: string | Date): string {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date(date));
}

// Format time
export function formatTime(date: string | Date): string {
  return new Intl.DateTimeFormat("en-US", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  }).format(new Date(date));
}

// Format date and time
export function formatDateTime(date: string | Date): string {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  }).format(new Date(date));
}

// Format relative time (e.g., "5 minutes ago")
export function formatRelativeTime(date: string | Date): string {
  const now = new Date();
  const then = new Date(date);
  const diffInSeconds = Math.floor((now.getTime() - then.getTime()) / 1000);

  if (diffInSeconds < 60) {
    return "Just now";
  }

  const diffInMinutes = Math.floor(diffInSeconds / 60);
  if (diffInMinutes < 60) {
    return `${diffInMinutes} min ago`;
  }

  const diffInHours = Math.floor(diffInMinutes / 60);
  if (diffInHours < 24) {
    return `${diffInHours}h ago`;
  }

  const diffInDays = Math.floor(diffInHours / 24);
  if (diffInDays < 7) {
    return `${diffInDays}d ago`;
  }

  return formatDate(date);
}

// Format phone number (US)
export function formatPhoneNumber(phone: string): string {
  const cleaned = phone.replace(/\D/g, "");
  if (cleaned.length === 10) {
    return `(${cleaned.slice(0, 3)}) ${cleaned.slice(3, 6)}-${cleaned.slice(6)}`;
  }
  if (cleaned.length === 11 && cleaned.startsWith("1")) {
    return `+1 (${cleaned.slice(1, 4)}) ${cleaned.slice(4, 7)}-${cleaned.slice(7)}`;
  }
  return phone;
}

// Validate phone number
export function isValidPhoneNumber(phone: string): boolean {
  const cleaned = phone.replace(/\D/g, "");
  return cleaned.length === 10 || (cleaned.length === 11 && cleaned.startsWith("1"));
}

// Get order status display info
export function getOrderStatusInfo(status: OrderStatus): {
  label: string;
  color: string;
  bgColor: string;
} {
  const statusMap: Record<OrderStatus, { label: string; color: string; bgColor: string }> = {
    [ORDER_STATUS.PENDING]: {
      label: "Pending",
      color: "text-yellow-700",
      bgColor: "bg-yellow-100",
    },
    [ORDER_STATUS.ACCEPTED]: {
      label: "Accepted",
      color: "text-blue-700",
      bgColor: "bg-blue-100",
    },
    [ORDER_STATUS.PREPARING]: {
      label: "Preparing",
      color: "text-orange-700",
      bgColor: "bg-orange-100",
    },
    [ORDER_STATUS.READY_FOR_PICKUP]: {
      label: "Ready for Pickup",
      color: "text-purple-700",
      bgColor: "bg-purple-100",
    },
    [ORDER_STATUS.PICKED_UP]: {
      label: "On the Way",
      color: "text-indigo-700",
      bgColor: "bg-indigo-100",
    },
    [ORDER_STATUS.DELIVERED]: {
      label: "Delivered",
      color: "text-green-700",
      bgColor: "bg-green-100",
    },
    [ORDER_STATUS.CANCELLED]: {
      label: "Cancelled",
      color: "text-gray-700",
      bgColor: "bg-gray-100",
    },
    [ORDER_STATUS.REJECTED]: {
      label: "Rejected",
      color: "text-red-700",
      bgColor: "bg-red-100",
    },
  };

  return statusMap[status] || { label: status, color: "text-gray-700", bgColor: "bg-gray-100" };
}

// Generate slug from text
export function generateSlug(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

// Truncate text
export function truncate(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength - 3) + "...";
}

// Calculate rating average
export function calculateAverageRating(ratings: number[]): number {
  if (ratings.length === 0) return 0;
  const sum = ratings.reduce((a, b) => a + b, 0);
  return Math.round((sum / ratings.length) * 10) / 10;
}

// Get initials from name
export function getInitials(name: string): string {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
}

// Debounce function
export function debounce<T extends (...args: unknown[]) => unknown>(
  fn: T,
  delay: number
): (...args: Parameters<T>) => void {
  let timeoutId: NodeJS.Timeout;
  return (...args: Parameters<T>) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => fn(...args), delay);
  };
}

// Calculate Haversine distance between two coordinates (in km)
export function calculateDistance(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
): number {
  const R = 6371; // Earth's radius in km
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

function toRad(deg: number): number {
  return deg * (Math.PI / 180);
}
