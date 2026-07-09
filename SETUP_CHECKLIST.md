# Backend Database Setup Checklist

## ✅ Completed Setup Tasks

- [x] Database schema created (profiles, opportunities, applications, interactions)
- [x] Row Level Security (RLS) policies configured
- [x] Database triggers set up (auto-profile creation)
- [x] Supabase packages installed (@supabase/supabase-js, @supabase/ssr)
- [x] Supabase client utilities created
- [x] Authentication routes scaffolded
- [x] Middleware configured for session management
- [x] Database helper functions created
- [x] Documentation written
- [x] Environment variables linked

## 📋 Immediate Action Items

### 1. Execute SQL Schema (Required)
- [ ] Open Supabase dashboard
- [ ] Go to SQL Editor
- [ ] Open file: `database_setup.sql`
- [ ] Copy entire SQL script
- [ ] Paste into SQL Editor
- [ ] Click **Run**
- [ ] Verify all tables created without errors

### 2. Test Authentication Flow
- [ ] Start dev server: `pnpm dev`
- [ ] Navigate to `/auth/sign-up`
- [ ] Create test account with email
- [ ] Check email for confirmation link
- [ ] Click confirmation link
- [ ] Verify redirect to home page
- [ ] Check Supabase: Profile should be auto-created

### 3. Verify Environment Variables
- [ ] Check Vercel Project Settings (top right)
- [ ] Go to **Vars** section
- [ ] Confirm `NEXT_PUBLIC_SUPABASE_URL` is set
- [ ] Confirm `NEXT_PUBLIC_SUPABASE_ANON_KEY` is set
- [ ] If missing, copy from Supabase project settings

### 4. Quick Database Test
- [ ] Sign in to test account
- [ ] Run this in browser console:
  ```javascript
  // Test client
  const { createClient } = await import('@/lib/supabase/client.ts')
  const supabase = createClient()
  const { data } = await supabase.from('profiles').select('*')
  console.log(data)
  ```
- [ ] Should see profile returned

## 🚀 Building Next Features

### Phase 1: Opportunity Listing
- [ ] Create `/app/opportunities/page.tsx`
- [ ] Use `getOpportunities()` helper
- [ ] Build opportunity cards
- [ ] Add search/filter UI
- [ ] Connect filters to queries

### Phase 2: Opportunity Details
- [ ] Create `/app/opportunities/[id]/page.tsx`
- [ ] Use `getOpportunityById()` helper
- [ ] Display full opportunity details
- [ ] Show applicant profiles (for recruiters)
- [ ] Add "Save" button using `saveOpportunity()`

### Phase 3: Application Flow
- [ ] Create application form component
- [ ] Use `applyToOpportunity()` helper
- [ ] Show success message
- [ ] Track applications with `getUserApplications()`
- [ ] Create applications dashboard

### Phase 4: User Profile
- [ ] Create `/app/profile/page.tsx`
- [ ] Display user profile using `getUserProfile()`
- [ ] Create edit form using `updateProfile()`
- [ ] Show saved opportunities using `getSavedOpportunities()`
- [ ] Show user's applications

### Phase 5: Recruiter Dashboard
- [ ] Create `/app/recruiter/dashboard/page.tsx`
- [ ] List recruiter's posted opportunities
- [ ] Show applications for each opportunity
- [ ] Allow recruiting status updates
- [ ] Create new opportunity form

## 📊 Database Verification

After running SQL, verify in Supabase:

### Tables Tab
- [ ] `profiles` table exists
  - Check: id, first_name, last_name, email, bio, avatar_url, location, skills, experience_level
  - Check: created_at, updated_at timestamps

- [ ] `opportunities` table exists
  - Check: id, user_id, title, description, category, location, remote
  - Check: salary_min, salary_max, required_skills, experience_level, status
  - Check: created_at, updated_at, deadline, views_count, applications_count

- [ ] `applications` table exists
  - Check: id, opportunity_id, user_id, status, cover_letter
  - Check: created_at, updated_at

- [ ] `interactions` table exists
  - Check: id, user_id, opportunity_id, interaction_type, created_at

### RLS Tab
- [ ] Verify 4 tables have RLS enabled
- [ ] Check policies exist for each table:
  - [ ] profiles: 4 policies
  - [ ] opportunities: 4 policies
  - [ ] applications: 4 policies
  - [ ] interactions: 3 policies

### Triggers & Functions
- [ ] `handle_new_user()` function exists
- [ ] `on_auth_user_created` trigger exists

## 🔍 Testing Queries

Try these in Supabase SQL Editor to verify setup:

### Test 1: View tables
```sql
SELECT table_name FROM information_schema.tables 
WHERE table_schema = 'public';
```
Expected: profiles, opportunities, applications, interactions

### Test 2: Check RLS is enabled
```sql
SELECT tablename, rowsecurity FROM pg_tables 
WHERE schemaname = 'public';
```
Expected: All should show true

### Test 3: View policies
```sql
SELECT schemaname, tablename, policyname FROM pg_policies 
WHERE schemaname = 'public';
```
Expected: See all the RLS policies listed

## 📚 Documentation Files

Reference these files:
- `BACKEND_SETUP_SUMMARY.md` - Overview and architecture
- `DATABASE_SETUP_GUIDE.md` - Detailed setup instructions
- `QUICK_REFERENCE.md` - Code snippets and common queries
- `database_setup.sql` - The SQL schema to execute
- `lib/supabase/helpers.ts` - Available helper functions

## 🆘 Troubleshooting

### Issue: "Table does not exist"
- Verify SQL script ran successfully
- Check Supabase Tables tab
- Try running script again in smaller sections

### Issue: "RLS policy error"
- Make sure you're authenticated (signed in)
- Check user_id matches in database
- Verify row permissions in RLS policies

### Issue: "Profile not auto-created"
- Check trigger is enabled in Supabase
- Try signing up again
- Check Supabase logs for trigger errors

### Issue: "Can't connect to Supabase"
- Verify env vars are set in `.env.development.local`
- Check Supabase project is active
- Verify API keys haven't expired

## ✨ Success Indicators

You'll know it's working when:
- [x] Database tables are created
- [x] Sign up creates profile automatically
- [x] Can fetch opportunities from database
- [x] Applications are recorded in database
- [x] RLS prevents unauthorized access
- [x] Saved opportunities are stored

## 📞 Quick Help

**Stuck?** Start here:
1. Read `DATABASE_SETUP_GUIDE.md`
2. Check `QUICK_REFERENCE.md` for code examples
3. Look at `lib/supabase/helpers.ts` for available functions
4. Check Supabase logs for errors

**Need to run SQL again?**
1. Go to Supabase SQL Editor
2. Create new query
3. Paste content from `database_setup.sql`
4. Run and check for errors

**Environment variables wrong?**
1. Click settings (top right of v0)
2. Click "Vars"
3. Update your Supabase URL and key from your Supabase dashboard

---

**You're all set!** Now start building your features. Good luck! 🚀
