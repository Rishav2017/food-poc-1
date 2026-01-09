"use client";

import Image from "next/image";
import Link from "next/link";
import { Star, Clock, MapPin } from "lucide-react";
import { cn, formatPrice, formatTimeRange } from "@/lib/utils";
import type { Restaurant } from "@/lib/database.types";
import { CUISINE_CONFIG, type CuisineType } from "@/lib/constants";

interface RestaurantCardProps {
  restaurant: Restaurant;
  className?: string;
}

export function RestaurantCard({ restaurant, className }: RestaurantCardProps) {
  const cuisineInfo = CUISINE_CONFIG[restaurant.cuisine_type as CuisineType];

  // Mock delivery time based on distance (would be calculated from user location)
  const deliveryTimeMin = 20;
  const deliveryTimeMax = 35;

  return (
    <Link
      href={`/restaurant/${restaurant.slug}`}
      className={cn(
        "group block overflow-hidden rounded-2xl bg-card border border-border/50 shadow-sm transition-all duration-300 hover:shadow-lg hover:border-border hover:-translate-y-1",
        className
      )}
    >
      {/* Image Container */}
      <div className="relative aspect-[16/10] overflow-hidden bg-muted">
        {restaurant.cover_image_url ? (
          <Image
            src={restaurant.cover_image_url}
            alt={restaurant.name}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-primary/20 to-primary/5">
            <span className="text-6xl">{cuisineInfo?.emoji || "🍽️"}</span>
          </div>
        )}

        {/* Status Badge */}
        {!restaurant.is_open && (
          <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
            <span className="bg-white text-foreground px-4 py-2 rounded-full text-sm font-medium">
              Currently Closed
            </span>
          </div>
        )}

        {/* Delivery Time Badge */}
        <div className="absolute bottom-3 left-3 bg-white/95 backdrop-blur-sm px-3 py-1.5 rounded-full shadow-sm flex items-center gap-1.5">
          <Clock className="w-4 h-4 text-muted-foreground" />
          <span className="text-sm font-medium">
            {formatTimeRange(deliveryTimeMin, deliveryTimeMax)}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        {/* Name & Rating Row */}
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3 className="font-semibold text-lg text-foreground line-clamp-1 group-hover:text-primary transition-colors">
            {restaurant.name}
          </h3>
          <div className="flex items-center gap-1 bg-secondary px-2 py-1 rounded-md shrink-0">
            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
            <span className="text-sm font-medium">{restaurant.rating.toFixed(1)}</span>
          </div>
        </div>

        {/* Cuisine & Info */}
        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-3">
          <span>{cuisineInfo?.label || restaurant.cuisine_type}</span>
          <span className="text-border">•</span>
          <span>{formatPrice(restaurant.minimum_order)} min</span>
        </div>

        {/* Description */}
        {restaurant.description && (
          <p className="text-sm text-muted-foreground line-clamp-2">
            {restaurant.description}
          </p>
        )}
      </div>
    </Link>
  );
}

// Skeleton for loading state
export function RestaurantCardSkeleton() {
  return (
    <div className="overflow-hidden rounded-2xl bg-card border border-border/50">
      <div className="aspect-[16/10] bg-muted animate-pulse" />
      <div className="p-4 space-y-3">
        <div className="flex justify-between">
          <div className="h-6 w-2/3 bg-muted animate-pulse rounded" />
          <div className="h-6 w-12 bg-muted animate-pulse rounded" />
        </div>
        <div className="h-4 w-1/2 bg-muted animate-pulse rounded" />
        <div className="h-4 w-full bg-muted animate-pulse rounded" />
      </div>
    </div>
  );
}
