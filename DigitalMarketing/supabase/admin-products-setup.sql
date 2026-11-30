begin;

create table if not exists public.admin_users (
  user_id uuid primary key references auth.users (id) on delete cascade,
  created_at timestamptz not null default now()
);

alter table public.admin_users enable row level security;
alter table public.products enable row level security;

revoke all on public.admin_users from anon, authenticated;
grant select on public.admin_users to authenticated;
revoke insert, update, delete on public.products from anon;
grant select on public.products to anon, authenticated;
grant insert, update, delete on public.products to authenticated;

drop policy if exists "Admins can read their own access"
  on public.admin_users;
create policy "Admins can read their own access"
  on public.admin_users
  for select
  to authenticated
  using (user_id = (select auth.uid()));

drop policy if exists "Public can read active products"
  on public.products;
create policy "Public can read active products"
  on public.products
  for select
  to anon, authenticated
  using (active = true);

drop policy if exists "Admins can read all products"
  on public.products;
create policy "Admins can read all products"
  on public.products
  for select
  to authenticated
  using (
    exists (
      select 1
      from public.admin_users
      where admin_users.user_id = (select auth.uid())
    )
  );

drop policy if exists "Admins can add products"
  on public.products;
create policy "Admins can add products"
  on public.products
  for insert
  to authenticated
  with check (
    exists (
      select 1
      from public.admin_users
      where admin_users.user_id = (select auth.uid())
    )
  );

drop policy if exists "Admins can edit products"
  on public.products;
create policy "Admins can edit products"
  on public.products
  for update
  to authenticated
  using (
    exists (
      select 1
      from public.admin_users
      where admin_users.user_id = (select auth.uid())
    )
  )
  with check (
    exists (
      select 1
      from public.admin_users
      where admin_users.user_id = (select auth.uid())
    )
  );

drop policy if exists "Admins can delete products"
  on public.products;
create policy "Admins can delete products"
  on public.products
  for delete
  to authenticated
  using (
    exists (
      select 1
      from public.admin_users
      where admin_users.user_id = (select auth.uid())
    )
  );

commit;

-- After the admin account is created and its email is confirmed, grant access:
-- insert into public.admin_users (user_id)
-- select id
-- from auth.users
-- where lower(email) = lower('linktomajidkhan@gmail.com')
--   and email_confirmed_at is not null
-- on conflict (user_id) do nothing;
