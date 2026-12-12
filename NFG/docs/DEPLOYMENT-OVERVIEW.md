# Deployment overview

## Local development

```bash
npm install
cp .env.example .env.local
# Add Supabase URL and publishable key to .env.local
npm run dev
```

Open http://localhost:3000.

## Production deployment

1. Push the complete project to a private GitHub repository.
2. Import that repository into Vercel as a Next.js project.
3. Add `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` to Vercel Environment Variables for Preview and Production.
4. Deploy. Set the production URL in Supabase Authentication URL Configuration (Site URL and allowed redirect URLs).
5. Connect the client's domain in Vercel and update DNS as Vercel instructs.
6. Keep Supabase ownership under the gym/client's organization and provide the client with their own admin login.

## Where data lives

- Website source and deployment: GitHub + Vercel.
- Member, payment, attendance and plan records: Supabase Postgres.
- Authentication identities: Supabase Auth.
- This package does not yet configure Storage uploads or scheduled database backups. Set up Supabase backup/retention and export procedures before using it for important live business records.

Never put database passwords, service-role keys or `.env.local` in GitHub.
