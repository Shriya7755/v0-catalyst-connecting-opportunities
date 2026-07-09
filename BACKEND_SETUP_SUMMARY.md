# Backend Database Setup - Summary

## ✅ What's Been Set Up

### 1. Database Schema
Created 4 main tables with proper relationships and constraints:
- **profiles** - User accounts and personal information
- **opportunities** - Job/opportunity listings
- **applications** - Applications submitted to opportunities
- **interactions** - Saves, views, and shares tracking

### 2. Security
- Row Level Security (RLS) enabled on all tables
- RLS policies configured to protect user data
- Automatic profile creation on user signup via database trigger
- Secure queries that respect user authentication

### 3. Supabase Integration
- Installed `@supabase/supabase-js` and `@supabase/ssr` packages
- Created client utilities in `/lib/supabase/client.ts`
- Created server utilities in `/lib/supabase/server.ts`
- Created proxy utilities in `/lib/supabase/proxy.ts`
- Added middleware for session management in `/middleware.ts`

### 4. Authentication Routes
- `/auth/login` - Login page
- `/auth/sign-up` - Sign up page  
- `/auth/callback` - OAuth/email confirmation callback handler

### 5. Documentation
- `database_setup.sql` - Complete SQL schema to run in Supabase
- `DATABASE_SETUP_GUIDE.md` - Detailed setup and usage guide

## 🚀 Next Steps

### Step 1: Execute the SQL Schema
1. Open your Supabase dashboard
2. Go to SQL Editor
3. Run the entire `database_setup.sql` script
4. Verify all tables are created successfully

### Step 2: Test Authentication
1. Start the dev server: `pnpm dev`
2. Visit `/auth/sign-up` and create a test account
3. Confirm the test account creation
4. You should be redirected to the home page

### Step 3: Build Features
Once the database is ready, you can:
- Create opportunity listing pages
- Build search and filtering
- Implement application submission flow
- Add profile management
- Create recruiter dashboard

## 📊 Database Schema Overview

```
User Signs Up → Auto-create Profile → Can Apply to Opportunities
                                    → Can Save Opportunities
                                    → Can Post Opportunities (if recruiter)
```

### Key Relationships
- Users ↔ Profiles (1:1)
- Users ↔ Opportunities (1:N) - user can create multiple opportunities
- Users ↔ Applications (1:N) - user can apply to multiple opportunities
- Opportunities ↔ Applications (1:N) - opportunity has many applications
- Users ↔ Interactions (1:N) - user has many interactions

## 🔒 Security Features

### Row Level Security (RLS)
- **Profiles**: Users can view all profiles, edit only their own
- **Opportunities**: Anyone can view, only creator can edit/delete
- **Applications**: Job seekers see their applications, recruiters see applications for their opportunities
- **Interactions**: Users only see their own interactions

### Data Protection
- Foreign key constraints ensure referential integrity
- ON DELETE CASCADE removes user data when account is deleted
- Unique constraints prevent duplicate applications

## 📝 Environment Variables

Required (should already be set from Supabase integration):
```
NEXT_PUBLIC_SUPABASE_URL=your-supabase-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

## 🛠️ File Structure

```
/lib/supabase/
  ├── client.ts         # Browser client
  ├── server.ts         # Server client
  └── proxy.ts          # Session proxy handler

/app/auth/
  ├── login/            # Login page
  ├── sign-up/          # Sign up page
  └── callback/route.ts # Auth callback handler

/
├── middleware.ts           # Session management
├── database_setup.sql      # SQL schema
└── DATABASE_SETUP_GUIDE.md # Full setup guide
```

## 📚 Usage Examples

### Fetch all opportunities
```typescript
const { data } = await supabase
  .from('opportunities')
  .select('*')
  .eq('status', 'open')
```

### Apply to an opportunity
```typescript
const { data } = await supabase
  .from('applications')
  .insert({
    user_id: currentUser.id,
    opportunity_id: opportunityId,
    cover_letter: '...'
  })
```

### Get user profile
```typescript
const { data: profile } = await supabase
  .from('profiles')
  .select('*')
  .single()
```

## ✨ Features Ready to Build

- [ ] Opportunity listing page
- [ ] Search and filtering
- [ ] Application form
- [ ] User profile management
- [ ] Recruiter dashboard
- [ ] Email notifications
- [ ] Saved opportunities

---

**Need help?** Refer to `DATABASE_SETUP_GUIDE.md` for detailed instructions.
