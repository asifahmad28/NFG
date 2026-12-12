# NATURAL FITNESS GYM — Website & Management System

Premium black/charcoal/red gym website with a Supabase-backed management foundation.

## Requirements
- Node.js 20.9+
- npm
- A Supabase project

## Run locally
1. Extract this project folder.
2. Open the folder containing `package.json` in VS Code or GitHub Codespaces.
3. Run `npm install`.
4. Run `npm run setup:env` to create `.env.local` from the template (or create it manually in the folder containing `package.json`).
5. Add your Supabase Project URL and Publishable key to `.env.local`. If they are missing, the app now shows a setup page at `/setup` instead of a Next.js runtime error.
6. Run the SQL migration in `supabase/migrations/0001_initial_schema.sql` using Supabase SQL Editor.
7. Create the first Auth user in Supabase and promote its profile to `admin` as described in `supabase/README.md`.
8. Run `npm run dev` and open http://localhost:3000.

## First-run setup
If Supabase environment variables are not configured, opening an admin/member page redirects to `/setup` with instructions. This is expected until you add your own Supabase credentials.

## Routes
- `/` — Public website
- `/admin/login` — Administrator sign-in
- `/admin` — Database-backed admin dashboard
- `/admin/members` — Add and list members
- `/admin/payments` — Record payments and view transactions
- `/admin/due` — Current-month due list
- `/admin/attendance` — Record attendance and view recent check-ins
- `/admin/plans` — Membership plan catalogue
- `/member/login` — Member sign-in
- `/member` — Member-specific portal

## Important
This package is a functional Phase 2 foundation, not a claim that every feature in the full project brief is finished. See `docs/PROJECT-STATUS.md` for exact implemented and remaining modules. Do not enter real member or payment data until you have configured your own Supabase project, reviewed the RLS policies, and tested with non-production accounts.

## Documentation
- `supabase/README.md` — database and first admin setup
- `docs/DEPLOYMENT-OVERVIEW.md` — Vercel deployment and data ownership
- `docs/PROJECT-STATUS.md` — exact feature status


## Member accounts and profiles

Run `supabase/migrations/0002_member_accounts_and_profiles.sql` after the initial schema. Configure `SUPABASE_SERVICE_ROLE_KEY` in `.env.local` (server-only) so Admin can provision member ID/password accounts and reset passwords. Admin-created members receive an `NF-xxxxxx` ID. Members can sign in with that ID or self-register with email/password. Self-registered accounts start inactive until the gym verifies them.

### First administrator

Create the first admin user in Supabase Authentication → Users, then promote that exact user in SQL Editor:

```sql
update public.profiles set role = 'admin'
where id = (select id from auth.users where lower(email) = lower('admin@example.com'));
```

Sign in at `/admin/login`. Never grant the admin role through public self-registration.
