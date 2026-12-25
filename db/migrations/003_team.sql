-- Team tools (F-18), verification (F-13), hidden/featured works, occasion switches.
alter table users add column role text check (role in ('team'));

create table verifications (
  artist_id text primary key references artists(id) on delete cascade,
  status text not null check (status in ('requested', 'reviewing', 'approved', 'declined')),
  reason text,
  updated_at timestamptz not null default now(),
  updated_by text references users(id)
);

alter table works add column hidden_at timestamptz;   -- hidden by the team: not public anywhere
alter table works add column featured_at timestamptz; -- picked by the team: leads the /shop strip

alter table reports add column resolved_at timestamptz;
alter table reports add column resolution text check (resolution in ('dismissed', 'hidden'));

alter table occasions add column active boolean not null default true;
