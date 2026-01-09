"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Search,
  SlidersHorizontal,
  X,
  MapPin,
  Star,
  Clock,
  ChevronDown,
  Filter,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn, formatPrice } from "@/lib/utils";

// Mock restaurant data
const MOCK_RESTAURANTS = [
  {
    id: "1",
    slug: "burger-palace",
    name: "Burger Palace",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800",
    cuisine: "American",
    rating: 4.8,
    reviewCount: 324,
    deliveryTime: "20-30",
    deliveryFee: 2.99,
    minOrder: 15,
    distance: 1.2,
    priceRange: "$$",
    tags: ["Burgers", "Fast Food", "American"],
    isOpen: true,
    isFeatured: true,
  },
  {
    id: "2",
    slug: "pizza-heaven",
    name: "Pizza Heaven",
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800",
    cuisine: "Italian",
    rating: 4.6,
    reviewCount: 512,
    deliveryTime: "25-35",
    deliveryFee: 1.99,
    minOrder: 20,
    distance: 0.8,
    priceRange: "$$",
    tags: ["Pizza", "Italian", "Pasta"],
    isOpen: true,
    isFeatured: false,
  },
  {
    id: "3",
    slug: "sushi-master",
    name: "Sushi Master",
    image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=800",
    cuisine: "Japanese",
    rating: 4.9,
    reviewCount: 891,
    deliveryTime: "30-45",
    deliveryFee: 3.99,
    minOrder: 25,
    distance: 2.1,
    priceRange: "$$$",
    tags: ["Sushi", "Japanese", "Seafood"],
    isOpen: true,
    isFeatured: true,
  },
  {
    id: "4",
    slug: "taco-fiesta",
    name: "Taco Fiesta",
    image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=800",
    cuisine: "Mexican",
    rating: 4.5,
    reviewCount: 267,
    deliveryTime: "15-25",
    deliveryFee: 1.49,
    minOrder: 12,
    distance: 0.5,
    priceRange: "$",
    tags: ["Tacos", "Mexican", "Burritos"],
    isOpen: true,
    isFeatured: false,
  },
  {
    id: "5",
    slug: "thai-delight",
    name: "Thai Delight",
    image: "https://images.unsplash.com/photo-1559314809-0d155014e29e?w=800",
    cuisine: "Thai",
    rating: 4.7,
    reviewCount: 445,
    deliveryTime: "25-40",
    deliveryFee: 2.49,
    minOrder: 18,
    distance: 1.8,
    priceRange: "$$",
    tags: ["Thai", "Curry", "Noodles"],
    isOpen: true,
    isFeatured: false,
  },
  {
    id: "6",
    slug: "dragon-wok",
    name: "Dragon Wok",
    image: "https://images.unsplash.com/photo-1525755662778-989d0524087e?w=800",
    cuisine: "Chinese",
    rating: 4.4,
    reviewCount: 198,
    deliveryTime: "20-35",
    deliveryFee: 2.99,
    minOrder: 15,
    distance: 1.5,
    priceRange: "$$",
    tags: ["Chinese", "Noodles", "Rice"],
    isOpen: false,
    isFeatured: false,
  },
  {
    id: "7",
    slug: "mediterranean-grill",
    name: "Mediterranean Grill",
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=800",
    cuisine: "Mediterranean",
    rating: 4.6,
    reviewCount: 312,
    deliveryTime: "25-35",
    deliveryFee: 2.49,
    minOrder: 20,
    distance: 2.3,
    priceRange: "$$",
    tags: ["Mediterranean", "Healthy", "Grilled"],
    isOpen: true,
    isFeatured: false,
  },
  {
    id: "8",
    slug: "indian-spice",
    name: "Indian Spice",
    image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=800",
    cuisine: "Indian",
    rating: 4.8,
    reviewCount: 567,
    deliveryTime: "30-45",
    deliveryFee: 2.99,
    minOrder: 20,
    distance: 2.0,
    priceRange: "$$",
    tags: ["Indian", "Curry", "Biryani"],
    isOpen: true,
    isFeatured: true,
  },
];

const CUISINE_TYPES = [
  "All",
  "American",
  "Italian",
  "Japanese",
  "Mexican",
  "Thai",
  "Chinese",
  "Indian",
  "Mediterranean",
];

const SORT_OPTIONS = [
  { value: "recommended", label: "Recommended" },
  { value: "rating", label: "Highest Rated" },
  { value: "delivery_time", label: "Fastest Delivery" },
  { value: "distance", label: "Nearest" },
  { value: "delivery_fee", label: "Lowest Delivery Fee" },
];

const PRICE_RANGES = ["$", "$$", "$$$", "$$$$"];

type SortOption = "recommended" | "rating" | "delivery_time" | "distance" | "delivery_fee";

