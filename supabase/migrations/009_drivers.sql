-- Migration 009: Driver Locations
-- Real-time driver GPS tracking

CREATE TABLE driver_locations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  driver_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  location GEOGRAPHY(POINT, 4326) NOT NULL,
  heading DECIMAL(5,2),
  speed DECIMAL(5,2),
  accuracy DECIMAL(10,2),
  recorded_at TIMESTAMPTZ DEFAULT NOW(),

  UNIQUE(driver_id)
);

-- Indexes
CREATE INDEX idx_driver_locations_location ON driver_locations USING GIST(location);

-- RLS
ALTER TABLE driver_locations ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Service role has full access to driver_locations" ON driver_locations
  FOR ALL USING (auth.role() = 'service_role');
