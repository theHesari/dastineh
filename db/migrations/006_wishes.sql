-- Phase 8: "couldn't find it? tell us" (F-02.R11). Buyers' requests the team reads in /team/wishes.
create table wishes (
  id serial primary key,
  body text not null check (char_length(body) between 2 and 300),
  phone text check (phone ~ '^09[0-9]{9}$'),
  requester text not null, -- anonymous cookie id: caps requests per person per day
  created_at timestamptz not null default now(),
  done_at timestamptz
);
create index wishes_requester on wishes (requester, created_at);
