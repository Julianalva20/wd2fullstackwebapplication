-- File: supabase-auth.sql
-- Author: Yassine Ouzzi | Date: December 4, 2026
-- Description: Turns on Row Level Security for the movies table.
-- Everyone (logged in or not) can read movies. Only a user whose
-- app_metadata role is 'admin' can insert, update or delete.
-- Run once in the Supabase SQL Editor. Safe to run again.

alter table movies enable row level security;

drop policy if exists "Anyone can read movies" on movies;
drop policy if exists "Admin can insert movies" on movies;
drop policy if exists "Admin can update movies" on movies;
drop policy if exists "Admin can delete movies" on movies;

create policy "Anyone can read movies" on movies
  for select to anon, authenticated
  using (true);

create policy "Admin can insert movies" on movies
  for insert to authenticated
  with check ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

create policy "Admin can update movies" on movies
  for update to authenticated
  using ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin')
  with check ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

create policy "Admin can delete movies" on movies
  for delete to authenticated
  using ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

-- Make ONE account the admin (create it first on the /login page with Sign up),
-- then replace the email below and run this line:
-- update auth.users
--   set raw_app_meta_data = coalesce(raw_app_meta_data, '{}'::jsonb) || '{"role": "admin"}'::jsonb
--   where email = 'YOUR_ADMIN_EMAIL';
