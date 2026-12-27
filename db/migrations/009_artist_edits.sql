-- F-12.R24: an artist can remove their own work. It is kept (order lines and reports point at it) but never shown
-- again: removing also sets hidden_at, so every public query already leaves it out; removed_at keeps it out of the
-- artist's and the team's lists and stops the team from un-hiding it.
alter table works add column if not exists removed_at timestamptz;

-- F-17.R14: a new artist chooses Studio or Pro before their first work. Artists who existed before this keep their
-- plan (default true); ensureArtist creates new profiles with false until the plan step is done.
alter table artists add column if not exists plan_chosen boolean not null default true;