export default function SearchPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCuisine, setSelectedCuisine] = useState("All");
  const [sortBy, setSortBy] = useState<SortOption>("recommended");
  const [selectedPriceRanges, setSelectedPriceRanges] = useState<string[]>([]);
  const [showFilters, setShowFilters] = useState(false);
  const [showOpenOnly, setShowOpenOnly] = useState(false);
  const [maxDeliveryFee, setMaxDeliveryFee] = useState<number | null>(null);

  // Filter and sort restaurants
  const filteredRestaurants = MOCK_RESTAURANTS
    .filter((restaurant) => {
      // Search query filter
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        const matchesName = restaurant.name.toLowerCase().includes(query);
        const matchesCuisine = restaurant.cuisine.toLowerCase().includes(query);
        const matchesTags = restaurant.tags.some((tag) =>
          tag.toLowerCase().includes(query)
        );
        if (!matchesName && !matchesCuisine && !matchesTags) return false;
      }

      // Cuisine filter
      if (selectedCuisine !== "All" && restaurant.cuisine !== selectedCuisine) {
        return false;
      }

      // Price range filter
      if (selectedPriceRanges.length > 0 && !selectedPriceRanges.includes(restaurant.priceRange)) {
        return false;
      }

      // Open only filter
      if (showOpenOnly && !restaurant.isOpen) {
        return false;
      }

      // Max delivery fee filter
      if (maxDeliveryFee !== null && restaurant.deliveryFee > maxDeliveryFee) {
        return false;
      }

      return true;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case "rating":
          return b.rating - a.rating;
        case "delivery_time":
          return parseInt(a.deliveryTime) - parseInt(b.deliveryTime);
        case "distance":
          return a.distance - b.distance;
        case "delivery_fee":
          return a.deliveryFee - b.deliveryFee;
        default:
          // Recommended: featured first, then by rating
          if (a.isFeatured !== b.isFeatured) return a.isFeatured ? -1 : 1;
          return b.rating - a.rating;
      }
    });

  const togglePriceRange = (range: string) => {
    setSelectedPriceRanges((prev) =>
      prev.includes(range)
        ? prev.filter((r) => r !== range)
        : [...prev, range]
    );
  };

  const clearFilters = () => {
    setSelectedCuisine("All");
    setSelectedPriceRanges([]);
    setShowOpenOnly(false);
    setMaxDeliveryFee(null);
    setSortBy("recommended");
  };

  const activeFiltersCount = [
    selectedCuisine !== "All",
    selectedPriceRanges.length > 0,
    showOpenOnly,
    maxDeliveryFee !== null,
  ].filter(Boolean).length;

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-background/95 backdrop-blur-md border-b border-border">
        <div className="max-w-6xl mx-auto px-4 py-4">
          {/* Search Bar */}
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="text-2xl font-bold text-primary shrink-0"
            >
              SwiftBite
            </Link>
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Search restaurants, cuisines, dishes..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-12 h-12 text-base rounded-full bg-secondary border-0"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                >
                  <X className="w-5 h-5" />
                </button>
              )}
            </div>
            <Button
              variant="outline"
              size="lg"
              className={cn(
                "gap-2 rounded-full shrink-0",
                activeFiltersCount > 0 && "border-primary text-primary"
              )}
              onClick={() => setShowFilters(!showFilters)}
            >
              <SlidersHorizontal className="w-5 h-5" />
              Filters
              {activeFiltersCount > 0 && (
                <span className="w-5 h-5 rounded-full bg-primary text-primary-foreground text-xs flex items-center justify-center">
                  {activeFiltersCount}
                </span>
              )}
            </Button>
          </div>

          {/* Cuisine Pills */}
          <div className="flex gap-2 mt-4 overflow-x-auto pb-2 -mx-4 px-4">
            {CUISINE_TYPES.map((cuisine) => (
              <button
                key={cuisine}
                onClick={() => setSelectedCuisine(cuisine)}
                className={cn(
                  "px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors",
                  selectedCuisine === cuisine
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                )}
              >
                {cuisine}
              </button>
            ))}
          </div>
        </div>
      </header>

      {/* Filters Panel */}
      {showFilters && (
        <div className="bg-card border-b border-border">
          <div className="max-w-6xl mx-auto px-4 py-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold">Filters</h3>
              <button
                onClick={clearFilters}
                className="text-sm text-primary hover:underline"
              >
                Clear all
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {/* Sort By */}
              <div>
                <label className="text-sm font-medium mb-2 block">Sort by</label>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                  className="w-full h-10 px-3 rounded-lg border border-border bg-background text-sm"
                >
                  {SORT_OPTIONS.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Price Range */}
              <div>
                <label className="text-sm font-medium mb-2 block">Price Range</label>
                <div className="flex gap-2">
                  {PRICE_RANGES.map((range) => (
                    <button
                      key={range}
                      onClick={() => togglePriceRange(range)}
                      className={cn(
                        "flex-1 h-10 rounded-lg border text-sm font-medium transition-colors",
                        selectedPriceRanges.includes(range)
                          ? "border-primary bg-primary/10 text-primary"
                          : "border-border hover:border-primary/50"
                      )}
                    >
                      {range}
                    </button>
                  ))}
                </div>
              </div>

              {/* Max Delivery Fee */}
              <div>
                <label className="text-sm font-medium mb-2 block">Max Delivery Fee</label>
                <select
                  value={maxDeliveryFee ?? ""}
                  onChange={(e) => setMaxDeliveryFee(e.target.value ? Number(e.target.value) : null)}
                  className="w-full h-10 px-3 rounded-lg border border-border bg-background text-sm"
                >
                  <option value="">Any</option>
                  <option value="1.99">Under $2</option>
                  <option value="2.99">Under $3</option>
                  <option value="3.99">Under $4</option>
                </select>
              </div>

              {/* Open Now */}
              <div>
                <label className="text-sm font-medium mb-2 block">Availability</label>
                <button
                  onClick={() => setShowOpenOnly(!showOpenOnly)}
                  className={cn(
                    "w-full h-10 px-4 rounded-lg border text-sm font-medium transition-colors flex items-center justify-center gap-2",
                    showOpenOnly
                      ? "border-primary bg-primary/10 text-primary"
                      : "border-border hover:border-primary/50"
                  )}
                >
                  <Clock className="w-4 h-4" />
                  Open Now
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 py-6">
        {/* Results Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold">
              {searchQuery ? `Results for "${searchQuery}"` : "All Restaurants"}
            </h1>
            <p className="text-muted-foreground">
              {filteredRestaurants.length} restaurant{filteredRestaurants.length !== 1 ? "s" : ""} found
            </p>
          </div>

          {/* Mobile Sort */}
          <div className="md:hidden">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="h-10 px-3 rounded-lg border border-border bg-background text-sm"
            >
              {SORT_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Restaurant Grid */}
        {filteredRestaurants.length === 0 ? (
          <div className="text-center py-16">
            <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-secondary flex items-center justify-center">
              <Search className="w-10 h-10 text-muted-foreground" />
            </div>
            <h2 className="text-xl font-semibold mb-2">No restaurants found</h2>
            <p className="text-muted-foreground mb-6">
              Try adjusting your search or filters
            </p>
            <Button onClick={clearFilters}>Clear Filters</Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredRestaurants.map((restaurant) => (
              <Link
                key={restaurant.id}
                href={`/restaurant/${restaurant.slug}`}
                className="group bg-card rounded-2xl border border-border overflow-hidden hover:border-primary/30 hover:shadow-lg transition-all"
              >
                {/* Image */}
                <div className="relative h-48 bg-muted">
                  <Image
                    src={restaurant.image}
                    alt={restaurant.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  {!restaurant.isOpen && (
                    <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                      <span className="text-white font-semibold text-lg">Closed</span>
                    </div>
                  )}
                  {restaurant.isFeatured && restaurant.isOpen && (
                    <span className="absolute top-3 left-3 px-2 py-1 bg-primary text-primary-foreground text-xs font-medium rounded-full">
                      Featured
                    </span>
                  )}
                  <span className="absolute top-3 right-3 px-2 py-1 bg-background/90 backdrop-blur-sm text-xs font-medium rounded-full">
                    {restaurant.priceRange}
                  </span>
                </div>

                {/* Content */}
                <div className="p-4">
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <h3 className="font-semibold text-lg group-hover:text-primary transition-colors">
                      {restaurant.name}
                    </h3>
                    <div className="flex items-center gap-1 shrink-0">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      <span className="font-medium">{restaurant.rating}</span>
                      <span className="text-muted-foreground text-sm">
                        ({restaurant.reviewCount})
                      </span>
                    </div>
                  </div>

                  <p className="text-sm text-muted-foreground mb-3">
                    {restaurant.cuisine} • {restaurant.tags.slice(0, 2).join(", ")}
                  </p>

                  <div className="flex items-center gap-4 text-sm">
                    <div className="flex items-center gap-1 text-muted-foreground">
                      <Clock className="w-4 h-4" />
                      <span>{restaurant.deliveryTime} min</span>
                    </div>
                    <div className="flex items-center gap-1 text-muted-foreground">
                      <MapPin className="w-4 h-4" />
                      <span>{restaurant.distance} km</span>
                    </div>
                    <span className="text-muted-foreground">
                      {restaurant.deliveryFee === 0
                        ? "Free delivery"
                        : `${formatPrice(restaurant.deliveryFee)} delivery`}
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
