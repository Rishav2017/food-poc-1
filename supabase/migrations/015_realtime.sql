-- Migration 015: Realtime Subscriptions
-- Enable realtime for live tracking

ALTER PUBLICATION supabase_realtime ADD TABLE orders;
ALTER PUBLICATION supabase_realtime ADD TABLE driver_locations;
ALTER PUBLICATION supabase_realtime ADD TABLE notifications;
