-- Steady: Sobriety & Habit Tracker
-- Run this in the Supabase SQL editor (Project > SQL Editor > New query)

-- One row per user, holds their sobriety start date and saved/reclaimed settings
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  start_date date not null default current_date,
  currency text not null default 'KES',
  cost_per_day numeric not null default 0,
  minutes_per_day numeric not null default 0,
  created_at timestamptz not null default now()
);

-- One row per user per day: mood, urge intensity, and an optional note
create table if not exists public.checkins (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  date date not null,
  mood smallint,
  urge smallint,
  note text,
  created_at timestamptz not null default now(),
  unique (user_id, date)
);

alter table public.profiles enable row level security;
alter table public.checkins enable row level security;

-- Users can only ever see and modify their own rows
create policy "profiles: select own" on public.profiles
  for select using (auth.uid() = id);
create policy "profiles: insert own" on public.profiles
  for insert with check (auth.uid() = id);
create policy "profiles: update own" on public.profiles
  for update using (auth.uid() = id);

create policy "checkins: select own" on public.checkins
  for select using (auth.uid() = user_id);
create policy "checkins: insert own" on public.checkins
  for insert with check (auth.uid() = user_id);
create policy "checkins: update own" on public.checkins
  for update using (auth.uid() = user_id);
