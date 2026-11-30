begin;

create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null check (char_length(btrim(name)) between 2 and 120),
  email text not null check (
    char_length(btrim(email)) between 5 and 254
    and position('@' in email) > 1
    and email not like '% %'
  ),
  message text not null check (char_length(btrim(message)) between 5 and 3000),
  status text not null default 'new' check (
    status in ('new', 'reviewed', 'replied')
  )
);

alter table public.contact_messages enable row level security;

revoke all on public.contact_messages from anon, authenticated;
grant insert (name, email, message) on public.contact_messages to anon;
grant select on public.contact_messages to authenticated;
grant update (status) on public.contact_messages to authenticated;

drop policy if exists "Public can send contact messages"
  on public.contact_messages;
create policy "Public can send contact messages"
  on public.contact_messages
  for insert
  to anon
  with check (status = 'new');

drop policy if exists "Admins can read contact messages"
  on public.contact_messages;
create policy "Admins can read contact messages"
  on public.contact_messages
  for select
  to authenticated
  using (
    exists (
      select 1
      from public.admin_users
      where admin_users.user_id = (select auth.uid())
    )
  );

drop policy if exists "Admins can update contact message status"
  on public.contact_messages;
create policy "Admins can update contact message status"
  on public.contact_messages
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

commit;
