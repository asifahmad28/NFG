# Project status — current package

## Included and implemented in this package
- Existing Natural Fitness Gym public homepage and supplied logo.
- Admin login using Supabase Auth email/password.
- Admin-only protected dashboard.
- Live dashboard counts and current-month payment collection.
- Member record creation and listing.
- Payment entry and transaction history.
- Current-month due calculation using monthly fee less payments recorded for that month.
- Attendance check-in and history.
- Membership plan catalogue seeded by migration.
- Member login and member-specific payment/balance view (requires a matching Auth account and linked member email/UID).
- PostgreSQL schema and Row Level Security policies.

## Not yet implemented / must not be represented as complete
- Member editing/archive UI.
- Trainer management and trainer role workflows.
- Workout routine builder and exercise library.
- Expense entry and profit/loss reports.
- PDF receipts and Excel/PDF exports.
- QR attendance scanning and check-out.
- Photo upload / Supabase Storage integration.
- Automated membership expiry notifications.
- Automated scheduled backups and restore drills.
- Full end-to-end test against the gym's own Supabase project.

The project must be configured with a real Supabase project and tested with test accounts before it is used for real member or financial data. The sample UI's prior demo values have been replaced on the admin and member dashboard routes by database-backed views where implemented.


## Account system update
- Admin can create member Auth accounts with an automatically generated NF member ID and an initial password.
- Members can sign in using their NF ID/password or email/password.
- Public self-registration creates a pending member record, or links to an existing unlinked gym record with the same contact email.
- Admin can edit member details, activate/deactivate/archive a member, and reset a linked member password.
- Admin and member profiles support name/phone edits and password changes.
- Apply `supabase/migrations/0002_member_accounts_and_profiles.sql` after migration 0001.
- Admin provisioning/password reset requires `SUPABASE_SERVICE_ROLE_KEY` in server environment only.
- Live Supabase integration must be tested using the gym's own project credentials before production use.
