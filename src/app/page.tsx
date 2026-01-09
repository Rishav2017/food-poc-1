"use client";

import { useState, useEffect } from "react";
import { Search, MapPin, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { CategoryFilter } from "@/components/customer/CategoryFilter";
import { RestaurantCard, RestaurantCardSkeleton } from "@/components/customer/RestaurantCard";
import type { CuisineType } from "@/lib/constants";
import { useRestaurants } from "@/lib/hooks/useApi";
import Link from "next/link";

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState<CuisineType | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");

  // Debounce search query
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchQuery);
    }, 300);
    return () => clearTimeout(timer);
  }, [searchQuery]);

  // Fetch restaurants from API
  const { restaurants, loading, error, refetch } = useRestaurants({
    cuisine: selectedCategory || undefined,
    search: debouncedSearch || undefined,
  });

  // Convert API response to match component props
  const mappedRestaurants = restaurants.map((r) => ({
    id: r.id,
    owner_id: "",
    name: r.name,
    slug: r.slug,
    description: r.description || "",
    logo_url: r.logo_url,
    cover_image_url: null,
    cuisine_type: r.cuisine_type as CuisineType,
    address: r.address || "",
    coordinates: r.coordinates || { lat: 0, lng: 0 },
    rating: r.rating || 0,
    review_count: r.review_count || 0,
    is_active: r.is_active ?? true,
    is_open: true,
    operating_hours: {},
    minimum_order: r.minimum_order || 0,
    zone_ids: [],
    verification_tier: "basic" as const,
    status: "active" as const,
    commission_rate: 18,
    created_at: r.created_at || new Date().toISOString(),
  }));

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-background/95 backdrop-blur-md border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center gap-2">
              <span className="text-2xl">🍔</span>
              <span className="text-xl font-bold text-primary">SwiftBite</span>
            </div>

            {/* Location Selector */}
            <button className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-full bg-secondary hover:bg-secondary/80 transition-colors">
              <MapPin className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium">New York, NY</span>
              <ChevronDown className="w-4 h-4 text-muted-foreground" />
            </button>

            {/* Auth Button */}
            <Link href="/login">
              <Button variant="outline" size="sm">
                Sign In
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary/10 via-background to-accent/20 py-12 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-4">
              Delicious food,{" "}
              <span className="text-primary">delivered fast</span>
            </h1>
            <p className="text-lg sm:text-xl text-muted-foreground mb-8">
              Order from your favorite local restaurants and get it delivered to your doorstep
            </p>

            {/* Search Bar */}
            <div className="relative max-w-2xl mx-auto">
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <Input
                    type="text"
                    placeholder="Search restaurants or cuisines..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-12 h-14 text-base rounded-xl border-2 border-border focus:border-primary"
                  />
                </div>
                <Button size="xl" className="px-8">
                  Search
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Decorative elements */}
        <div className="absolute top-10 left-10 text-5xl opacity-20 hidden lg:block">🍕</div>
        <div className="absolute bottom-10 right-10 text-5xl opacity-20 hidden lg:block">🍜</div>
        <div className="absolute top-1/2 right-20 text-4xl opacity-20 hidden lg:block">🌮</div>
      </section>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Categories */}
        <section className="mb-8">
          <h2 className="text-xl font-semibold mb-4">Browse by cuisine</h2>
          <CategoryFilter
            selectedCategory={selectedCategory}
            onSelect={setSelectedCategory}
          />
        </section>

        {/* Restaurant Grid */}
        <section>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold">
              {selectedCategory
                ? `${selectedCategory.charAt(0).toUpperCase() + selectedCategory.slice(1).replace("_", " ")} Restaurants`
                : "All Restaurants"}
            </h2>
            <span className="text-muted-foreground">
              {mappedRestaurants.length} restaurants
            </span>
          </div>

          {error && (
            <div className="text-center py-8">
              <p className="text-destructive mb-4">Failed to load restaurants</p>
              <Button variant="outline" onClick={refetch}>
                Try again
              </Button>
            </div>
          )}

          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <RestaurantCardSkeleton key={i} />
              ))}
            </div>
          ) : mappedRestaurants.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {mappedRestaurants.map((restaurant) => (
                <RestaurantCard key={restaurant.id} restaurant={restaurant} />
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <span className="text-6xl mb-4 block">🔍</span>
              <h3 className="text-xl font-semibold mb-2">No restaurants found</h3>
              <p className="text-muted-foreground">
                Try adjusting your search or filter criteria
              </p>
              <Button
                variant="outline"
                className="mt-4"
                onClick={() => {
                  setSelectedCategory(null);
                  setSearchQuery("");
                }}
              >
                Clear filters
              </Button>
            </div>
          )}
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-secondary/50 border-t border-border mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <span className="text-2xl">🍔</span>
                <span className="text-lg font-bold text-primary">SwiftBite</span>
              </div>
              <p className="text-sm text-muted-foreground">
                Delicious food delivered fast to your doorstep.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground">About Us</a></li>
                <li><a href="#" className="hover:text-foreground">Careers</a></li>
                <li><a href="#" className="hover:text-foreground">Blog</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">For Restaurants</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground">Partner with us</a></li>
                <li><Link href="/restaurant/dashboard" className="hover:text-foreground">Restaurant Dashboard</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground">Help Center</a></li>
                <li><a href="#" className="hover:text-foreground">Contact Us</a></li>
                <li><a href="#" className="hover:text-foreground">Privacy Policy</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-border mt-8 pt-8 text-center text-sm text-muted-foreground">
            <p>&copy; 2025 SwiftBite. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
