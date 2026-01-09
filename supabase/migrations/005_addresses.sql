-- Migration 005: Addresses Table
-- User saved delivery addresses

CREATE TABLE addresses (
id UUID PRIMARY KEY DEFAULT gen_random_uuid(),  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  label address_label DEFAULT 'home',
  street VARCHAR(255) NOT NULL,
  apartment VARCHAR(100),
  city VARCHAR(100) NOT NULL,
  state VARCHAR(50),
  zip_code VARCHAR(20),
  country VARCHAR(50) DEFAULT 'USA',
  coordinates GEOGRAPHY(POINT, 4326),
  delivery_instructions TEXT,
  is_default BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Indexes
CREATE INDEX idx_addresses_user ON addresses(user_id);

-- RLS
ALTER TABLE addresses ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their own addresses" ON addresses
  FOR SELECT USING (user_id = auth.uid());

CREATE POLICY "Users can manage their own addresses" ON addresses
  FOR ALL USING (user_id = auth.uid());

CREATE POLICY "Service role has full access to addresses" ON addresses
  FOR ALL USING (auth.role() = 'service_role');
