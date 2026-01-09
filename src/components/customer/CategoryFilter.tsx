"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { CUISINE_TYPES, CUISINE_CONFIG, type CuisineType } from "@/lib/constants";

interface CategoryFilterProps {
  selectedCategory: CuisineType | null;
  onSelect: (category: CuisineType | null) => void;
  className?: string;
}

export function CategoryFilter({
  selectedCategory,
  onSelect,
  className,
}: CategoryFilterProps) {
  return (
    <div className={cn("w-full", className)}>
      <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
        {/* All Categories */}
        <button
          onClick={() => onSelect(null)}
          className={cn(
            "flex flex-col items-center gap-2 px-4 py-3 rounded-xl transition-all duration-200 shrink-0",
            selectedCategory === null
              ? "bg-primary text-primary-foreground shadow-md"
              : "bg-secondary hover:bg-secondary/80 text-secondary-foreground"
          )}
        >
          <span className="text-2xl">🍽️</span>
          <span className="text-xs font-medium whitespace-nowrap">All</span>
        </button>

        {/* Category Buttons */}
        {CUISINE_TYPES.map((type) => {
          const config = CUISINE_CONFIG[type];
          return (
            <button
              key={type}
              onClick={() => onSelect(type)}
              className={cn(
                "flex flex-col items-center gap-2 px-4 py-3 rounded-xl transition-all duration-200 shrink-0",
                selectedCategory === type
                  ? "bg-primary text-primary-foreground shadow-md"
                  : "bg-secondary hover:bg-secondary/80 text-secondary-foreground"
              )}
            >
              <span className="text-2xl">{config.emoji}</span>
              <span className="text-xs font-medium whitespace-nowrap">
                {config.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

// Compact version for mobile
export function CategoryFilterCompact({
  selectedCategory,
  onSelect,
  className,
}: CategoryFilterProps) {
  return (
    <div className={cn("w-full", className)}>
      <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
        <button
          onClick={() => onSelect(null)}
          className={cn(
            "flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium transition-all duration-200 shrink-0",
            selectedCategory === null
              ? "bg-primary text-primary-foreground"
              : "bg-secondary hover:bg-secondary/80 text-secondary-foreground"
          )}
        >
          All
        </button>

        {CUISINE_TYPES.map((type) => {
          const config = CUISINE_CONFIG[type];
          return (
            <button
              key={type}
              onClick={() => onSelect(type)}
              className={cn(
                "flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium transition-all duration-200 shrink-0",
                selectedCategory === type
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary hover:bg-secondary/80 text-secondary-foreground"
              )}
            >
              <span>{config.emoji}</span>
              <span>{config.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
