-- Phone sign-in (F-10), artist link (F-11).
create table users (
  id text primary key default gen_random_uuid()::text,
  phone text not null unique,
  name text not null,
  created_at timestamptz not null default now()
);

create table otp_codes (
  id serial primary key,
  phone text not null,
  code_hash text not null,
  ip text not null,
  attempts smallint not null default 0,
  consumed boolean not null default false,
  expires_at timestamptz not null,
  created_at timestamptz not null default now()
);
create index otp_codes_phone_idx on otp_codes (phone, created_at desc);
create index otp_codes_ip_idx on otp_codes (ip, created_at desc);

create table sessions (
  token_hash text primary key,
  user_id text not null references users(id) on delete cascade,
  expires_at timestamptz not null
);

-- Photo alt text from the artist (F-11.R8); falls back to the title.
alter table works add column image_alt text;

alter table artists add column user_id text unique references users(id);
alter table artists alter column craft drop not null;
alter table artists alter column city drop not null;
