-- Member ID login, member self-registration, and editable own profiles.
-- Run this migration after 0001_initial_schema.sql in Supabase SQL Editor.

create sequence if not exists public.member_code_seq;
do $$
declare current_max bigint;
begin
  select max(nullif(regexp_replace(member_code, '\D', '', 'g'), '')::bigint)
    into current_max from public.members;
  if coalesce(current_max, 0) > 0 then
    perform setval('public.member_code_seq', current_max, true);
  else
    perform setval('public.member_code_seq', 1, false);
  end if;
end $$;

create or replace function public.next_member_code()
returns text
language sql
volatile
security definer
set search_path = public
as $$
  select 'NF-' || lpad(nextval('public.member_code_seq')::text, 6, '0');
$$;
revoke all on function public.next_member_code() from public, anon;
grant execute on function public.next_member_code() to authenticated;

-- Users can edit only their own profile row; role is intentionally not editable here.
drop policy if exists "profile owner updates own profile" on public.profiles;
create policy "profile owner updates own profile"
on public.profiles for update to authenticated
using (id = auth.uid())
with check (id = auth.uid());

-- Keep the auth profile trigger and additionally create a pending gym record for self-signups.
create unique index if not exists members_user_id_unique on public.members(user_id) where user_id is not null;

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare generated_code text;
        linked_rows integer;
begin
  insert into public.profiles (id, full_name, phone, role)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'full_name', ''),
    nullif(new.raw_user_meta_data->>'phone', ''),
    'member'
  )
  on conflict (id) do nothing;

  if coalesce(new.raw_user_meta_data->>'self_register', 'false') = 'true' then
    -- If the gym already entered this contact email, link the signup to that record.
    update public.members
       set user_id = new.id,
           full_name = coalesce(nullif(new.raw_user_meta_data->>'full_name', ''), full_name),
           phone = coalesce(nullif(new.raw_user_meta_data->>'phone', ''), phone),
           updated_at = now()
     where id = (select id from public.members where user_id is null and lower(coalesce(email, '')) = lower(coalesce(new.email, '')) order by created_at asc limit 1);
    get diagnostics linked_rows = row_count;
    if linked_rows = 0 then
      generated_code := public.next_member_code();
      insert into public.members (
      member_code, full_name, phone, email, joined_on, plan_name,
      monthly_fee, status, user_id, notes
    ) values (
      generated_code,
      coalesce(new.raw_user_meta_data->>'full_name', 'New member'),
      coalesce(new.raw_user_meta_data->>'phone', ''),
      new.email,
      current_date,
      'Pending verification',
      0,
      'inactive',
      new.id,
      'Self-registered account; verify membership at the gym.'
      );
    end if;
  end if;
  return new;
end;
$$;

-- Authenticated users can read their own gym record; staff retain full access via existing policies.
drop policy if exists "members read own record" on public.members;
create policy "members read own record"
on public.members for select to authenticated
using (
  user_id = auth.uid()
  or lower(coalesce(email, '')) = lower(coalesce(auth.jwt()->>'email', ''))
);

-- Members cannot edit membership, billing, or status through the public client.
-- Profile/contact changes are kept in public.profiles and Auth metadata.

-- Prevent users from changing their own role or other protected profile columns.
revoke update on public.profiles from authenticated;
grant update (full_name, phone) on public.profiles to authenticated;
