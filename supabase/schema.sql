-- TrackStar Cloud Sync — schema for Supabase
-- Run this once in your Supabase project's SQL Editor (Project -> SQL Editor -> New query).

create table if not exists public.user_sync_data (
  user_id    uuid not null references auth.users(id) on delete cascade,
  store_key  text not null check (store_key in ('habits', 'workouts', 'calories', 'goals', 'profile')),
  data       jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now(),
  primary key (user_id, store_key)
);

-- Row Level Security: every user can only ever see/write their own rows.
alter table public.user_sync_data enable row level security;

drop policy if exists "Users can view their own sync data" on public.user_sync_data;
create policy "Users can view their own sync data"
  on public.user_sync_data for select
  using (auth.uid() = user_id);

drop policy if exists "Users can insert their own sync data" on public.user_sync_data;
create policy "Users can insert their own sync data"
  on public.user_sync_data for insert
  with check (auth.uid() = user_id);

drop policy if exists "Users can update their own sync data" on public.user_sync_data;
create policy "Users can update their own sync data"
  on public.user_sync_data for update
  using (auth.uid() = user_id);

drop policy if exists "Users can delete their own sync data" on public.user_sync_data;
create policy "Users can delete their own sync data"
  on public.user_sync_data for delete
  using (auth.uid() = user_id);

-- Realtime: lets a second device hear about changes pushed from the first.
alter publication supabase_realtime add table public.user_sync_data;
