-- Seed Data for SwiftBite
-- Run this after migrations to populate test data

-- ============================================
-- SAMPLE RESTAURANTS
-- ============================================

INSERT INTO restaurants (id, name, slug, description, cuisine_type, address, rating, review_count, status, is_active, is_featured, minimum_order, estimated_delivery_time, commission_rate, operating_hours) VALUES
  (
    'a1b2c3d4-1111-1111-1111-111111111111',
    'Burger Palace',
    'burger-palace',
    'Gourmet burgers made with 100% Angus beef and fresh ingredients. Our signature sauces and hand-cut fries make every meal special.',
    'burgers',
    '123 Main Street, New York, NY 10001',
    4.8,
    342,
    'active',
    true,
    true,
    15.00,
    '25-35 min',
    15,
    '{"monday": {"open": "10:00", "close": "22:00"}, "tuesday": {"open": "10:00", "close": "22:00"}, "wednesday": {"open": "10:00", "close": "22:00"}, "thursday": {"open": "10:00", "close": "22:00"}, "friday": {"open": "10:00", "close": "23:00"}, "saturday": {"open": "11:00", "close": "23:00"}, "sunday": {"open": "11:00", "close": "21:00"}}'
  ),
  (
    'a1b2c3d4-2222-2222-2222-222222222222',
    'Pizza Heaven',
    'pizza-heaven',
    'Authentic Italian pizzas baked in a wood-fired oven. Made with imported ingredients and family recipes passed down for generations.',
    'pizza',
    '456 Oak Avenue, New York, NY 10002',
    4.6,
    523,
    'active',
    true,
    true,
    20.00,
    '30-40 min',
    15,
    '{"monday": {"open": "11:00", "close": "23:00"}, "tuesday": {"open": "11:00", "close": "23:00"}, "wednesday": {"open": "11:00", "close": "23:00"}, "thursday": {"open": "11:00", "close": "23:00"}, "friday": {"open": "11:00", "close": "00:00"}, "saturday": {"open": "11:00", "close": "00:00"}, "sunday": {"open": "12:00", "close": "22:00"}}'
  ),
  (
    'a1b2c3d4-3333-3333-3333-333333333333',
    'Sushi Master',
    'sushi-master',
    'Premium sushi and Japanese cuisine prepared by expert chefs. Fresh fish delivered daily, traditional techniques, modern presentation.',
    'sushi',
    '789 Elm Street, New York, NY 10003',
    4.9,
    187,
    'active',
    true,
    true,
    25.00,
    '35-45 min',
    18,
    '{"monday": {"open": "12:00", "close": "22:00"}, "tuesday": {"open": "12:00", "close": "22:00"}, "wednesday": {"open": "12:00", "close": "22:00"}, "thursday": {"open": "12:00", "close": "22:00"}, "friday": {"open": "12:00", "close": "23:00"}, "saturday": {"open": "12:00", "close": "23:00"}, "sunday": {"open": "13:00", "close": "21:00"}}'
  ),
  (
    'a1b2c3d4-4444-4444-4444-444444444444',
    'Taco Fiesta',
    'taco-fiesta',
    'Authentic Mexican street food and refreshing drinks. Handmade tortillas, slow-cooked meats, and bold flavors from Mexico City.',
    'mexican',
    '321 Pine Road, New York, NY 10004',
    4.5,
    412,
    'active',
    true,
    false,
    12.00,
    '20-30 min',
    15,
    '{"monday": {"open": "10:00", "close": "22:00"}, "tuesday": {"open": "10:00", "close": "22:00"}, "wednesday": {"open": "10:00", "close": "22:00"}, "thursday": {"open": "10:00", "close": "22:00"}, "friday": {"open": "10:00", "close": "23:00"}, "saturday": {"open": "10:00", "close": "23:00"}, "sunday": {"open": "11:00", "close": "21:00"}}'
  ),
  (
    'a1b2c3d4-5555-5555-5555-555555555555',
    'Thai Orchid',
    'thai-orchid',
    'Traditional Thai dishes with bold flavors and fresh herbs. From spicy curries to fragrant stir-fries, taste the essence of Thailand.',
    'thai',
    '555 Maple Lane, New York, NY 10005',
    4.7,
    298,
    'active',
    true,
    false,
    18.00,
    '30-40 min',
    15,
    '{"monday": {"open": "11:00", "close": "22:00"}, "tuesday": {"open": "11:00", "close": "22:00"}, "wednesday": {"open": "11:00", "close": "22:00"}, "thursday": {"open": "11:00", "close": "22:00"}, "friday": {"open": "11:00", "close": "23:00"}, "saturday": {"open": "11:00", "close": "23:00"}, "sunday": {"open": "12:00", "close": "21:00"}}'
  ),
  (
    'a1b2c3d4-6666-6666-6666-666666666666',
    'Golden Dragon',
    'golden-dragon',
    'Classic Chinese dishes and dim sum favorites. Family recipes perfected over 30 years, using the freshest ingredients.',
    'chinese',
    '888 Lucky Street, New York, NY 10006',
    4.4,
    567,
    'active',
    true,
    false,
    15.00,
    '25-35 min',
    15,
    '{"monday": {"open": "11:00", "close": "22:00"}, "tuesday": {"open": "11:00", "close": "22:00"}, "wednesday": {"open": "11:00", "close": "22:00"}, "thursday": {"open": "11:00", "close": "22:00"}, "friday": {"open": "11:00", "close": "23:00"}, "saturday": {"open": "11:00", "close": "23:00"}, "sunday": {"open": "11:00", "close": "21:00"}}'
  );

