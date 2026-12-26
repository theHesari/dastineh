-- Delivery details for checkout (F-09): a buyer can keep several addresses.
create table addresses (
  id text primary key default gen_random_uuid()::text,
  user_id text not null references users(id) on delete cascade,
  recipient text not null,
  phone text not null,
  province text not null,
  city text not null,
  street text not null,
  postal_code text not null check (postal_code ~ '^[0-9]{10}$'),
  created_at timestamptz not null default now()
);
create index addresses_user_idx on addresses (user_id, created_at desc);
