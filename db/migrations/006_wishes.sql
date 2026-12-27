-- Phase 8: buyers' "couldn't find it? tell us" (F-02.R13) and artists' questions about selling (F-03.R14);
-- the team reads both in /team/wishes (F-18.R17).
create table wishes (
  id serial primary key,
  kind text not null default 'wish' check (kind in ('wish', 'question')),
  body text not null check (char_length(body) between 2 and 300),
  phone text check (phone ~ '^09[0-9]{9}$'),
  requester text not null, -- anonymous cookie id: caps requests per person per day
  created_at timestamptz not null default now(),
  done_at timestamptz
);
create index wishes_requester on wishes (requester, created_at);
