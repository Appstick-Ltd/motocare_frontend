-- =================================================================
-- Migration: Waitlist for the website
-- Email addresses of visitors who asked for one message: when the
-- iPhone app or Moto AI is out, or for service tips.
-- =================================================================

CREATE TABLE IF NOT EXISTS public.waitlist (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT NOT NULL CHECK (char_length(email) <= 254),
  topic TEXT NOT NULL CHECK (topic IN ('iphone', 'moto_ai', 'service_tips')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (email, topic)
);

-- For the limit of new addresses per minute.
CREATE INDEX IF NOT EXISTS idx_waitlist_created_at ON public.waitlist (created_at DESC);

-- No policy on purpose: only the server (service role) can read or write here,
-- neither a visitor nor a signed-in user of the app.
ALTER TABLE public.waitlist ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.waitlist FROM anon, authenticated;
GRANT ALL ON public.waitlist TO service_role;
