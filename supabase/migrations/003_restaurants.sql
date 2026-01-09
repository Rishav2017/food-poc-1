-- Migration 003: Restaurants Table
-- Restaurant information and settings

CREATE TABLE restaurants (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  owner_id UUID REFERENCES profiles(id) ON DELETE SET NULL,
  name VARCHAR(255) NOT NULL,
  slug VARCHAR(255) UNIQUE NOT NULL,
  description TEXT,
  logo_url TEXT,
  cover_image_url TEXT,
  cuisine_type VARCHAR(50),
  address TEXT,
  coordinates GEOGRAPHY(POINT, 4326),
  phone VARCHAR(20),
  email VARCHAR(255),

  -- Ratings
  rating DECIMAL(2,1) DEFAULT 0,
  review_count INTEGER DEFAULT 0,

  -- Status
  status restaurant_status DEFAULT 'pending',
  is_active BOOLEAN DEFAULT FALSE,
  is_featured BOOLEAN DEFAULT FALSE,

  -- Operating info
  operating_hours JSONB DEFAULT '{}',
  delivery_radius_km DECIMAL(5,2) DEFAULT 10,
  minimum_order DECIMAL(10,2) DEFAULT 0,
  estimated_delivery_time VARCHAR(50) DEFAULT '30-45 min',

  -- Business
  commission_rate DECIMAL(5,2) DEFAULT 15,
  verification_tier verification_tier DEFAULT 'basic',

  -- Approval
  rejection_reason TEXT,
  rejected_at TIMESTAMPTZ,
  approved_at TIMESTAMPTZ,
  suspension_reason TEXT,
  suspended_at TIMESTAMPTZ,

  -- Metadata
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Indexes
CREATE INDEX idx_restaurants_slug ON restaurants(slug);
CREATE INDEX idx_restaurants_status ON restaurants(status);
CREATE INDEX idx_restaurants_cuisine ON restaurants(cuisine_type);
CREATE INDEX idx_restaurants_owner ON restaurants(owner_id);
CREATE INDEX idx_restaurants_location ON restaurants USING GIST(coordinates);

-- RLS
ALTER TABLE restaurants ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view active restaurants" ON restaurants
  FOR SELECT USING (status = 'active' AND is_active = TRUE);

CREATE POLICY "Owners can view their own restaurants" ON restaurants
  FOR SELECT USING (owner_id = auth.uid());

CREATE POLICY "Owners can update their own restaurants" ON restaurants
  FOR UPDATE USING (owner_id = auth.uid());

CREATE POLICY "Service role has full access to restaurants" ON restaurants
  FOR ALL USING (auth.role() = 'service_role');
