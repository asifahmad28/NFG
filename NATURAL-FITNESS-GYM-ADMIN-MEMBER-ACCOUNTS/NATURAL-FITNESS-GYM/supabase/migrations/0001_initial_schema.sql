-- Natural Fitness Gym: initial schema. Run once in Supabase SQL Editor.
create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null default '',
  phone text,
  role text not null default 'member' check (role in ('admin','trainer','member')),
  created_at timestamptz not null default now()
);

create or replace function public.is_staff()
returns boolean language sql stable security definer set search_path = public
as $$ select exists (select 1 from public.profiles p where p.id = auth.uid() and p.role in ('admin','trainer')); $$;

create or replace function public.is_admin()
returns boolean language sql stable security definer set search_path = public
as $$ select exists (select 1 from public.profiles p where p.id = auth.uid() and p.role = 'admin'); $$;

create table if not exists public.members (
  id uuid primary key default gen_random_uuid(),
  member_code text unique not null,
  full_name text not null,
  phone text not null,
  email text,
  gender text,
  address text,
  joined_on date not null default current_date,
  plan_name text not null default 'Monthly',
  monthly_fee numeric(12,2) not null default 0 check (monthly_fee >= 0),
  status text not null default 'active' check (status in ('active','inactive','archived')),
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.payments (
  id uuid primary key default gen_random_uuid(),
  member_id uuid not null references public.members(id) on delete restrict,
  amount numeric(12,2) not null check (amount > 0),
  payment_date date not null default current_date,
  payment_month text not null,
  method text not null default 'cash' check (method in ('cash','bkash','nagad','bank','card','other')),
  reference text,
  received_by uuid references auth.users(id),
  notes text,
  created_at timestamptz not null default now()
);

create table if not exists public.attendance (
  id uuid primary key default gen_random_uuid(),
  member_id uuid not null references public.members(id) on delete restrict,
  check_in timestamptz not null default now(),
  check_out timestamptz,
  recorded_by uuid references auth.users(id)
);

create table if not exists public.membership_plans (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  duration_months integer not null check (duration_months > 0),
  price numeric(12,2) not null default 0 check (price >= 0),
  description text,
  active boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.expenses (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  amount numeric(12,2) not null check (amount > 0),
  expense_date date not null default current_date,
  category text not null default 'other',
  notes text,
  recorded_by uuid references auth.users(id),
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;
alter table public.members enable row level security;
alter table public.payments enable row level security;
alter table public.attendance enable row level security;
alter table public.membership_plans enable row level security;
alter table public.expenses enable row level security;

drop policy if exists "profiles read self or staff" on public.profiles;
create policy "profiles read self or staff" on public.profiles for select to authenticated using (id = auth.uid() or public.is_staff());
drop policy if exists "admin manages profiles" on public.profiles;
create policy "admin manages profiles" on public.profiles for all to authenticated using (public.is_admin()) with check (public.is_admin());

drop policy if exists "staff manages members" on public.members;
create policy "staff manages members" on public.members for all to authenticated using (public.is_staff()) with check (public.is_staff());

drop policy if exists "staff manages payments" on public.payments;
create policy "staff manages payments" on public.payments for all to authenticated using (public.is_staff()) with check (public.is_staff());

drop policy if exists "staff manages attendance" on public.attendance;
create policy "staff manages attendance" on public.attendance for all to authenticated using (public.is_staff()) with check (public.is_staff());

drop policy if exists "plans readable by signed in" on public.membership_plans;
create policy "plans readable by signed in" on public.membership_plans for select to authenticated using (true);
drop policy if exists "admin manages plans" on public.membership_plans;
create policy "admin manages plans" on public.membership_plans for all to authenticated using (public.is_admin()) with check (public.is_admin());

drop policy if exists "admin manages expenses" on public.expenses;
create policy "admin manages expenses" on public.expenses for all to authenticated using (public.is_admin()) with check (public.is_admin());

grant usage on schema public to authenticated;
grant select, insert, update, delete on public.profiles, public.members, public.payments, public.attendance, public.membership_plans, public.expenses to authenticated;

-- Create your first admin in Supabase Auth, then run:
-- update public.profiles set role = 'admin' where id = 'AUTH_USER_UUID';
-- Insert that profile row first if the trigger below did not create it.
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public
as $$ begin
  insert into public.profiles (id, full_name, role)
  values (new.id, coalesce(new.raw_user_meta_data->>'full_name',''), 'member')
  on conflict (id) do nothing;
  return new;
end; $$;
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users
for each row execute procedure public.handle_new_user();

insert into public.membership_plans(name,duration_months,price,description)
values ('1 Month',1,0,'Monthly membership'),('3 Months',3,0,'Quarterly membership'),
       ('6 Months',6,0,'Half-year membership'),('12 Months',12,0,'Annual membership')
on conflict (name) do nothing;

-- Member portal access: a member account sees only the gym record matching its verified Auth email.
alter table public.members add column if not exists user_id uuid references auth.users(id) on delete set null;
drop policy if exists "members read own record" on public.members;
create policy "members read own record" on public.members for select to authenticated
using (user_id = auth.uid() or lower(coalesce(email,'')) = lower(coalesce(auth.jwt()->>'email','')));
drop policy if exists "members read own payments" on public.payments;
create policy "members read own payments" on public.payments for select to authenticated
using (exists (select 1 from public.members m where m.id = payments.member_id and (m.user_id = auth.uid() or lower(coalesce(m.email,'')) = lower(coalesce(auth.jwt()->>'email','')))));

create or replace view public.member_monthly_balances
with (security_invoker = true) as
select m.id as member_id, m.member_code, m.full_name, m.monthly_fee,
       coalesce(sum(p.amount) filter (where p.payment_month = to_char(current_date,'YYYY-MM')),0)::numeric(12,2) as paid_this_month,
       greatest(m.monthly_fee - coalesce(sum(p.amount) filter (where p.payment_month = to_char(current_date,'YYYY-MM')),0),0)::numeric(12,2) as due_this_month
from public.members m left join public.payments p on p.member_id=m.id
where m.status <> 'archived'
group by m.id, m.member_code, m.full_name, m.monthly_fee;
grant select on public.member_monthly_balances to authenticated;

drop policy if exists "members read own attendance" on public.attendance;
create policy "members read own attendance" on public.attendance for select to authenticated
using (exists (select 1 from public.members m where m.id = attendance.member_id and (m.user_id = auth.uid() or lower(coalesce(m.email,'')) = lower(coalesce(auth.jwt()->>'email','')))));
