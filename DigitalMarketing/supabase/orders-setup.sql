begin;

create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null check (char_length(btrim(name)) between 2 and 120),
  phone text not null check (char_length(btrim(phone)) between 5 and 40),
  country text not null check (char_length(btrim(country)) between 2 and 80),
  city text not null check (char_length(btrim(city)) between 2 and 120),
  area text not null default '',
  street text not null default '',
  landmark text not null default '',
  address text not null default '',
  instructions text not null default '',
  payment_method text not null check (
    payment_method in (
      'Cash on Delivery',
      'Cash at pickup/location',
      'Easypaisa',
      'JazzCash',
      'Bank transfer',
      'NayaPay',
      'SadaPay'
    )
  ),
  payment_reference text,
  items jsonb not null check (jsonb_typeof(items) = 'array'),
  total numeric(12, 2) not null default 0 check (total >= 0),
  status text not null default 'pending' check (
    status in ('pending', 'confirmed', 'processing', 'shipped', 'completed', 'cancelled')
  )
);

alter table public.orders enable row level security;

create or replace function public.prepare_store_order()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  item_value jsonb;
  product_row record;
  item_quantity integer;
  item_count integer := 0;
  calculated_total numeric(12, 2) := 0;
  normalized_items jsonb := '[]'::jsonb;
begin
  if jsonb_typeof(new.items) is distinct from 'array' then
    raise exception 'Order items must be a list.' using errcode = '22023';
  end if;

  item_count := jsonb_array_length(new.items);
  if item_count < 1 or item_count > 30 then
    raise exception 'An order must contain between 1 and 30 product lines.'
      using errcode = '22023';
  end if;

  for item_value in
    select value from jsonb_array_elements(new.items) as entries(value)
  loop
    if jsonb_typeof(item_value) is distinct from 'object'
      or nullif(btrim(item_value ->> 'id'), '') is null then
      raise exception 'An order item is invalid.' using errcode = '22023';
    end if;

    begin
      item_quantity := (item_value ->> 'quantity')::integer;
    exception
      when invalid_text_representation or numeric_value_out_of_range then
        raise exception 'An order item quantity is invalid.' using errcode = '22023';
    end;

    if item_quantity is null or item_quantity < 1 or item_quantity > 20 then
      raise exception 'Each product quantity must be between 1 and 20.'
        using errcode = '22023';
    end if;

    select product.id::text as id, product.name, product.price
    into product_row
    from public.products as product
    where product.id::text = item_value ->> 'id'
      and product.active is true
      and product.kind = 'resell'
    limit 1;

    if not found then
      raise exception 'A selected product is no longer available for store orders.'
        using errcode = '22023';
    end if;

    calculated_total := calculated_total + (product_row.price * item_quantity);
    normalized_items := normalized_items || jsonb_build_array(
      jsonb_build_object(
        'id', product_row.id,
        'name', product_row.name,
        'unit_price', product_row.price,
        'quantity', item_quantity
      )
    );
  end loop;

  new.id := gen_random_uuid();
  new.created_at := now();
  new.items := normalized_items;
  new.total := calculated_total;
  new.status := case
    when new.payment_method = 'Cash on Delivery' then 'confirmed'
    else 'pending'
  end;
  return new;
end;
$$;

drop trigger if exists prepare_store_order_before_insert on public.orders;
create trigger prepare_store_order_before_insert
before insert on public.orders
for each row execute function public.prepare_store_order();

revoke all on public.orders from anon, authenticated;
grant insert (
  name,
  phone,
  country,
  city,
  area,
  street,
  landmark,
  address,
  instructions,
  payment_method,
  payment_reference,
  items
) on public.orders to anon;
grant select on public.orders to authenticated;
grant update (status) on public.orders to authenticated;

drop policy if exists "Public can submit store orders" on public.orders;
create policy "Public can submit store orders"
  on public.orders
  for insert
  to anon
  with check (
    (payment_method = 'Cash on Delivery' and status = 'confirmed')
    or (payment_method <> 'Cash on Delivery' and status = 'pending')
  );

drop policy if exists "Admins can read store orders" on public.orders;
create policy "Admins can read store orders"
  on public.orders
  for select
  to authenticated
  using (
    exists (
      select 1
      from public.admin_users
      where admin_users.user_id = (select auth.uid())
    )
  );

drop policy if exists "Admins can update store order status" on public.orders;
create policy "Admins can update store order status"
  on public.orders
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

revoke all on function public.prepare_store_order() from public, anon, authenticated;

commit;
