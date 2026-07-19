-- FinBro PL: схема базы данных
-- Выполните этот файл целиком в Supabase: SQL Editor -> New query -> вставить -> Run

-- ===== Профили пользователей =====
create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  email text,
  is_premium boolean not null default false,
  premium_since timestamptz,
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

create policy "select own profile" on public.profiles
  for select using (auth.uid() = id);

create policy "update own profile" on public.profiles
  for update using (auth.uid() = id);

-- Профиль создаётся автоматически при регистрации
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, email)
  values (new.id, new.email)
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- ===== Транзакции =====
create table if not exists public.transactions (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users (id) on delete cascade,
  date date not null,
  description text not null default '',
  amount numeric(12, 2) not null, -- отрицательное значение = расход
  currency text not null default 'PLN',
  category text not null default 'Другое',
  source text not null default 'csv', -- csv | demo
  created_at timestamptz not null default now()
);

create index if not exists transactions_user_date
  on public.transactions (user_id, date desc);

alter table public.transactions enable row level security;

create policy "select own transactions" on public.transactions
  for select using (auth.uid() = user_id);

create policy "insert own transactions" on public.transactions
  for insert with check (auth.uid() = user_id);

create policy "delete own transactions" on public.transactions
  for delete using (auth.uid() = user_id);