-- ============================================
-- MENU CATEGORIES
-- ============================================

-- Burger Palace Categories
INSERT INTO menu_categories (id, restaurant_id, name, sort_order) VALUES
  ('cat-1111-0001-0000-000000000001', 'a1b2c3d4-1111-1111-1111-111111111111', 'Signature Burgers', 1),
  ('cat-1111-0002-0000-000000000002', 'a1b2c3d4-1111-1111-1111-111111111111', 'Chicken Burgers', 2),
  ('cat-1111-0003-0000-000000000003', 'a1b2c3d4-1111-1111-1111-111111111111', 'Sides', 3),
  ('cat-1111-0004-0000-000000000004', 'a1b2c3d4-1111-1111-1111-111111111111', 'Drinks', 4);

-- Pizza Heaven Categories
INSERT INTO menu_categories (id, restaurant_id, name, sort_order) VALUES
  ('cat-2222-0001-0000-000000000001', 'a1b2c3d4-2222-2222-2222-222222222222', 'Classic Pizzas', 1),
  ('cat-2222-0002-0000-000000000002', 'a1b2c3d4-2222-2222-2222-222222222222', 'Specialty Pizzas', 2),
  ('cat-2222-0003-0000-000000000003', 'a1b2c3d4-2222-2222-2222-222222222222', 'Pasta', 3),
  ('cat-2222-0004-0000-000000000004', 'a1b2c3d4-2222-2222-2222-222222222222', 'Appetizers', 4);

-- Sushi Master Categories
INSERT INTO menu_categories (id, restaurant_id, name, sort_order) VALUES
  ('cat-3333-0001-0000-000000000001', 'a1b2c3d4-3333-3333-3333-333333333333', 'Sushi Rolls', 1),
  ('cat-3333-0002-0000-000000000002', 'a1b2c3d4-3333-3333-3333-333333333333', 'Nigiri & Sashimi', 2),
  ('cat-3333-0003-0000-000000000003', 'a1b2c3d4-3333-3333-3333-333333333333', 'Bento Boxes', 3),
  ('cat-3333-0004-0000-000000000004', 'a1b2c3d4-3333-3333-3333-333333333333', 'Appetizers', 4);

-- Taco Fiesta Categories
INSERT INTO menu_categories (id, restaurant_id, name, sort_order) VALUES
  ('cat-4444-0001-0000-000000000001', 'a1b2c3d4-4444-4444-4444-444444444444', 'Tacos', 1),
  ('cat-4444-0002-0000-000000000002', 'a1b2c3d4-4444-4444-4444-444444444444', 'Burritos', 2),
  ('cat-4444-0003-0000-000000000003', 'a1b2c3d4-4444-4444-4444-444444444444', 'Sides & Extras', 3);

