"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowLeft,
  Star,
  Clock,
  MapPin,
  Info,
  ShoppingBag,
  ChevronRight,
  Loader2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { MenuItemCard } from "@/components/customer/MenuItemCard";
import { MenuItemModal } from "@/components/customer/MenuItemModal";
import { cn, formatPrice, formatTimeRange } from "@/lib/utils";
import type { ModifierOption } from "@/lib/database.types";
import { useAppDispatch, useAppSelector } from "@/lib/store/hooks";
import {
  addItem,
  setRestaurant,
  selectCartItems,
  selectCartRestaurant,
  selectCartSubtotal,
  selectCartItemCount,
  clearCart,
} from "@/lib/store/cartSlice";
import type { Restaurant, MenuCategory, MenuItem } from "@/lib/database.types";
import { CUISINE_CONFIG, PREP_TIME_ESTIMATES, type CuisineType } from "@/lib/constants";

// Fallback mock restaurant data - only used if API fails
const MOCK_RESTAURANTS: Record<string, Restaurant & { menu_categories: MenuCategory[] }> = {
  "burger-palace": {
    id: "550e8400-e29b-41d4-a716-446655440001",
    owner_id: "550e8400-e29b-41d4-a716-446655440010",
    name: "Burger Palace",
    slug: "burger-palace",
    description: "Gourmet burgers made with 100% Angus beef and fresh ingredients. Our signature patties are hand-formed daily and grilled to perfection.",
    logo_url: null,
    cover_image_url: null,
    cuisine_type: "burgers",
    address: "123 Main St, Downtown",
    coordinates: { lat: 40.7128, lng: -74.006 },
    rating: 4.8,
    review_count: 342,
    is_active: true,
    is_open: true,
    operating_hours: {},
    minimum_order: 15,
    zone_ids: ["zone1"],
    verification_tier: "enhanced",
    status: "active",
    commission_rate: 18,
    created_at: new Date().toISOString(),
    menu_categories: [
      {
        id: "550e8400-e29b-41d4-a716-446655440101",
        restaurant_id: "550e8400-e29b-41d4-a716-446655440001",
        name: "Popular Items",
        description: "Our most loved dishes",
        sort_order: 0,
        created_at: new Date().toISOString(),
        menu_items: [
          {
            id: "550e8400-e29b-41d4-a716-446655440201",
            category_id: "550e8400-e29b-41d4-a716-446655440101",
            name: "Classic Smash Burger",
            description: "Double smashed patties, American cheese, pickles, onions, and our secret sauce",
            price: 12.99,
            image_url: null,
            is_available: true,
            modifiers: [
              {
                id: "mod1",
                name: "Patty Temperature",
                is_required: true,
                min_selections: 1,
                max_selections: 1,
                options: [
                  { id: "opt1", name: "Medium", price_adjustment: 0, is_available: true },
                  { id: "opt2", name: "Medium Well", price_adjustment: 0, is_available: true },
                  { id: "opt3", name: "Well Done", price_adjustment: 0, is_available: true },
                ],
              },
              {
                id: "mod2",
                name: "Add Extra",
                is_required: false,
                min_selections: 0,
                max_selections: 5,
                options: [
                  { id: "opt4", name: "Extra Cheese", price_adjustment: 1.5, is_available: true },
                  { id: "opt5", name: "Bacon", price_adjustment: 2.5, is_available: true },
                  { id: "opt6", name: "Avocado", price_adjustment: 2.0, is_available: true },
                  { id: "opt7", name: "Fried Egg", price_adjustment: 1.5, is_available: true },
                ],
              },
            ],
            allergens: ["gluten", "dairy"],
            prep_time_category: "fast_food",
            is_vegetarian: false,
            is_vegan: false,
            is_gluten_free: false,
            created_at: new Date().toISOString(),
          },
          {
            id: "550e8400-e29b-41d4-a716-446655440202",
            category_id: "550e8400-e29b-41d4-a716-446655440101",
            name: "Truffle Mushroom Burger",
            description: "Angus beef patty topped with sautéed mushrooms, truffle aioli, and Swiss cheese",
            price: 16.99,
            image_url: null,
            is_available: true,
            modifiers: [],
            allergens: ["gluten", "dairy"],
            prep_time_category: "fast_food",
            is_vegetarian: false,
            is_vegan: false,
            is_gluten_free: false,
            created_at: new Date().toISOString(),
          },
        ],
      },
      {
        id: "550e8400-e29b-41d4-a716-446655440102",
        restaurant_id: "550e8400-e29b-41d4-a716-446655440001",
        name: "Signature Burgers",
        description: null,
        sort_order: 1,
        created_at: new Date().toISOString(),
        menu_items: [
          {
            id: "550e8400-e29b-41d4-a716-446655440203",
            category_id: "550e8400-e29b-41d4-a716-446655440102",
            name: "BBQ Bacon Burger",
            description: "Smoky BBQ sauce, crispy bacon, cheddar cheese, and onion rings",
            price: 14.99,
            image_url: null,
            is_available: true,
            modifiers: [],
            allergens: ["gluten", "dairy"],
            prep_time_category: "fast_food",
            is_vegetarian: false,
            is_vegan: false,
            is_gluten_free: false,
            created_at: new Date().toISOString(),
          },
          {
            id: "550e8400-e29b-41d4-a716-446655440204",
            category_id: "550e8400-e29b-41d4-a716-446655440102",
            name: "Spicy Jalapeño Burger",
            description: "Pepper jack cheese, fresh jalapeños, chipotle mayo, and crispy onions",
            price: 14.49,
            image_url: null,
            is_available: true,
            modifiers: [],
            allergens: ["gluten", "dairy"],
            prep_time_category: "fast_food",
            is_vegetarian: false,
            is_vegan: false,
            is_gluten_free: false,
            created_at: new Date().toISOString(),
          },
          {
            id: "550e8400-e29b-41d4-a716-446655440205",
            category_id: "550e8400-e29b-41d4-a716-446655440102",
            name: "Veggie Delight",
            description: "House-made black bean patty, avocado, sprouts, and herb aioli",
            price: 13.49,
            image_url: null,
            is_available: true,
            modifiers: [],
            allergens: ["gluten"],
            prep_time_category: "fast_food",
            is_vegetarian: true,
            is_vegan: false,
            is_gluten_free: false,
            created_at: new Date().toISOString(),
          },
        ],
      },
      {
        id: "550e8400-e29b-41d4-a716-446655440103",
        restaurant_id: "550e8400-e29b-41d4-a716-446655440001",
        name: "Sides",
        description: null,
        sort_order: 2,
        created_at: new Date().toISOString(),
        menu_items: [
          {
            id: "550e8400-e29b-41d4-a716-446655440206",
            category_id: "550e8400-e29b-41d4-a716-446655440103",
            name: "Truffle Parmesan Fries",
            description: "Crispy fries tossed with truffle oil and parmesan",
            price: 6.99,
            image_url: null,
            is_available: true,
            modifiers: [],
            allergens: ["dairy"],
            prep_time_category: "fast_food",
            is_vegetarian: true,
            is_vegan: false,
            is_gluten_free: true,
            created_at: new Date().toISOString(),
          },
          {
            id: "550e8400-e29b-41d4-a716-446655440207",
            category_id: "550e8400-e29b-41d4-a716-446655440103",
            name: "Onion Rings",
            description: "Beer-battered onion rings with ranch dipping sauce",
            price: 5.99,
            image_url: null,
            is_available: true,
            modifiers: [],
            allergens: ["gluten", "dairy"],
            prep_time_category: "fast_food",
            is_vegetarian: true,
            is_vegan: false,
            is_gluten_free: false,
            created_at: new Date().toISOString(),
          },
          {
            id: "550e8400-e29b-41d4-a716-446655440208",
            category_id: "550e8400-e29b-41d4-a716-446655440103",
            name: "Sweet Potato Fries",
            description: "Crispy sweet potato fries with honey mustard",
            price: 5.49,
            image_url: null,
            is_available: false,
            modifiers: [],
            allergens: [],
            prep_time_category: "fast_food",
            is_vegetarian: true,
            is_vegan: true,
            is_gluten_free: true,
            created_at: new Date().toISOString(),
          },
        ],
      },
      {
        id: "550e8400-e29b-41d4-a716-446655440104",
        restaurant_id: "550e8400-e29b-41d4-a716-446655440001",
        name: "Drinks",
        description: null,
        sort_order: 3,
        created_at: new Date().toISOString(),
        menu_items: [
          {
            id: "550e8400-e29b-41d4-a716-446655440209",
            category_id: "550e8400-e29b-41d4-a716-446655440104",
            name: "Craft Lemonade",
            description: "Fresh-squeezed lemonade with a hint of mint",
            price: 3.99,
            image_url: null,
            is_available: true,
            modifiers: [],
            allergens: [],
            prep_time_category: "fast_food",
            is_vegetarian: true,
            is_vegan: true,
            is_gluten_free: true,
            created_at: new Date().toISOString(),
          },
          {
            id: "550e8400-e29b-41d4-a716-446655440210",
            category_id: "550e8400-e29b-41d4-a716-446655440104",
            name: "Chocolate Milkshake",
            description: "Rich and creamy chocolate milkshake topped with whipped cream",
            price: 5.99,
            image_url: null,
            is_available: true,
            modifiers: [],
            allergens: ["dairy"],
            prep_time_category: "fast_food",
            is_vegetarian: true,
            is_vegan: false,
            is_gluten_free: true,
            created_at: new Date().toISOString(),
          },
        ],
      },
    ],
  },
  "pizza-heaven": {
    id: "550e8400-e29b-41d4-a716-446655440002",
    owner_id: "550e8400-e29b-41d4-a716-446655440020",
    name: "Pizza Heaven",
    slug: "pizza-heaven",
    description: "Authentic Italian pizzas baked in a wood-fired oven. Our dough is made fresh daily with imported Italian flour.",
    logo_url: null,
    cover_image_url: null,
    cuisine_type: "pizza",
    address: "456 Oak Ave",
    coordinates: { lat: 40.7128, lng: -74.006 },
    rating: 4.6,
    review_count: 523,
    is_active: true,
    is_open: true,
    operating_hours: {},
    minimum_order: 20,
    zone_ids: ["zone1"],
    verification_tier: "enhanced",
    status: "active",
    commission_rate: 18,
    created_at: new Date().toISOString(),
    menu_categories: [
      {
        id: "550e8400-e29b-41d4-a716-446655440111",
        restaurant_id: "550e8400-e29b-41d4-a716-446655440002",
        name: "Classic Pizzas",
        description: "Traditional favorites",
        sort_order: 0,
        created_at: new Date().toISOString(),
        menu_items: [
          {
            id: "550e8400-e29b-41d4-a716-446655440211",
            category_id: "550e8400-e29b-41d4-a716-446655440111",
            name: "Margherita",
            description: "San Marzano tomatoes, fresh mozzarella, basil, and olive oil",
            price: 14.99,
            image_url: null,
            is_available: true,
            modifiers: [
              {
                id: "pmod1",
                name: "Size",
                is_required: true,
                min_selections: 1,
                max_selections: 1,
                options: [
                  { id: "popt1", name: "Medium (12\")", price_adjustment: 0, is_available: true },
                  { id: "popt2", name: "Large (16\")", price_adjustment: 4, is_available: true },
                ],
              },
            ],
            allergens: ["gluten", "dairy"],
            prep_time_category: "casual",
            is_vegetarian: true,
            is_vegan: false,
            is_gluten_free: false,
            created_at: new Date().toISOString(),
          },
          {
            id: "550e8400-e29b-41d4-a716-446655440212",
            category_id: "550e8400-e29b-41d4-a716-446655440111",
            name: "Pepperoni",
            description: "Tomato sauce, mozzarella, and premium pepperoni",
            price: 16.99,
            image_url: null,
            is_available: true,
            modifiers: [],
            allergens: ["gluten", "dairy"],
            prep_time_category: "casual",
            is_vegetarian: false,
            is_vegan: false,
            is_gluten_free: false,
            created_at: new Date().toISOString(),
          },
        ],
      },
    ],
  },
};

