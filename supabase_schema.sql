do $$ begin
  if exists (select 1 from information_schema.tables where table_schema='public' and table_name='orders')
     and not exists (select 1 from information_schema.columns where table_schema='public' and table_name='orders' and column_name='user_id') then
    drop table public.orders cascade;
  end if;
end $$;

create table if not exists public.users (
  id uuid primary key references auth.users(id) on delete cascade,
  name text not null, email text not null, provider text not null,
  last_action text not null, last_login_at text not null, last_login_ms bigint not null,
  updated_at timestamptz default now()
);
alter table public.users enable row level security;
drop policy if exists "users_select" on public.users; create policy "users_select" on public.users for select using (auth.uid() = id or lower(coalesce(auth.jwt() ->> 'email', '')) = 'ishworrajbanshi49@gmail.com');
drop policy if exists "users_insert" on public.users; create policy "users_insert" on public.users for insert with check (auth.uid() = id);
drop policy if exists "users_update" on public.users; create policy "users_update" on public.users for update using (auth.uid() = id) with check (auth.uid() = id);

create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  order_id text not null unique, user_id uuid not null references auth.users(id) on delete cascade,
  customer_email text not null, customer_name text not null, game text not null,
  package_name text not null, price integer not null check (price > 0),
  player_uid text not null, player_name text not null, screenshot text not null,
  status text not null default 'Pending', created_at_label text not null, created_at_ms bigint not null,
  updated_at timestamptz default now()
);
alter table public.orders enable row level security;
drop policy if exists "orders_select" on public.orders; create policy "orders_select" on public.orders for select using (auth.uid() = user_id or lower(coalesce(auth.jwt() ->> 'email', '')) = 'ishworrajbanshi49@gmail.com');
drop policy if exists "orders_insert" on public.orders; create policy "orders_insert" on public.orders for insert with check (auth.uid() = user_id and status = 'Pending');
drop policy if exists "orders_update" on public.orders; create policy "orders_update" on public.orders for update using (lower(coalesce(auth.jwt() ->> 'email', '')) = 'ishworrajbanshi49@gmail.com');
drop policy if exists "orders_delete" on public.orders; create policy "orders_delete" on public.orders for delete using (lower(coalesce(auth.jwt() ->> 'email', '')) = 'ishworrajbanshi49@gmail.com');

create table if not exists public.store_config (
  id text primary key, site_name text not null, address text not null,
  esewa_name text not null, esewa_number text not null, whatsapp text not null,
  email text not null, quote text not null, updated_at timestamptz default now()
);
alter table public.store_config enable row level security;
drop policy if exists "config_select" on public.store_config; create policy "config_select" on public.store_config for select using (true);
drop policy if exists "config_write" on public.store_config; create policy "config_write" on public.store_config for all using (lower(coalesce(auth.jwt() ->> 'email', '')) = 'ishworrajbanshi49@gmail.com') with check (lower(coalesce(auth.jwt() ->> 'email', '')) = 'ishworrajbanshi49@gmail.com');

grant select, insert, update, delete on public.users, public.orders, public.store_config to authenticated;
grant select on public.store_config to anon;