-- Thai Orchid Categories
INSERT INTO menu_categories (id, restaurant_id, name, sort_order) VALUES
  ('cat-5555-0001-0000-000000000001', 'a1b2c3d4-5555-5555-5555-555555555555', 'Curries', 1),
  ('cat-5555-0002-0000-000000000002', 'a1b2c3d4-5555-5555-5555-555555555555', 'Stir Fry', 2),
  ('cat-5555-0003-0000-000000000003', 'a1b2c3d4-5555-5555-5555-555555555555', 'Noodles', 3),
  ('cat-5555-0004-0000-000000000004', 'a1b2c3d4-5555-5555-5555-555555555555', 'Appetizers', 4);

-- Golden Dragon Categories
INSERT INTO menu_categories (id, restaurant_id, name, sort_order) VALUES
  ('cat-6666-0001-0000-000000000001', 'a1b2c3d4-6666-6666-6666-666666666666', 'Dim Sum', 1),
  ('cat-6666-0002-0000-000000000002', 'a1b2c3d4-6666-6666-6666-666666666666', 'Main Dishes', 2),
  ('cat-6666-0003-0000-000000000003', 'a1b2c3d4-6666-6666-6666-666666666666', 'Rice & Noodles', 3);

-- ============================================
-- MENU ITEMS
-- ============================================

-- Burger Palace Items
INSERT INTO menu_items (id, restaurant_id, category_id, name, description, price, is_available, is_popular, sort_order) VALUES
  ('item-1111-0001-0000-000000000001', 'a1b2c3d4-1111-1111-1111-111111111111', 'cat-1111-0001-0000-000000000001', 'Classic Smash Burger', 'Double smashed patties, American cheese, pickles, onions, special sauce', 12.99, true, true, 1),
  ('item-1111-0002-0000-000000000002', 'a1b2c3d4-1111-1111-1111-111111111111', 'cat-1111-0001-0000-000000000001', 'Bacon BBQ Burger', 'Angus beef, crispy bacon, cheddar, BBQ sauce, onion rings', 14.99, true, true, 2),
  ('item-1111-0003-0000-000000000003', 'a1b2c3d4-1111-1111-1111-111111111111', 'cat-1111-0001-0000-000000000001', 'Mushroom Swiss', 'Grilled mushrooms, Swiss cheese, garlic aioli', 13.99, true, false, 3),
  ('item-1111-0004-0000-000000000004', 'a1b2c3d4-1111-1111-1111-111111111111', 'cat-1111-0002-0000-000000000002', 'Crispy Chicken Burger', 'Crispy fried chicken, coleslaw, pickles, spicy mayo', 11.99, true, false, 1),
  ('item-1111-0005-0000-000000000005', 'a1b2c3d4-1111-1111-1111-111111111111', 'cat-1111-0002-0000-000000000002', 'Grilled Chicken Burger', 'Grilled chicken breast, avocado, tomato, ranch', 12.99, true, false, 2),
  ('item-1111-0006-0000-000000000006', 'a1b2c3d4-1111-1111-1111-111111111111', 'cat-1111-0003-0000-000000000003', 'Hand-Cut Fries', 'Crispy golden fries with sea salt', 4.99, true, true, 1),
  ('item-1111-0007-0000-000000000007', 'a1b2c3d4-1111-1111-1111-111111111111', 'cat-1111-0003-0000-000000000003', 'Onion Rings', 'Beer-battered onion rings with dipping sauce', 5.99, true, false, 2),
  ('item-1111-0008-0000-000000000008', 'a1b2c3d4-1111-1111-1111-111111111111', 'cat-1111-0004-0000-000000000004', 'Craft Soda', 'Assorted craft sodas', 2.99, true, false, 1),
  ('item-1111-0009-0000-000000000009', 'a1b2c3d4-1111-1111-1111-111111111111', 'cat-1111-0004-0000-000000000004', 'Milkshake', 'Thick and creamy - Vanilla, Chocolate, or Strawberry', 5.99, true, true, 2);

