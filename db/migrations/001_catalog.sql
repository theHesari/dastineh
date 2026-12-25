-- Catalog for Phase 2 (F-04 … F-07, F-15).
create table categories (slug text primary key, name text not null, position smallint not null);
create table occasions (slug text primary key, name text not null, position smallint not null);

create table artists (
  id text primary key,
  name text not null,
  craft text not null,
  city text not null,
  bio text,
  verified boolean not null default false,
  signature_url text
);

create table works (
  id text primary key,
  artist_id text not null references artists(id),
  title text not null,
  price integer not null constraint price_positive check (price > 0),
  category_slug text not null references categories(slug),
  description text,
  materials text,
  dimensions text,
  stock integer not null default 1 check (stock >= 0),
  image_url text,
  placeholder_icon text,
  search_text text not null,
  search_compact text not null, -- search_text without spaces: matches compounds typed with no half-space
  published_at timestamptz not null default now()
);
create index works_published_idx on works (published_at desc);

create table work_occasions (
  work_id text not null references works(id) on delete cascade,
  occasion_slug text not null references occasions(slug),
  primary key (work_id, occasion_slug)
);

create table reports (
  id serial primary key,
  work_id text not null references works(id) on delete cascade,
  reason text not null,
  reporter text not null,
  created_at timestamptz not null default now(),
  unique (work_id, reporter)
);
