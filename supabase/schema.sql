-- 暖爪领养 (Warm Paws Adoption) Supabase PostgreSQL Schema
-- Run this SQL in Supabase Dashboard -> SQL Editor

-- 1. Users table (phone-based adopter profile & preferences)
CREATE TABLE IF NOT EXISTS public.users (
  id TEXT PRIMARY KEY,
  phone TEXT UNIQUE,
  email TEXT UNIQUE,
  password_hash TEXT,
  name TEXT NOT NULL,
  bio TEXT NOT NULL DEFAULT '期待与毛孩子相遇',
  verified BOOLEAN NOT NULL DEFAULT TRUE,
  city TEXT NOT NULL DEFAULT '上海 · 徐汇区',
  district TEXT NOT NULL DEFAULT '徐汇区',
  theme TEXT NOT NULL DEFAULT 'warm' CHECK (theme IN ('warm', 'nature')),
  notify_push BOOLEAN NOT NULL DEFAULT TRUE,
  avatar_warm TEXT NOT NULL,
  avatar_nature TEXT NOT NULL,
  header_avatar_warm TEXT NOT NULL,
  header_avatar_nature TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 2. Shelters table
CREATE TABLE IF NOT EXISTS public.shelters (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  verified BOOLEAN NOT NULL DEFAULT FALSE,
  badge_text TEXT NOT NULL,
  reply_rate_text TEXT NOT NULL,
  avatar_warm TEXT NOT NULL,
  avatar_nature TEXT NOT NULL,
  address TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 3. Pets table
CREATE TABLE IF NOT EXISTS public.pets (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  species TEXT NOT NULL CHECK (species IN ('cat', 'dog', 'small')),
  breed TEXT NOT NULL,
  gender TEXT NOT NULL CHECK (gender IN ('male', 'female')),
  age TEXT NOT NULL,
  distance TEXT NOT NULL,
  city_district TEXT NOT NULL,
  tags TEXT[] NOT NULL DEFAULT '{}',
  health_vaccinated BOOLEAN NOT NULL DEFAULT TRUE,
  health_neutered BOOLEAN NOT NULL DEFAULT FALSE,
  health_dewormed BOOLEAN NOT NULL DEFAULT TRUE,
  story TEXT NOT NULL,
  cover_image TEXT NOT NULL,
  gallery TEXT[] NOT NULL DEFAULT '{}',
  shelter_id TEXT NOT NULL REFERENCES public.shelters(id) ON DELETE CASCADE,
  featured_in_application BOOLEAN NOT NULL DEFAULT FALSE,
  status TEXT NOT NULL DEFAULT 'available' CHECK (status IN ('available', 'pending', 'adopted')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_pets_species ON public.pets(species);
CREATE INDEX IF NOT EXISTS idx_pets_shelter_id ON public.pets(shelter_id);

-- 4. Favorites table
CREATE TABLE IF NOT EXISTS public.favorites (
  user_id TEXT NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  pet_id TEXT NOT NULL REFERENCES public.pets(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  PRIMARY KEY (user_id, pet_id)
);

CREATE INDEX IF NOT EXISTS idx_favorites_user_id ON public.favorites(user_id);

-- 5. Adoption Applications table
CREATE TABLE IF NOT EXISTS public.adoption_applications (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  pet_id TEXT NOT NULL REFERENCES public.pets(id) ON DELETE CASCADE,
  pet_name TEXT NOT NULL,
  pet_thumb TEXT NOT NULL,
  pet_breed_age TEXT NOT NULL,
  shelter_name TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'reviewing', 'interview', 'approved', 'rejected', 'adopted')),
  status_label TEXT NOT NULL,
  estimate_text TEXT NOT NULL,
  current_step INTEGER NOT NULL DEFAULT 2 CHECK (current_step BETWEEN 1 AND 4),
  applicant_name TEXT NOT NULL,
  applicant_phone TEXT NOT NULL,
  housing_type TEXT NOT NULL,
  experience TEXT NOT NULL,
  family_consent BOOLEAN NOT NULL DEFAULT TRUE,
  daily_routine TEXT NOT NULL,
  balcony_safe TEXT NOT NULL,
  monthly_budget TEXT NOT NULL,
  emergency_plan TEXT NOT NULL DEFAULT '家人可协助照看',
  visit_slot TEXT NOT NULL,
  submitted_at TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (user_id, pet_id)
);

CREATE INDEX IF NOT EXISTS idx_applications_user_id ON public.adoption_applications(user_id);

-- 6. Appointments table
CREATE TABLE IF NOT EXISTS public.appointments (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  subtitle TEXT NOT NULL,
  time_badge TEXT NOT NULL,
  status_text TEXT NOT NULL,
  is_confirmed BOOLEAN NOT NULL DEFAULT FALSE,
  pet_id TEXT NOT NULL REFERENCES public.pets(id) ON DELETE CASCADE,
  pet_name TEXT NOT NULL,
  pet_thumb TEXT NOT NULL,
  shelter_id TEXT NOT NULL,
  location TEXT NOT NULL,
  notes TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_appointments_user_id ON public.appointments(user_id);

-- 7. Conversations table
CREATE TABLE IF NOT EXISTS public.conversations (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  shelter_id TEXT NOT NULL,
  title TEXT NOT NULL,
  verified BOOLEAN NOT NULL DEFAULT FALSE,
  tag TEXT,
  tag_variant TEXT CHECK (tag_variant IN ('personal', 'system')),
  avatar_warm TEXT,
  avatar_nature TEXT,
  is_system BOOLEAN NOT NULL DEFAULT FALSE,
  last_message TEXT NOT NULL DEFAULT '',
  time_label TEXT NOT NULL DEFAULT '',
  unread_count INTEGER NOT NULL DEFAULT 0,
  search_keywords TEXT NOT NULL DEFAULT '',
  pet_id TEXT,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_conversations_user_id ON public.conversations(user_id);

-- 8. Messages table
CREATE TABLE IF NOT EXISTS public.messages (
  id TEXT PRIMARY KEY,
  conversation_id TEXT NOT NULL REFERENCES public.conversations(id) ON DELETE CASCADE,
  sender TEXT NOT NULL CHECK (sender IN ('me', 'them', 'system')),
  text TEXT NOT NULL,
  timestamp TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_messages_conversation_id ON public.messages(conversation_id);

-- 9. Shelter Join Requests table
CREATE TABLE IF NOT EXISTS public.shelter_join_requests (
  id TEXT PRIMARY KEY,
  user_id TEXT REFERENCES public.users(id) ON DELETE SET NULL,
  org_name TEXT NOT NULL,
  contact TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Enable Row Level Security (RLS)
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.shelters ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.pets ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.favorites ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.adoption_applications ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.appointments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.conversations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.shelter_join_requests ENABLE ROW LEVEL SECURITY;

-- Public catalog read policies (shelters & pets)
DROP POLICY IF EXISTS "Public read shelters" ON public.shelters;
CREATE POLICY "Public read shelters" ON public.shelters
  FOR SELECT USING (true);

DROP POLICY IF EXISTS "Public read pets" ON public.pets;
CREATE POLICY "Public read pets" ON public.pets
  FOR SELECT USING (true);

-- NOTE: The Express backend connects using SUPABASE_SERVICE_ROLE_KEY,
-- which securely enforces user scoping on the server while bypassing RLS.
