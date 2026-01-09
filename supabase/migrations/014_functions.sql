-- Migration 014: Functions and Triggers
-- Database functions for common operations

-- ============================================
-- UPDATE TIMESTAMP FUNCTION
-- ============================================

CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- ============================================
-- NEARBY RESTAURANTS FUNCTION
-- ============================================

CREATE OR REPLACE FUNCTION nearby_restaurants(
  lat FLOAT,
  lng FLOAT,
  radius_km FLOAT DEFAULT 10
)
RETURNS SETOF restaurants AS $$
BEGIN
  RETURN QUERY
  SELECT *
  FROM restaurants
  WHERE is_active = TRUE
    AND status = 'active'
    AND ST_DWithin(
      coordinates::geography,
      ST_MakePoint(lng, lat)::geography,
      radius_km * 1000
    )
  ORDER BY coordinates <-> ST_MakePoint(lng, lat)::geography;
END;
$$ LANGUAGE plpgsql;

-- ============================================
-- AVAILABLE DELIVERIES FUNCTION
-- ============================================

CREATE OR REPLACE FUNCTION available_deliveries(
  driver_lat FLOAT,
  driver_lng FLOAT,
  radius_km FLOAT DEFAULT 5
)
RETURNS TABLE (
  order_id UUID,
  restaurant_name VARCHAR,
  pickup_address TEXT,
  delivery_address JSONB,
  total DECIMAL,
  distance_km FLOAT
) AS $$
BEGIN
  RETURN QUERY
  SELECT
    o.id as order_id,
    r.name as restaurant_name,
    r.address as pickup_address,
    o.delivery_address,
    o.total,
    ST_Distance(
      r.coordinates::geography,
      ST_MakePoint(driver_lng, driver_lat)::geography
    ) / 1000 as distance_km
  FROM orders o
  JOIN restaurants r ON o.restaurant_id = r.id
  WHERE o.status = 'ready'
    AND o.driver_id IS NULL
    AND ST_DWithin(
      r.coordinates::geography,
      ST_MakePoint(driver_lng, driver_lat)::geography,
      radius_km * 1000
    )
  ORDER BY distance_km ASC;
END;
$$ LANGUAGE plpgsql;

-- ============================================
-- SET DEFAULT ADDRESS FUNCTION
-- ============================================

CREATE OR REPLACE FUNCTION set_default_address(
  p_user_id UUID,
  p_address_id UUID
)
RETURNS VOID AS $$
BEGIN
  UPDATE addresses SET is_default = FALSE WHERE user_id = p_user_id;
  UPDATE addresses SET is_default = TRUE WHERE id = p_address_id AND user_id = p_user_id;
END;
$$ LANGUAGE plpgsql;

-- ============================================
-- TRIGGERS
-- ============================================

CREATE TRIGGER update_profiles_updated_at
  BEFORE UPDATE ON profiles
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_restaurants_updated_at
  BEFORE UPDATE ON restaurants
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_menu_categories_updated_at
  BEFORE UPDATE ON menu_categories
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_menu_items_updated_at
  BEFORE UPDATE ON menu_items
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_orders_updated_at
  BEFORE UPDATE ON orders
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_reviews_updated_at
  BEFORE UPDATE ON reviews
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_promo_codes_updated_at
  BEFORE UPDATE ON promo_codes
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_disputes_updated_at
  BEFORE UPDATE ON disputes
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_addresses_updated_at
  BEFORE UPDATE ON addresses
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
