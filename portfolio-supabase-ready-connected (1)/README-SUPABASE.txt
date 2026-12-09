# Сайт с подключением Supabase

## Обязательно перед публикацией
1. Откройте `script.js`.
2. В начале блока `Supabase database module` замените:
   - `ВСТАВЬ_PROJECT_URL` на Project URL из Supabase → Project Settings → API.
   - `ВСТАВЬ_ANON_ИЛИ_PUBLISHABLE_KEY` на anon/public/publishable key.
3. Не используйте `service_role` или `secret` key в браузере.
4. Загрузите `index.html`, `script.js`, `style.css` в GitHub Pages.

## SQL
Перед использованием сайта в Supabase должны быть выполнены оба SQL-запроса:
- `supabase-setup.sql`
- `supabase-admin-setup.sql`

Пользователь `bolatbek964@gmail.com` должен быть создан в Authentication → Users до запуска admin SQL.
Затем администратор входит на сайте по email и паролю Supabase.

Примечание: публичное добавление записей разрешено текущей политикой SQL; редактирование и удаление разрешены только администратору.
