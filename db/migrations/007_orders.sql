-- Admin app (F-21): orders are recorded when the buyer presses «پرداخت» (awaiting payment until a gateway exists),
-- and each artist has a plan (Product Spec §B: Studio 10%, Pro 4% per sale).
alter table artists add column plan text not null default 'studio' check (plan in ('studio', 'pro'));

create table orders (
  id serial primary key,
  user_id text not null references users(id) on delete cascade,
  status text not null default 'awaiting_payment'
    check (status in ('awaiting_payment', 'paid', 'shipped', 'delivered', 'cancelled', 'returned')),
  recipient text not null,
  phone text not null,
  province text not null,
  city text not null,
  street text not null,
  postal_code text not null,
  total integer not null check (total >= 0),
  created_at timestamptz not null default now(),
  paid_at timestamptz,
  updated_at timestamptz not null default now()
);
create index orders_created_idx on orders (created_at desc);
create index orders_user_idx on orders (user_id, created_at desc);

-- One line per work; title, price and commission are kept as they were when ordered.
create table order_items (
  order_id integer not null references orders(id) on delete cascade,
  work_id text references works(id) on delete set null,
  artist_id text references artists(id) on delete set null,
  title text not null,
  price integer not null check (price > 0),
  qty smallint not null check (qty between 1 and 99),
  commission_pct numeric(4, 2) not null
);
create index order_items_order_idx on order_items (order_id);
