# Execute SQL Schema - Step by Step

## ⚠️ IMPORTANT: Do NOT paste the filename. Paste the SQL code!

---

## Step 1: Open Supabase SQL Editor

1. Go to: https://app.supabase.com
2. Select your project: **v0-catalyst-connecting-opportunities**
3. Click **SQL Editor** in the left sidebar
4. Click **New Query** button (or "New Query" in the top-right)

---

## Step 2: Copy the SQL Code

Below is the **EXACT SQL CODE** you need to run. Copy everything from this block:

```sql
-- ============================================================================
-- OPPORTUNITY PLATFORM DATABASE SCHEMA
-- Execute this entire script in your Supabase SQL Editor
-- ============================================================================

-- 1. CREATE PROFILES TABLE (User Information)
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  first_name TEXT,
  last_name TEXT,
  email TEXT,
  bio TEXT,
  avatar_url TEXT,
  location TEXT,
  skills TEXT[] DEFAULT '{}',
  experience_level TEXT CHECK (experience_level IN ('beginner', 'intermediate', 'expert')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 2. CREATE OPPORTUNITIES TABLE (Job Listings)
CREATE TABLE IF NOT EXISTS public.opportunities (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  category TEXT NOT NULL,
  location TEXT,
  remote BOOLEAN DEFAULT FALSE,
  salary_min INTEGER,
  salary_max INTEGER,
  salary_currency TEXT DEFAULT 'USD',
  required_skills TEXT[] DEFAULT '{}',
  experience_level TEXT CHECK (experience_level IN ('beginner', 'intermediate', 'expert')),
  status TEXT CHECK (status IN ('open', 'closed', 'filled')) DEFAULT 'open',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  deadline TIMESTAMP WITH TIME ZONE,
  views_count INTEGER DEFAULT 0,
  applications_count INTEGER DEFAULT 0
);

-- 3. CREATE APPLICATIONS TABLE (Job Applications)
CREATE TABLE IF NOT EXISTS public.applications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  opportunity_id UUID NOT NULL REFERENCES public.opportunities(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  status TEXT CHECK (status IN ('pending', 'reviewed', 'rejected', 'accepted')) DEFAULT 'pending',
  cover_letter TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(opportunity_id, user_id)
);

-- 4. CREATE INTERACTIONS TABLE (Saves and Views)
CREATE TABLE IF NOT EXISTS public.interactions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  opportunity_id UUID NOT NULL REFERENCES public.opportunities(id) ON DELETE CASCADE,
  interaction_type TEXT CHECK (interaction_type IN ('save', 'view', 'share')) DEFAULT 'view',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(user_id, opportunity_id, interaction_type)
);

-- ============================================================================
-- ENABLE ROW LEVEL SECURITY (RLS)
-- ============================================================================

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.opportunities ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.applications ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.interactions ENABLE ROW LEVEL SECURITY;

-- ============================================================================
-- ROW LEVEL SECURITY POLICIES
-- ============================================================================

-- PROFILES POLICIES
CREATE POLICY "profiles_select_own" ON public.profiles FOR SELECT USING (auth.uid() = id);
CREATE POLICY "profiles_select_public" ON public.profiles FOR SELECT USING (TRUE);
CREATE POLICY "profiles_insert_own" ON public.profiles FOR INSERT WITH CHECK (auth.uid() = id);
CREATE POLICY "profiles_update_own" ON public.profiles FOR UPDATE USING (auth.uid() = id);

-- OPPORTUNITIES POLICIES
CREATE POLICY "opportunities_select_all" ON public.opportunities FOR SELECT USING (TRUE);
CREATE POLICY "opportunities_insert_own" ON public.opportunities FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "opportunities_update_own" ON public.opportunities FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "opportunities_delete_own" ON public.opportunities FOR DELETE USING (auth.uid() = user_id);

-- APPLICATIONS POLICIES
CREATE POLICY "applications_select_own_created" ON public.applications FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "applications_select_own_opportunity" ON public.applications FOR SELECT USING (
  auth.uid() = (SELECT user_id FROM public.opportunities WHERE id = opportunity_id)
);
CREATE POLICY "applications_insert_own" ON public.applications FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "applications_update_own" ON public.applications FOR UPDATE USING (auth.uid() = user_id);

-- INTERACTIONS POLICIES
CREATE POLICY "interactions_select_own" ON public.interactions FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "interactions_insert_own" ON public.interactions FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "interactions_delete_own" ON public.interactions FOR DELETE USING (auth.uid() = user_id);

-- ============================================================================
-- TRIGGER FUNCTION FOR AUTO-PROFILE CREATION
-- ============================================================================

CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, email, first_name, last_name)
  VALUES (
    new.id,
    new.email,
    COALESCE(new.raw_user_meta_data ->> 'first_name', ''),
    COALESCE(new.raw_user_meta_data ->> 'last_name', '')
  )
  ON CONFLICT (id) DO NOTHING;
  RETURN new;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_new_user();

-- ============================================================================
-- INDEXES FOR PERFORMANCE
-- ============================================================================

CREATE INDEX IF NOT EXISTS opportunities_user_id_idx ON public.opportunities(user_id);
CREATE INDEX IF NOT EXISTS opportunities_status_idx ON public.opportunities(status);
CREATE INDEX IF NOT EXISTS opportunities_created_at_idx ON public.opportunities(created_at DESC);
CREATE INDEX IF NOT EXISTS applications_opportunity_id_idx ON public.applications(opportunity_id);
CREATE INDEX IF NOT EXISTS applications_user_id_idx ON public.applications(user_id);
CREATE INDEX IF NOT EXISTS applications_status_idx ON public.applications(status);
CREATE INDEX IF NOT EXISTS interactions_user_id_idx ON public.interactions(user_id);
CREATE INDEX IF NOT EXISTS interactions_opportunity_id_idx ON public.interactions(opportunity_id);
```

---

## Step 3: Paste into Supabase

1. In the SQL Editor, **paste all of the code above** into the editor area
2. Click the blue **Run** button (or press `Ctrl+Enter` / `Cmd+Enter`)

---

## Step 4: Verify Success

You should see the following in green checkmarks:

✅ `CREATE TABLE public.profiles`
✅ `CREATE TABLE public.opportunities`
✅ `CREATE TABLE public.applications`
✅ `CREATE TABLE public.interactions`
✅ `ALTER TABLE`... (multiple times)
✅ `CREATE POLICY`... (multiple times)
✅ `CREATE TRIGGER`
✅ `CREATE INDEX`... (multiple times)

If you see any **red errors**, let me know what they say.

---

## Step 5: Verify Tables Were Created

1. Click **Table Editor** in the left sidebar
2. You should see these tables under "public":
   - `profiles`
   - `opportunities`
   - `applications`
   - `interactions`

If they're all there, you're done! ✅

---

## Common Issues

**Error: "syntax error"**
- Make sure you copied the SQL code (not the filename)
- Make sure you're pasting in the SQL Editor (not the search bar)

**Error: "table already exists"**
- This is fine! The script uses `IF NOT EXISTS` to avoid errors

**Error: "connection timeout"**
- Wait 30 seconds and try again

---

## Next: Test Your Setup

1. Go to your app: http://localhost:3000
2. Click **Sign Up** or go to http://localhost:3000/auth/sign-up
3. Create a test account
4. Confirm your email
5. You should be redirected to the home page

If authentication works, your database is set up correctly!

---

## Need Help?

If you hit any issues:
1. Take a screenshot of the error
2. Share it with me
3. I'll help you fix it
