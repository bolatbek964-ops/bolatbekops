create table if not exists public.user_roles (
    user_id uuid primary key references auth.users(id) on delete cascade,
    role text not null default 'admin'
);

alter table public.user_roles enable row level security;

insert into public.user_roles (user_id, role)
select id, 'admin'
from auth.users
where email = 'bolatbek964@gmail.com'
on conflict (user_id)
do update set role = 'admin';

create or replace function public.is_site_admin()
returns boolean
language sql
security definer
stable
set search_path = public
as $$
    select exists (
        select 1
        from public.user_roles
        where user_id = auth.uid()
        and role = 'admin'
    );
$$;

drop policy if exists "Admin can update entries"
on public.portfolio_entries;

create policy "Admin can update entries"
on public.portfolio_entries
for update
to authenticated
using (public.is_site_admin())
with check (public.is_site_admin());

drop policy if exists "Admin can delete entries"
on public.portfolio_entries;

create policy "Admin can delete entries"
on public.portfolio_entries
for delete
to authenticated
using (public.is_site_admin());
