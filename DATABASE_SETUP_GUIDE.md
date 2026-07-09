# Database Setup Guide for Opportunity Connection Platform

## Overview

This guide walks you through setting up the Supabase database for your opportunity-connecting platform. The schema includes tables for user profiles, opportunities/jobs, applications, and interactions (saves/views).

## Architecture

### Tables

1. **profiles** - User information
   - Stores user profile data, skills, and experience level
   - Auto-created when a user signs up
   - Row Level Security (RLS) enforced

2. **opportunities** - Job/opportunity listings
   - Created by recruiters/employers
   - Includes salary, location, remote status, required skills
   - Tracks views and applications count
   - RLS: Only the creator can edit/delete

3. **applications** - Job applications
   - Created when a user applies to an opportunity
   - Tracks application status (pending, reviewed, rejected, accepted)
   - RLS: User sees their own applications; opportunity creator sees received applications

4. **interactions** - User engagement tracking
   - Tracks saves, views, and shares
   - RLS: Each user only sees their own interactions

## Setup Instructions

### Step 1: Run the SQL Schema

1. Go to your Supabase project dashboard
2. Navigate to the **SQL Editor**
3. Click **New Query**
4. Copy the entire contents of `/database_setup.sql` from this project
5. Paste it into the SQL Editor
6. Click **Run**

This creates all tables, enables RLS, creates policies, sets up triggers, and creates indexes.

### Step 2: Verify Environment Variables

Make sure these environment variables are set in your Vercel project:

```
NEXT_PUBLIC_SUPABASE_URL=your-project-url.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

These should already be set if you connected the Supabase integration via v0.

### Step 3: Test the Authentication Flow

1. Start your dev server: `pnpm dev`
2. Navigate to `/auth/sign-up`
3. Create a test account
4. You should be redirected to the home page after confirmation
5. A profile should be automatically created in the `profiles` table

## Important Notes

### Row Level Security (RLS)

All tables have RLS enabled. This means:
- Users can only see/modify their own data (with some exceptions)
- Opportunities are visible to all, but only editable by the creator
- Applications follow the same pattern

### Email Confirmation

By default, Supabase requires users to confirm their email before they can write to RLS-protected tables. This is handled automatically by the `handle_new_user()` trigger function which uses `SECURITY DEFINER` to bypass RLS.

### Database Queries

Use the Supabase clients in your code:

```typescript
// Client-side
import { createClient } from "@/lib/supabase/client"

// Server-side
import { createClient } from "@/lib/supabase/server"
```

## Using the Database in Your App

### Example: Fetching Opportunities

```typescript
import { createClient } from '@/lib/supabase/client'

const supabase = createClient()

// Fetch all open opportunities
const { data: opportunities } = await supabase
  .from('opportunities')
  .select('*')
  .eq('status', 'open')
  .order('created_at', { ascending: false })
```

### Example: Creating an Opportunity

```typescript
import { createClient } from '@/lib/supabase/server'

const supabase = await createClient()
const { data: { user } } = await supabase.auth.getUser()

const { data, error } = await supabase
  .from('opportunities')
  .insert([
    {
      user_id: user.id,
      title: 'Senior React Developer',
      description: '...',
      category: 'engineering',
      required_skills: ['React', 'TypeScript', 'Node.js']
    }
  ])
```

### Example: Getting User's Profile

```typescript
const { data: profile } = await supabase
  .from('profiles')
  .select('*')
  .single()
```

## Troubleshooting

### "Connection terminated" errors
This is a temporary Supabase issue. Try running the SQL script again in smaller chunks.

### RLS policy errors
Make sure you're authenticated before performing operations. Check that your user session is valid.

### Profile not created after signup
Ensure the `handle_new_user()` trigger is working. Check Supabase logs for any errors.

## Next Steps

Once the database is set up:

1. Build out the UI components for opportunity listing
2. Create pages for job seekers to browse and apply
3. Create pages for recruiters to post and manage opportunities
4. Add filtering, searching, and sorting capabilities
5. Implement notifications for applications

## Reference

For more information on using Supabase with Next.js:
- [Supabase Next.js Guide](https://supabase.com/docs/guides/getting-started/quickstarts/nextjs)
- [Row Level Security](https://supabase.com/docs/guides/database/postgres/row-level-security)
