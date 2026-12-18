-- Run this SQL once in your Supabase Dashboard -> SQL Editor
-- Project: Care Heart Clinic

CREATE TABLE IF NOT EXISTS public.appointments (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  reference_number TEXT NOT NULL UNIQUE,
  status TEXT NOT NULL DEFAULT 'pending_confirmation',
  full_name TEXT NOT NULL,
  phone TEXT NOT NULL,
  email TEXT,
  age INTEGER NOT NULL CHECK (age >= 1 AND age <= 120),
  preferred_date DATE NOT NULL,
  preferred_time_slot TEXT NOT NULL,
  consultation_type TEXT NOT NULL,
  visit_type TEXT NOT NULL,
  reason TEXT NOT NULL,
  submitted_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.contact_enquiries (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  reference_number TEXT NOT NULL UNIQUE,
  status TEXT NOT NULL DEFAULT 'received',
  full_name TEXT NOT NULL,
  phone TEXT NOT NULL,
  email TEXT,
  message TEXT NOT NULL,
  submitted_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Enable Row Level Security so patient details cannot be read publicly
ALTER TABLE public.appointments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.contact_enquiries ENABLE ROW LEVEL SECURITY;

-- Allow insert-only submissions when using a publishable key, while blocking public reads/updates/deletes.
-- Server-side secret keys (sb_secret_...) bypass RLS safely on the backend.
DROP POLICY IF EXISTS "Allow public appointment intake insert" ON public.appointments;
CREATE POLICY "Allow public appointment intake insert"
  ON public.appointments
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

DROP POLICY IF EXISTS "Allow public contact intake insert" ON public.contact_enquiries;
CREATE POLICY "Allow public contact intake insert"
  ON public.contact_enquiries
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);
