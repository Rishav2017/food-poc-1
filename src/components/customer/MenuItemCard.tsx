"use client";

import Image from "next/image";
import { Plus, Leaf, AlertCircle } from "lucide-react";
import { cn, formatPrice } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import type { MenuItem } from "@/lib/database.types";
import { CUISINE_CONFIG } from "@/lib/constants";

interface MenuItemCardProps {
  item: MenuItem;
  onAddToCart: (item: MenuItem) => void;
  className?: string;
}

export function MenuItemCard({ item, onAddToCart, className }: MenuItemCardProps) {
  const hasModifiers = item.modifiers && item.modifiers.length > 0;

  return (
    <div
      className={cn(
        "group flex gap-4 p-4 rounded-xl border border-border/50 bg-card hover:border-border hover:shadow-md transition-all duration-200 cursor-pointer",
        !item.is_available && "opacity-60",
        className
      )}
      onClick={() => item.is_available && onAddToCart(item)}
    >
      {/* Content */}
      <div className="flex-1 min-w-0">
        <div className="flex items-start gap-2 mb-1">
          <h3 className="font-semibold text-foreground line-clamp-1 group-hover:text-primary transition-colors">
            {item.name}
          </h3>
          {/* Dietary badges */}
          <div className="flex gap-1 shrink-0">
            {item.is_vegetarian && (
              <span className="w-5 h-5 rounded-full bg-green-100 flex items-center justify-center" title="Vegetarian">
                <Leaf className="w-3 h-3 text-green-600" />
              </span>
            )}
            {item.is_vegan && (
              <span className="w-5 h-5 rounded-full bg-green-100 flex items-center justify-center text-[10px] font-bold text-green-600" title="Vegan">
                V
              </span>
            )}
            {item.is_gluten_free && (
              <span className="w-5 h-5 rounded-full bg-amber-100 flex items-center justify-center text-[10px] font-bold text-amber-600" title="Gluten Free">
                GF
              </span>
            )}
          </div>
        </div>

        {item.description && (
          <p className="text-sm text-muted-foreground line-clamp-2 mb-2">
            {item.description}
          </p>
        )}

        {/* Allergens warning */}
        {item.allergens && item.allergens.length > 0 && (
          <div className="flex items-center gap-1 text-xs text-amber-600 mb-2">
            <AlertCircle className="w-3 h-3" />
            <span>Contains: {item.allergens.join(", ")}</span>
          </div>
        )}

        <div className="flex items-center justify-between">
          <span className="font-semibold text-foreground">
            {formatPrice(item.price)}
          </span>
          {hasModifiers && (
            <span className="text-xs text-muted-foreground">Customizable</span>
          )}
        </div>
      </div>

      {/* Image or Add Button */}
      <div className="relative shrink-0">
        {item.image_url ? (
          <div className="relative w-24 h-24 rounded-lg overflow-hidden bg-muted">
            <Image
              src={item.image_url}
              alt={item.name}
              fill
              className="object-cover"
            />
            {item.is_available && (
              <button
                className="absolute -bottom-2 -right-2 w-8 h-8 rounded-full bg-primary text-primary-foreground shadow-lg flex items-center justify-center hover:scale-110 transition-transform"
                onClick={(e) => {
                  e.stopPropagation();
                  onAddToCart(item);
                }}
              >
                <Plus className="w-5 h-5" />
              </button>
            )}
          </div>
        ) : (
          <Button
            size="icon"
            variant="outline"
            className="w-10 h-10 rounded-full border-primary text-primary hover:bg-primary hover:text-primary-foreground"
            disabled={!item.is_available}
            onClick={(e) => {
              e.stopPropagation();
              onAddToCart(item);
            }}
          >
            <Plus className="w-5 h-5" />
          </Button>
        )}
      </div>

      {/* Unavailable overlay */}
      {!item.is_available && (
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="bg-background/90 px-3 py-1 rounded-full text-sm font-medium text-muted-foreground">
            Currently unavailable
          </span>
        </div>
      )}
    </div>
  );
}

// Skeleton for loading
export function MenuItemCardSkeleton() {
  return (
    <div className="flex gap-4 p-4 rounded-xl border border-border/50 bg-card">
      <div className="flex-1 space-y-2">
        <div className="h-5 w-2/3 bg-muted animate-pulse rounded" />
        <div className="h-4 w-full bg-muted animate-pulse rounded" />
        <div className="h-4 w-1/4 bg-muted animate-pulse rounded" />
      </div>
      <div className="w-24 h-24 bg-muted animate-pulse rounded-lg" />
    </div>
  );
}