export default function RestaurantPage() {
  const params = useParams();
  const slug = params.slug as string;
  const dispatch = useAppDispatch();

  const cartItems = useAppSelector(selectCartItems);
  const cartRestaurant = useAppSelector(selectCartRestaurant);
  const cartSubtotal = useAppSelector(selectCartSubtotal);
  const cartItemCount = useAppSelector(selectCartItemCount);

  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [showClearCartModal, setShowClearCartModal] = useState(false);
  const [pendingItem, setPendingItem] = useState<MenuItem | null>(null);
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // State for fetching restaurant data
  const [restaurant, setRestaurantData] = useState<(Restaurant & { menu_categories: MenuCategory[] }) | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch restaurant data from API
  useEffect(() => {
    async function fetchRestaurant() {
      setLoading(true);
      setError(null);

      try {
        const response = await fetch(`/api/restaurants/${slug}`);
        const data = await response.json();

        if (response.ok && data.restaurant) {
          setRestaurantData(data.restaurant);
        } else {
          // Fallback to mock data if API fails
          const mockRestaurant = MOCK_RESTAURANTS[slug];
          if (mockRestaurant) {
            console.warn("Using mock data - restaurant not found in database");
            setRestaurantData(mockRestaurant);
          } else {
            setError("Restaurant not found");
          }
        }
      } catch (err) {
        console.error("Failed to fetch restaurant:", err);
        // Fallback to mock data on error
        const mockRestaurant = MOCK_RESTAURANTS[slug];
        if (mockRestaurant) {
          setRestaurantData(mockRestaurant);
        } else {
          setError("Failed to load restaurant");
        }
      } finally {
        setLoading(false);
      }
    }

    fetchRestaurant();
  }, [slug]);

  // Set active category when restaurant loads
  useEffect(() => {
    if (restaurant?.menu_categories?.length > 0) {
      setActiveCategory(restaurant.menu_categories[0].id);
    }
  }, [restaurant]);

  // Loading state
  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-12 h-12 animate-spin text-primary mx-auto mb-4" />
          <p className="text-muted-foreground">Loading restaurant...</p>
        </div>
      </div>
    );
  }

  // Error or not found state
  if (error || !restaurant) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <span className="text-6xl mb-4 block">🍽️</span>
          <h1 className="text-2xl font-bold mb-2">Restaurant not found</h1>
          <p className="text-muted-foreground mb-4">
            {error || "The restaurant you're looking for doesn't exist."}
          </p>
          <Link href="/">
            <Button>Back to Home</Button>
          </Link>
        </div>
      </div>
    );
  }

  const cuisineInfo = CUISINE_CONFIG[restaurant.cuisine_type as CuisineType];
  const prepTime = PREP_TIME_ESTIMATES[restaurant.menu_categories[0]?.menu_items?.[0]?.prep_time_category || "casual"];

  const handleAddToCart = (item: MenuItem) => {
    // Check if adding from different restaurant
    if (cartRestaurant.id && cartRestaurant.id !== restaurant.id) {
      setPendingItem(item);
      setShowClearCartModal(true);
      return;
    }

    // If item has modifiers, open the modal
    if (item.modifiers && item.modifiers.length > 0) {
      setSelectedItem(item);
      setIsModalOpen(true);
      return;
    }

    // Set restaurant if not set
    if (!cartRestaurant.id) {
      dispatch(setRestaurant({
        id: restaurant.id,
        name: restaurant.name,
        slug: restaurant.slug,
      }));
    }

    // Add item to cart (simple add without modifiers)
    dispatch(addItem({
      item,
      quantity: 1,
      modifiers: [],
    }));
  };

  const handleModalAddToCart = (
    item: MenuItem,
    quantity: number,
    selectedModifiers: Record<string, ModifierOption[]>,
    specialInstructions: string
  ) => {
    // Set restaurant if not set
    if (!cartRestaurant.id) {
      dispatch(setRestaurant({
        id: restaurant.id,
        name: restaurant.name,
        slug: restaurant.slug,
      }));
    }

    // Convert modifiers to the format expected by cart
    const modifiersList = Object.entries(selectedModifiers).map(([groupId, options]) => {
      const group = item.modifiers?.find((m) => m.id === groupId);
      return {
        groupName: group?.name || "",
        selections: options.map((opt) => ({
          name: opt.name,
          price: opt.price_adjustment,
        })),
      };
    });

    dispatch(addItem({
      item,
      quantity,
      modifiers: modifiersList,
      specialInstructions,
    }));
  };

  const handleClearAndAdd = () => {
    dispatch(clearCart());
    dispatch(setRestaurant({
      id: restaurant.id,
      name: restaurant.name,
      slug: restaurant.slug,
    }));
    if (pendingItem) {
      dispatch(addItem({
        item: pendingItem,
        quantity: 1,
        modifiers: [],
      }));
    }
    setShowClearCartModal(false);
    setPendingItem(null);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-background/95 backdrop-blur-md border-b border-border">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-14">
            <Link
              href="/"
              className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              <span className="text-sm font-medium">Back</span>
            </Link>
            <Link href="/" className="flex items-center gap-2">
              <span className="text-xl">🍔</span>
              <span className="text-lg font-bold text-primary">SwiftBite</span>
            </Link>
            <div className="w-16" /> {/* Spacer for centering */}
          </div>
        </div>
      </header>

      {/* Restaurant Hero */}
      <section className="relative bg-gradient-to-br from-primary/10 via-background to-accent/20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
          <div className="flex flex-col sm:flex-row gap-6">
            {/* Restaurant Image/Logo */}
            <div className="w-full sm:w-48 h-32 sm:h-48 rounded-2xl overflow-hidden bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center shrink-0">
              {restaurant.logo_url ? (
                <Image
                  src={restaurant.logo_url}
                  alt={restaurant.name}
                  fill
                  className="object-cover"
                />
              ) : (
                <span className="text-7xl">{cuisineInfo?.emoji || "🍽️"}</span>
              )}
            </div>

            {/* Restaurant Info */}
            <div className="flex-1">
              <div className="flex items-start justify-between gap-4 mb-2">
                <h1 className="text-2xl sm:text-3xl font-bold text-foreground">
                  {restaurant.name}
                </h1>
                <div className="flex items-center gap-1 bg-secondary px-3 py-1.5 rounded-lg shrink-0">
                  <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  <span className="font-semibold">{restaurant.rating.toFixed(1)}</span>
                  <span className="text-muted-foreground text-sm">
                    ({restaurant.review_count})
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground mb-3">
                <span>{cuisineInfo?.label}</span>
                <span className="text-border">•</span>
                <div className="flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  <span>{formatTimeRange(prepTime.min, prepTime.max)}</span>
                </div>
                <span className="text-border">•</span>
                <span>{formatPrice(restaurant.minimum_order)} min order</span>
              </div>

              <p className="text-muted-foreground mb-4 line-clamp-2">
                {restaurant.description}
              </p>

              <div className="flex items-center gap-2 text-sm">
                <MapPin className="w-4 h-4 text-muted-foreground" />
                <span className="text-muted-foreground">{restaurant.address}</span>
              </div>

              {!restaurant.is_open && (
                <div className="mt-4 inline-flex items-center gap-2 px-4 py-2 bg-destructive/10 text-destructive rounded-lg">
                  <Info className="w-4 h-4" />
                  <span className="text-sm font-medium">Currently Closed</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Category Navigation */}
      <nav className="sticky top-14 z-40 bg-background border-b border-border">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="flex gap-1 overflow-x-auto py-3 scrollbar-hide">
            {restaurant.menu_categories.map((category) => (
              <button
                key={category.id}
                onClick={() => {
                  setActiveCategory(category.id);
                  document.getElementById(`category-${category.id}`)?.scrollIntoView({
                    behavior: "smooth",
                    block: "start",
                  });
                }}
                className={cn(
                  "px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all",
                  activeCategory === category.id
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                )}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* Menu Content */}
      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-8 pb-32">
        {restaurant.menu_categories.map((category) => (
          <section
            key={category.id}
            id={`category-${category.id}`}
            className="mb-10 scroll-mt-32"
          >
            <h2 className="text-xl font-bold mb-2">{category.name}</h2>
            {category.description && (
              <p className="text-muted-foreground text-sm mb-4">
                {category.description}
              </p>
            )}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {category.menu_items?.map((item) => (
                <MenuItemCard
                  key={item.id}
                  item={item}
                  onAddToCart={handleAddToCart}
                />
              ))}
            </div>
          </section>
        ))}
      </main>

      {/* Cart Footer */}
      {cartItemCount > 0 && cartRestaurant.id === restaurant.id && (
        <div className="fixed bottom-0 left-0 right-0 bg-background border-t border-border p-4 shadow-lg">
          <div className="max-w-5xl mx-auto">
            <Link href="/cart">
              <Button className="w-full h-14 text-base" size="lg">
                <ShoppingBag className="w-5 h-5 mr-2" />
                <span>View Cart ({cartItemCount} items)</span>
                <span className="ml-auto">{formatPrice(cartSubtotal)}</span>
                <ChevronRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      )}

      {/* Clear Cart Modal */}
      {showClearCartModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
          <div className="bg-background rounded-2xl p-6 max-w-md w-full shadow-xl">
            <h3 className="text-lg font-bold mb-2">Clear cart?</h3>
            <p className="text-muted-foreground mb-6">
              You have items from <strong>{cartRestaurant.name}</strong> in your cart.
              Would you like to clear it and add items from <strong>{restaurant.name}</strong>?
            </p>
            <div className="flex gap-3">
              <Button
                variant="outline"
                className="flex-1"
                onClick={() => {
                  setShowClearCartModal(false);
                  setPendingItem(null);
                }}
              >
                Keep Cart
              </Button>
              <Button
                className="flex-1"
                onClick={handleClearAndAdd}
              >
                Clear & Add
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Menu Item Modal */}
      {selectedItem && (
        <MenuItemModal
          item={selectedItem}
          isOpen={isModalOpen}
          onClose={() => {
            setIsModalOpen(false);
            setSelectedItem(null);
          }}
          onAddToCart={handleModalAddToCart}
        />
      )}
    </div>
  );
}