-- Pizza Heaven Items
INSERT INTO menu_items (id, restaurant_id, category_id, name, description, price, is_available, is_popular, sort_order) VALUES
  ('item-2222-0001-0000-000000000001', 'a1b2c3d4-2222-2222-2222-222222222222', 'cat-2222-0001-0000-000000000001', 'Margherita', 'San Marzano tomatoes, fresh mozzarella, basil, olive oil', 16.99, true, true, 1),
  ('item-2222-0002-0000-000000000002', 'a1b2c3d4-2222-2222-2222-222222222222', 'cat-2222-0001-0000-000000000001', 'Pepperoni', 'Tomato sauce, mozzarella, premium pepperoni', 18.99, true, true, 2),
  ('item-2222-0003-0000-000000000003', 'a1b2c3d4-2222-2222-2222-222222222222', 'cat-2222-0001-0000-000000000001', 'Four Cheese', 'Mozzarella, gorgonzola, fontina, parmesan', 19.99, true, false, 3),
  ('item-2222-0004-0000-000000000004', 'a1b2c3d4-2222-2222-2222-222222222222', 'cat-2222-0002-0000-000000000002', 'Meat Lovers', 'Pepperoni, sausage, bacon, ham, ground beef', 22.99, true, true, 1),
  ('item-2222-0005-0000-000000000005', 'a1b2c3d4-2222-2222-2222-222222222222', 'cat-2222-0002-0000-000000000002', 'Supreme', 'Pepperoni, sausage, peppers, onions, olives, mushrooms', 21.99, true, false, 2),
  ('item-2222-0006-0000-000000000006', 'a1b2c3d4-2222-2222-2222-222222222222', 'cat-2222-0003-0000-000000000003', 'Spaghetti Bolognese', 'Classic meat sauce with parmesan', 14.99, true, false, 1),
  ('item-2222-0007-0000-000000000007', 'a1b2c3d4-2222-2222-2222-222222222222', 'cat-2222-0003-0000-000000000003', 'Fettuccine Alfredo', 'Creamy parmesan sauce with grilled chicken', 16.99, true, false, 2),
  ('item-2222-0008-0000-000000000008', 'a1b2c3d4-2222-2222-2222-222222222222', 'cat-2222-0004-0000-000000000004', 'Garlic Bread', 'Toasted with garlic butter and herbs', 5.99, true, false, 1),
  ('item-2222-0009-0000-000000000009', 'a1b2c3d4-2222-2222-2222-222222222222', 'cat-2222-0004-0000-000000000004', 'Mozzarella Sticks', 'Breaded and fried, with marinara', 8.99, true, false, 2);

-- Sushi Master Items
INSERT INTO menu_items (id, restaurant_id, category_id, name, description, price, is_available, is_popular, sort_order) VALUES
  ('item-3333-0001-0000-000000000001', 'a1b2c3d4-3333-3333-3333-333333333333', 'cat-3333-0001-0000-000000000001', 'California Roll', 'Crab, avocado, cucumber, sesame seeds', 9.99, true, true, 1),
  ('item-3333-0002-0000-000000000002', 'a1b2c3d4-3333-3333-3333-333333333333', 'cat-3333-0001-0000-000000000001', 'Spicy Tuna Roll', 'Fresh tuna, spicy mayo, scallions', 12.99, true, true, 2),
  ('item-3333-0003-0000-000000000003', 'a1b2c3d4-3333-3333-3333-333333333333', 'cat-3333-0001-0000-000000000001', 'Dragon Roll', 'Eel, crab, avocado, eel sauce', 16.99, true, true, 3),
  ('item-3333-0004-0000-000000000004', 'a1b2c3d4-3333-3333-3333-333333333333', 'cat-3333-0001-0000-000000000001', 'Rainbow Roll', 'California roll topped with assorted sashimi', 18.99, true, false, 4),
  ('item-3333-0005-0000-000000000005', 'a1b2c3d4-3333-3333-3333-333333333333', 'cat-3333-0002-0000-000000000002', 'Salmon Nigiri (2pc)', 'Fresh Atlantic salmon over pressed rice', 7.99, true, false, 1),
  ('item-3333-0006-0000-000000000006', 'a1b2c3d4-3333-3333-3333-333333333333', 'cat-3333-0002-0000-000000000002', 'Tuna Sashimi (5pc)', 'Premium bluefin tuna slices', 14.99, true, false, 2),
  ('item-3333-0007-0000-000000000007', 'a1b2c3d4-3333-3333-3333-333333333333', 'cat-3333-0003-0000-000000000003', 'Teriyaki Chicken Bento', 'Grilled chicken, rice, salad, miso soup', 18.99, true, false, 1),
  ('item-3333-0008-0000-000000000008', 'a1b2c3d4-3333-3333-3333-333333333333', 'cat-3333-0004-0000-000000000004', 'Edamame', 'Steamed and salted soybeans', 5.99, true, false, 1),
  ('item-3333-0009-0000-000000000009', 'a1b2c3d4-3333-3333-3333-333333333333', 'cat-3333-0004-0000-000000000004', 'Gyoza (6pc)', 'Pan-fried pork dumplings', 8.99, true, false, 2);

