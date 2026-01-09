/**
 * Seed script to add a test restaurant with menu items
 * Run with: npx tsx scripts/seed-restaurant.ts
 */

import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY!;

if (!supabaseUrl || !supabaseServiceKey) {
  console.error("Missing environment variables. Make sure .env is loaded.");
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseServiceKey);

async function seedRestaurant() {
  console.log("🌱 Seeding test restaurant...\n");

  // Create restaurant
  const { data: restaurant, error: restaurantError } = await supabase
    .from("restaurants")
    .upsert({
      name: "Burger Palace",
      slug: "burger-palace",
      description: "Gourmet burgers made with 100% Angus beef and fresh ingredients.",
      cuisine_type: "burgers",
      address: "123 Main St, Downtown",
      coordinates: { lat: 40.7128, lng: -74.006 },
      rating: 4.8,
      review_count: 342,
      is_active: true,
      minimum_order: 15,
      status: "active",
      commission_rate: 18,
    }, { onConflict: "slug" })
    .select()
    .single();

  if (restaurantError) {
    console.error("Failed to create restaurant:", restaurantError);
    return;
  }

  console.log("✅ Restaurant created:", restaurant.name, `(${restaurant.id})`);

  // Create menu category
  const { data: category, error: categoryError } = await supabase
    .from("menu_categories")
    .upsert({
      restaurant_id: restaurant.id,
      name: "Popular Items",
      description: "Our most loved dishes",
      sort_order: 0,
    }, { onConflict: "restaurant_id,name" })
    .select()
    .single();

  if (categoryError) {
    console.error("Failed to create category:", categoryError);
    return;
  }

  console.log("✅ Category created:", category.name);

  // Create menu items
  const menuItems = [
    {
      category_id: category.id,
      name: "Classic Smash Burger",
      description: "Double smashed patties, American cheese, pickles, onions, and secret sauce",
      price: 12.99,
      is_available: true,
    },
    {
      category_id: category.id,
      name: "Truffle Mushroom Burger",
      description: "Angus beef patty topped with sautéed mushrooms and truffle aioli",
      price: 16.99,
      is_available: true,
    },
    {
      category_id: category.id,
      name: "BBQ Bacon Burger",
      description: "Smoky BBQ sauce, crispy bacon, cheddar cheese, and onion rings",
      price: 14.99,
      is_available: true,
    },
    {
      category_id: category.id,
      name: "Truffle Parmesan Fries",
      description: "Crispy fries tossed with truffle oil and parmesan",
      price: 6.99,
      is_available: true,
    },
  ];

  const { data: items, error: itemsError } = await supabase
    .from("menu_items")
    .upsert(menuItems, { onConflict: "category_id,name" })
    .select();

  if (itemsError) {
    console.error("Failed to create menu items:", itemsError);
    return;
  }

  console.log(`✅ Created ${items.length} menu items`);

  console.log("\n🎉 Seed complete! Visit /restaurant/burger-palace to test.");
  console.log("\nRestaurant ID:", restaurant.id);
}

seedRestaurant().catch(console.error);
