-- Operations (F-17, F-21): plan history for subscription income, order status history, an activity log of team and
-- artist actions, replies on messages, who resolved a report.
create table plan_changes (
  id serial primary key,
  artist_id text not null references artists(id) on delete cascade,
  plan text not null check (plan in ('studio', 'pro')),
  changed_at timestamptz not null default now(),
  changed_by text references users(id) on delete set null
);
create index plan_changes_artist_idx on plan_changes (artist_id, changed_at);
-- Every artist starts on their current plan from now; sample data back-dates this.
insert into plan_changes (artist_id, plan) select id, plan from artists;

create table order_events (
  id serial primary key,
  order_id integer not null references orders(id) on delete cascade,
  status text not null,
  at timestamptz not null default now(),
  actor_id text references users(id) on delete set null
);
create index order_events_order_idx on order_events (order_id, at);
insert into order_events (order_id, status, at) select id, status, created_at from orders;

create table activity_log (
  id serial primary key,
  actor_id text references users(id) on delete set null,
  kind text not null check (kind in ('order', 'work', 'verification', 'report', 'message', 'occasion', 'team', 'plan')),
  action text not null,
  target text not null,
  at timestamptz not null default now()
);
create index activity_log_at_idx on activity_log (at desc);

alter table wishes add column reply text check (char_length(reply) <= 500);
alter table wishes add column done_by text references users(id) on delete set null;
alter table reports add column resolved_by text references users(id) on delete set null;