-- Taco Fiesta Items
INSERT INTO menu_items (id, restaurant_id, category_id, name, description, price, is_available, is_popular, sort_order) VALUES
  ('item-4444-0001-0000-000000000001', 'a1b2c3d4-4444-4444-4444-444444444444', 'cat-4444-0001-0000-000000000001', 'Carne Asada Taco', 'Grilled steak, onions, cilantro, salsa verde', 4.99, true, true, 1),
  ('item-4444-0002-0000-000000000002', 'a1b2c3d4-4444-4444-4444-444444444444', 'cat-4444-0001-0000-000000000001', 'Al Pastor Taco', 'Marinated pork, pineapple, onions, cilantro', 4.49, true, true, 2),
  ('item-4444-0003-0000-000000000003', 'a1b2c3d4-4444-4444-4444-444444444444', 'cat-4444-0001-0000-000000000001', 'Chicken Taco', 'Grilled chicken, pico de gallo, crema', 3.99, true, false, 3),
  ('item-4444-0004-0000-000000000004', 'a1b2c3d4-4444-4444-4444-444444444444', 'cat-4444-0001-0000-000000000001', 'Fish Taco', 'Beer-battered fish, cabbage slaw, chipotle mayo', 5.49, true, false, 4),
  ('item-4444-0005-0000-000000000005', 'a1b2c3d4-4444-4444-4444-444444444444', 'cat-4444-0002-0000-000000000002', 'Carne Asada Burrito', 'Steak, rice, beans, cheese, guacamole, sour cream', 12.99, true, true, 1),
  ('item-4444-0006-0000-000000000006', 'a1b2c3d4-4444-4444-4444-444444444444', 'cat-4444-0002-0000-000000000002', 'California Burrito', 'Steak, fries, cheese, pico de gallo, guacamole', 13.99, true, true, 2),
  ('item-4444-0007-0000-000000000007', 'a1b2c3d4-4444-4444-4444-444444444444', 'cat-4444-0003-0000-000000000003', 'Chips & Guacamole', 'Fresh-made guacamole with tortilla chips', 7.99, true, false, 1),
  ('item-4444-0008-0000-000000000008', 'a1b2c3d4-4444-4444-4444-444444444444', 'cat-4444-0003-0000-000000000003', 'Mexican Rice', 'Tomato-seasoned rice', 3.99, true, false, 2);

-- Thai Orchid Items
INSERT INTO menu_items (id, restaurant_id, category_id, name, description, price, is_available, is_popular, sort_order) VALUES
  ('item-5555-0001-0000-000000000001', 'a1b2c3d4-5555-5555-5555-555555555555', 'cat-5555-0001-0000-000000000001', 'Green Curry', 'Coconut milk, bamboo shoots, basil, Thai eggplant', 15.99, true, true, 1),
  ('item-5555-0002-0000-000000000002', 'a1b2c3d4-5555-5555-5555-555555555555', 'cat-5555-0001-0000-000000000001', 'Red Curry', 'Coconut milk, bell peppers, bamboo, basil', 15.99, true, false, 2),
  ('item-5555-0003-0000-000000000003', 'a1b2c3d4-5555-5555-5555-555555555555', 'cat-5555-0001-0000-000000000001', 'Massaman Curry', 'Rich curry with potatoes, peanuts, onions', 16.99, true, true, 3),
  ('item-5555-0004-0000-000000000004', 'a1b2c3d4-5555-5555-5555-555555555555', 'cat-5555-0002-0000-000000000002', 'Pad Thai', 'Rice noodles, egg, bean sprouts, peanuts', 14.99, true, true, 1),
  ('item-5555-0005-0000-000000000005', 'a1b2c3d4-5555-5555-5555-555555555555', 'cat-5555-0002-0000-000000000002', 'Basil Stir Fry', 'Thai basil, chili, garlic, bell peppers', 14.99, true, false, 2),
  ('item-5555-0006-0000-000000000006', 'a1b2c3d4-5555-5555-5555-555555555555', 'cat-5555-0003-0000-000000000003', 'Pad See Ew', 'Wide rice noodles, Chinese broccoli, egg', 13.99, true, false, 1),
  ('item-5555-0007-0000-000000000007', 'a1b2c3d4-5555-5555-5555-555555555555', 'cat-5555-0004-0000-000000000004', 'Spring Rolls (4pc)', 'Crispy vegetable rolls with sweet chili sauce', 6.99, true, false, 1),
  ('item-5555-0008-0000-000000000008', 'a1b2c3d4-5555-5555-5555-555555555555', 'cat-5555-0004-0000-000000000004', 'Tom Yum Soup', 'Spicy and sour soup with shrimp', 8.99, true, true, 2);

