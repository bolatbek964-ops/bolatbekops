-- Таблица общих отзывов (для НОВОГО проекта Supabase).
-- Сначала выполните supabase-admin-setup.sql (нужна функция is_site_admin).
-- В текущем проекте уже выполнено — повторно запускать не нужно.

create table if not exists public.site_reviews (
  id bigint generated always as identity primary key,
  author text not null default 'Гость' check (char_length(author) between 1 and 60),
  rating smallint not null check (rating between 1 and 5),
  message text not null check (char_length(message) between 3 and 500),
  created_at timestamptz not null default now()
);

create index if not exists site_reviews_created_at_idx
  on public.site_reviews (created_at desc);

alter table public.site_reviews enable row level security;

drop policy if exists "reviews_select_public" on public.site_reviews;
create policy "reviews_select_public" on public.site_reviews
  for select to anon, authenticated using (true);

drop policy if exists "reviews_insert_public" on public.site_reviews;
create policy "reviews_insert_public" on public.site_reviews
  for insert to anon, authenticated with check (true);

drop policy if exists "reviews_delete_admin" on public.site_reviews;
create policy "reviews_delete_admin" on public.site_reviews
  for delete to authenticated using (public.is_site_admin());

-- Изменение отзывов не разрешено никому (политики update нет).
