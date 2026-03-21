create table if not exists public.resume_analyses (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  strengths text[] not null default '{}',
  weaknesses text[] not null default '{}',
  suggestions text[] not null default '{}',
  score integer,
  model_metadata jsonb default '{}'::jsonb,
  created_at timestamptz not null default now()
);

alter table public.resume_analyses enable row level security;

drop policy if exists "Users can read own resume analyses" on public.resume_analyses;
create policy "Users can read own resume analyses"
on public.resume_analyses for select
using (auth.uid() = user_id);

drop policy if exists "Users can insert own resume analyses" on public.resume_analyses;
create policy "Users can insert own resume analyses"
on public.resume_analyses for insert
with check (auth.uid() = user_id);