-- Golden Dragon Items
INSERT INTO menu_items (id, restaurant_id, category_id, name, description, price, is_available, is_popular, sort_order) VALUES
  ('item-6666-0001-0000-000000000001', 'a1b2c3d4-6666-6666-6666-666666666666', 'cat-6666-0001-0000-000000000001', 'Pork Dumplings (6pc)', 'Steamed dumplings with ginger soy sauce', 8.99, true, true, 1),
  ('item-6666-0002-0000-000000000002', 'a1b2c3d4-6666-6666-6666-666666666666', 'cat-6666-0001-0000-000000000001', 'Shu Mai (4pc)', 'Shrimp and pork dumplings', 7.99, true, false, 2),
  ('item-6666-0003-0000-000000000003', 'a1b2c3d4-6666-6666-6666-666666666666', 'cat-6666-0001-0000-000000000001', 'BBQ Pork Buns (3pc)', 'Fluffy buns with sweet BBQ pork filling', 8.99, true, true, 3),
  ('item-6666-0004-0000-000000000004', 'a1b2c3d4-6666-6666-6666-666666666666', 'cat-6666-0002-0000-000000000002', 'Kung Pao Chicken', 'Diced chicken, peanuts, peppers in spicy sauce', 14.99, true, true, 1),
  ('item-6666-0005-0000-000000000005', 'a1b2c3d4-6666-6666-6666-666666666666', 'cat-6666-0002-0000-000000000002', 'Beef & Broccoli', 'Tender beef, broccoli in savory sauce', 15.99, true, false, 2),
  ('item-6666-0006-0000-000000000006', 'a1b2c3d4-6666-6666-6666-666666666666', 'cat-6666-0002-0000-000000000002', 'Sweet & Sour Pork', 'Crispy pork, pineapple, peppers', 14.99, true, false, 3),
  ('item-6666-0007-0000-000000000007', 'a1b2c3d4-6666-6666-6666-666666666666', 'cat-6666-0003-0000-000000000003', 'Fried Rice', 'Egg, vegetables, choice of protein', 12.99, true, true, 1),
  ('item-6666-0008-0000-000000000008', 'a1b2c3d4-6666-6666-6666-666666666666', 'cat-6666-0003-0000-000000000003', 'Lo Mein', 'Soft noodles with vegetables and protein', 13.99, true, false, 2);

-- ============================================
-- PROMO CODES
-- ============================================

INSERT INTO promo_codes (code, description, discount_type, discount_value, min_order_amount, max_uses, is_active, valid_from, valid_until) VALUES
  ('WELCOME20', 'Welcome discount - 20% off your first order', 'percentage', 20, 15.00, 1000, true, NOW(), NOW() + INTERVAL '90 days'),
  ('SAVE10', 'Save $10 on orders over $30', 'fixed', 10, 30.00, 500, true, NOW(), NOW() + INTERVAL '30 days'),
  ('FREESHIP', 'Free delivery on orders over $25', 'fixed', 5, 25.00, null, true, NOW(), NOW() + INTERVAL '60 days'),
  ('LUNCH15', 'Lunch special - 15% off between 11am-2pm', 'percentage', 15, 10.00, null, true, NOW(), NOW() + INTERVAL '30 days');

-- ============================================
-- DONE
-- ============================================

SELECT 'Seed data inserted successfully!' as result;
SELECT COUNT(*) as restaurant_count FROM restaurants;
SELECT COUNT(*) as category_count FROM menu_categories;
SELECT COUNT(*) as item_count FROM menu_items;
SELECT COUNT(*) as promo_count FROM promo_codes;
