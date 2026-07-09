# Quick Reference - Backend Setup

## Database Tables

### profiles
```
id (UUID, PK) → user_id
first_name, last_name, email, bio
avatar_url, location, skills[], experience_level
created_at, updated_at
```

### opportunities
```
id (UUID, PK)
user_id (FK → auth.users)
title, description, category
location, remote, salary_min, salary_max
required_skills[], experience_level
status (open/closed/filled)
created_at, updated_at, deadline
views_count, applications_count
```

### applications
```
id (UUID, PK)
opportunity_id (FK → opportunities)
user_id (FK → auth.users)
status (pending/reviewed/rejected/accepted)
cover_letter
created_at, updated_at
UNIQUE(opportunity_id, user_id)
```

### interactions
```
id (UUID, PK)
user_id (FK → auth.users)
opportunity_id (FK → opportunities)
interaction_type (save/view/share)
created_at
UNIQUE(user_id, opportunity_id, interaction_type)
```

## Common Queries

### Get all opportunities
```typescript
import { getOpportunities } from '@/lib/supabase/helpers'

const opportunities = await getOpportunities({
  status: 'open',
  limit: 10
})
```

### Create opportunity
```typescript
import { createOpportunity } from '@/lib/supabase/helpers'

const newOpp = await createOpportunity({
  title: 'Senior Developer',
  description: '...',
  category: 'engineering',
  remote: true,
  salary_min: 100000
})
```

### Apply to opportunity
```typescript
import { applyToOpportunity } from '@/lib/supabase/helpers'

await applyToOpportunity(opportunityId, 'My cover letter...')
```

### Get user's applications
```typescript
import { getUserApplications } from '@/lib/supabase/helpers'

const applications = await getUserApplications()
```

### Save opportunity
```typescript
import { saveOpportunity } from '@/lib/supabase/helpers'

await saveOpportunity(opportunityId)
```

### Get saved opportunities
```typescript
import { getSavedOpportunities } from '@/lib/supabase/helpers'

const saved = await getSavedOpportunities()
```

### Update profile
```typescript
import { updateProfile } from '@/lib/supabase/helpers'

await updateProfile({
  first_name: 'John',
  skills: ['React', 'TypeScript'],
  bio: 'Full-stack developer'
})
```

## Authentication

### Sign up
```typescript
import { createClient } from '@/lib/supabase/client'

const supabase = createClient()
const { data, error } = await supabase.auth.signUp({
  email: 'user@example.com',
  password: 'password123',
  options: {
    emailRedirectTo: `${window.location.origin}/auth/callback`,
    data: {
      first_name: 'John',
      last_name: 'Doe'
    }
  }
})
```

### Sign in
```typescript
const { data, error } = await supabase.auth.signInWithPassword({
  email: 'user@example.com',
  password: 'password123'
})
```

### Get current user
```typescript
const { data: { user } } = await supabase.auth.getUser()
```

### Sign out
```typescript
await supabase.auth.signOut()
```

## File Structure

```
lib/supabase/
  ├── client.ts       # Browser client
  ├── server.ts       # Server client  
  ├── proxy.ts        # Session proxy
  └── helpers.ts      # Helper functions ← Use this!

app/auth/
  ├── login/page.tsx
  ├── sign-up/page.tsx
  └── callback/route.ts

middleware.ts          # Session handling
database_setup.sql     # Schema
```

## Environment Setup

Your env vars should be set (from Supabase integration):
```
NEXT_PUBLIC_SUPABASE_URL
NEXT_PUBLIC_SUPABASE_ANON_KEY
```

## Common Patterns

### Server Component
```typescript
import { createClient } from '@/lib/supabase/server'

export default async function Page() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  
  // Fetch data as server component
  const { data } = await supabase.from('table').select()
  
  return <div>{/* ... */}</div>
}
```

### Client Component
```typescript
'use client'

import { createClient } from '@/lib/supabase/client'
import { useEffect, useState } from 'react'

export default function Component() {
  const [data, setData] = useState(null)
  
  useEffect(() => {
    const supabase = createClient()
    supabase.from('table').select().then(result => {
      setData(result.data)
    })
  }, [])
  
  return <div>{/* ... */}</div>
}
```

## Row Level Security (RLS)

User can only see/modify:
- ✅ Their own profile
- ✅ All opportunities (view only)
- ✅ Opportunities they created (full access)
- ✅ Their own applications
- ✅ Applications for opportunities they created
- ✅ Their own saved items

## Indexes for Performance

Created on:
- opportunities.user_id
- opportunities.status
- opportunities.created_at (DESC)
- applications.opportunity_id
- applications.user_id
- applications.status
- interactions.user_id
- interactions.opportunity_id

## Database Triggers

**on_auth_user_created** - Automatically creates a profile when user signs up

## Next: Build Features

1. Opportunity listing page
2. Opportunity detail page
3. Search & filters
4. Application form
5. User profile
6. Dashboard

See `DATABASE_SETUP_GUIDE.md` for more details.
