-- MU Miracle 全服即時排行榜建表腳本
-- 請至 Supabase Dashboard -> SQL Editor 貼上並點選 Run 執行一次即可

create table if not exists public.mu_leaderboard (
  player_id text primary key,
  player_name text not null,
  class_id text not null default 'dk',
  class_label text not null default '劍士',
  level integer not null default 1,
  combat_power integer not null default 0,
  ds_best_wave integer not null default 0,
  ds_best_score integer not null default 0,
  bc_best_tier integer not null default 0,
  bc_best_sec integer,
  map_id text not null default 'lorencia',
  updated_at timestamptz not null default now()
);

-- 建立排行榜查詢索引
create index if not exists idx_mu_lb_devil_square
  on public.mu_leaderboard (ds_best_wave desc, ds_best_score desc, combat_power desc);

create index if not exists idx_mu_lb_blood_castle
  on public.mu_leaderboard (bc_best_tier desc, bc_best_sec asc nulls last, combat_power desc);

create index if not exists idx_mu_lb_combat_power
  on public.mu_leaderboard (combat_power desc, level desc);

-- 啟用 Row Level Security (RLS) 並開放匿名讀取與安全寫入
alter table public.mu_leaderboard enable row level security;

drop policy if exists "Public read leaderboard" on public.mu_leaderboard;
create policy "Public read leaderboard"
  on public.mu_leaderboard
  for select
  using (true);

drop policy if exists "Public insert leaderboard" on public.mu_leaderboard;
create policy "Public insert leaderboard"
  on public.mu_leaderboard
  for insert
  with check (
    char_length(player_name) between 1 and 24
    and level between 1 and 999
    and combat_power >= 0
    and ds_best_wave >= 0
    and ds_best_score >= 0
    and bc_best_tier between 0 and 5
  );

drop policy if exists "Public update leaderboard" on public.mu_leaderboard;
create policy "Public update leaderboard"
  on public.mu_leaderboard
  for update
  using (true)
  with check (
    char_length(player_name) between 1 and 24
    and level between 1 and 999
    and combat_power >= 0
    and ds_best_wave >= 0
    and ds_best_score >= 0
    and bc_best_tier between 0 and 5
  );
