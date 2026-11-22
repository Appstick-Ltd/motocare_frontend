-- =================================================================
-- Migration: Add user last active country & timestamp tracking
-- Designed for MotoCare App & Admin Dashboard telemetry
-- =================================================================

-- 1. Add tracking columns to profiles table if they do not exist
ALTER TABLE public.profiles 
ADD COLUMN IF NOT EXISTS last_active_country TEXT,
ADD COLUMN IF NOT EXISTS last_active_at TIMESTAMPTZ DEFAULT NOW();

-- 2. Performance indexes for ordering and filtering by activity
CREATE INDEX IF NOT EXISTS idx_profiles_last_active_at 
ON public.profiles (last_active_at DESC);

CREATE INDEX IF NOT EXISTS idx_profiles_last_active_country 
ON public.profiles (last_active_country);

-- 3. Helpful documentation comments
COMMENT ON COLUMN public.profiles.last_active_country IS 'ISO country code or country name where the user last opened or used the MotoCare mobile app';
COMMENT ON COLUMN public.profiles.last_active_at IS 'Timestamp in UTC of the user''s last recorded activity in the app';
