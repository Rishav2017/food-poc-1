-- Migration 001: Extensions and Enums
-- Enable required extensions and create enum types

-- ============================================
-- EXTENSIONS
-- ============================================

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "postgis";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- ============================================
-- ENUMS
-- ============================================

CREATE TYPE user_role AS ENUM ('customer', 'restaurant_owner', 'driver', 'admin');
CREATE TYPE order_status AS ENUM ('pending', 'accepted', 'preparing', 'ready', 'picked_up', 'delivered', 'cancelled', 'rejected');
CREATE TYPE restaurant_status AS ENUM ('pending', 'active', 'suspended', 'rejected');
CREATE TYPE verification_tier AS ENUM ('basic', 'enhanced', 'premium');
CREATE TYPE dispute_status AS ENUM ('open', 'investigating', 'resolved', 'rejected');
CREATE TYPE discount_type AS ENUM ('percentage', 'fixed');
CREATE TYPE address_label AS ENUM ('home', 'work', 'other');
