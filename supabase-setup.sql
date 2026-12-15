-- Flappy Bird global leaderboard.
-- Run once in the Supabase SQL Editor for project rcmgizrcxdnqbvcoqmdf.
-- This only adds Flappy Bird tables. It does not read or change expense data.

create table if not exists public.flappy_scores (
  id uuid primary key default gen_random_uuid(),
  player_id text not null check (player_id ~ '^[A-Za-z0-9-]{8,64}$'),
  player_name text not null check (player_name ~ '^[A-Z0-9][A-Z0-9 ]{0,11}$'),
  score integer not null check (score > 0 and score <= 999999),
  created_at timestamptz not null default now()
);

create index if not exists flappy_scores_player_idx
  on public.flappy_scores (player_id, score desc, created_at asc);

create index if not exists flappy_scores_recent_idx
  on public.flappy_scores (player_id, created_at desc);

alter table public.flappy_scores enable row level security;

drop policy if exists "Anyone can read flappy scores" on public.flappy_scores;
create policy "Anyone can read flappy scores"
  on public.flappy_scores for select
  to anon, authenticated
  using (true);

drop policy if exists "Anyone can insert a flappy score" on public.flappy_scores;
create policy "Anyone can insert a flappy score"
  on public.flappy_scores for insert
  to anon, authenticated
  with check (
    player_id ~ '^[A-Za-z0-9-]{8,64}$'
    and player_name ~ '^[A-Z0-9][A-Z0-9 ]{0,11}$'
    and score > 0
    and score <= 999999
  );

revoke update, delete on public.flappy_scores from anon, authenticated;
grant select, insert on public.flappy_scores to anon, authenticated;

create or replace view public.flappy_leaderboard
with (security_invoker = true) as
select
  best.player_id,
  latest.player_name,
  best.score,
  best.created_at
from (
  select distinct on (player_id)
    player_id,
    score,
    created_at
  from public.flappy_scores
  order by player_id, score desc, created_at asc
) best
join lateral (
  select player_name
  from public.flappy_scores s
  where s.player_id = best.player_id
  order by s.created_at desc
  limit 1
) latest on true;

grant select on public.flappy_leaderboard to anon, authenticated;

create or replace function public.flappy_player_rank(pid text)
returns table (best_score integer, rank bigint)
language sql
stable
security invoker
set search_path = public
as $$
  select
    max(s.score) as best_score,
    (
      select count(*) + 1
      from (
        select max(score) as score
        from public.flappy_scores
        group by player_id
      ) others
      where others.score > max(s.score)
    ) as rank
  from public.flappy_scores s
  where s.player_id = pid
  having count(*) > 0;
$$;

grant execute on function public.flappy_player_rank(text) to anon, authenticated;
