-- Права администратора (для НОВОГО проекта Supabase).
-- В текущем проекте уже выполнено — повторно запускать не нужно.

create table if not exists public.user_roles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  role text not null default 'admin' check (role in ('admin'))
);

alter table public.user_roles enable row level security;

-- Прямой доступ к таблице закрыт для всех; проверка идёт через функцию ниже.
revoke all on public.user_roles from anon, authenticated;

create or replace function public.is_site_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.user_roles
    where user_id = auth.uid() and role = 'admin'
  );
$$;

revoke all on function public.is_site_admin() from public;
grant execute on function public.is_site_admin() to anon, authenticated;

-- Назначить администратора: сначала создайте пользователя в
-- Authentication → Users, затем выполните (подставьте свой email):
-- insert into public.user_roles (user_id, role)
-- select id, 'admin' from auth.users where email = 'bolatbek964@gmail.com'
-- on conflict (user_id) do nothing;
