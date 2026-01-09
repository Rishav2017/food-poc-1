-- Migration 012: Admin Tables
-- Activity logs and platform settings

-- ============================================
-- ACTIVITY LOGS (Admin audit trail)
-- ============================================

CREATE TABLE activity_logs (
id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  admin_id UUID REFERENCES profiles(id) ON DELETE SET NULL,
  admin_name VARCHAR(255),
  action VARCHAR(100) NOT NULL,
  target_type VARCHAR(50),
  target_id UUID,
  details JSONB,
  ip_address INET,
  user_agent TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Indexes
CREATE INDEX idx_activity_logs_admin ON activity_logs(admin_id);
CREATE INDEX idx_activity_logs_created ON activity_logs(created_at DESC);

-- ============================================
-- PLATFORM SETTINGS
-- ============================================

CREATE TABLE platform_settings (
id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  key VARCHAR(100) UNIQUE NOT NULL,
  value JSONB NOT NULL,
  description TEXT,
  updated_by UUID REFERENCES profiles(id) ON DELETE SET NULL,
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Insert default settings
INSERT INTO platform_settings (key, value, description) VALUES
  ('default_commission_rate', '15', 'Default restaurant commission percentage'),
  ('base_delivery_fee', '2.99', 'Base delivery fee in dollars'),
  ('delivery_fee_per_km', '0.50', 'Additional fee per kilometer'),
  ('min_order_amount', '10', 'Platform minimum order amount'),
  ('max_delivery_radius', '15', 'Maximum delivery distance in km'),
  ('driver_payout_percentage', '80', 'Driver percentage of delivery fee'),
  ('tax_rate', '8.875', 'Tax percentage'),
  ('service_fee', '1.99', 'Platform service fee'),
  ('support_email', '"support@swiftbite.com"', 'Support email address'),
  ('support_phone', '"+1-800-SWIFT"', 'Support phone number');
