# Supabase setup

1. Create a Supabase project.
2. Open **SQL Editor** in the Supabase dashboard.
3. Run the complete contents of `migrations/0001_initial_schema.sql`.
4. In **Project Settings → API**, copy the Project URL and Publishable key.
5. Copy `.env.example` to `.env.local` in the project root and fill in:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`
6. In Supabase **Authentication → Users**, create the first admin user with email and password.
7. In SQL Editor, promote that account to admin. Replace the UUID with the user's Auth UID:

```sql
update public.profiles
set role = 'admin'
where id = 'PASTE_AUTH_USER_UUID_HERE';
```

If no profile row exists yet, the Auth trigger normally creates it automatically. Confirm the row in `public.profiles`.

## Create member portal accounts

- Create the member's Auth user in Supabase Authentication.
- Set `public.profiles.role` to `member` (the trigger defaults to this).
- Set the same email address on the matching `public.members.email` row, or link `public.members.user_id` to the Auth UID.
- The member signs in at `/member/login`.

Do not expose a service-role key in browser code or commit `.env.local`.


## Member account system (Phase 3)

Run migrations in order in Supabase SQL Editor:
1. `migrations/0001_initial_schema.sql` (only if this is a fresh database)
2. `migrations/0002_member_accounts_and_profiles.sql`

Add these values to your local `.env.local` and your deployment environment:
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`
- `SUPABASE_SERVICE_ROLE_KEY` (server-only; required for Admin-created member accounts and password resets)

Never prefix the service-role key with `NEXT_PUBLIC_`, commit it, or expose it in client components. Admin-created accounts use a generated login alias based on the Member ID, so members sign in with their `NF-xxxxxx` ID and the password set by the admin. Self-registered members sign in with their email and password; their gym record starts inactive/pending verification.

## First administrator account

1. Create the first administrator user from Supabase Dashboard → Authentication → Users (or through a trusted signup flow).
2. Open SQL Editor and promote only that exact user. Replace the email below with the administrator email:

```sql
update public.profiles
set role = 'admin'
where id = (select id from auth.users where lower(email) = lower('admin@example.com'));
```

3. Sign in at `/admin/login` with that user's email and password.

Do not make a public signup form that assigns the `admin` role. The app's public signup trigger always assigns `member`.
