# FinBro PL — что нужно сделать вручную (регистрации и ключи)

Код платформы готов. Чтобы всё заработало, нужны 4 бесплатные регистрации.
После каждого шага присылайте ключи в чат Claude Code (или сами вписывайте в
файл `finbro/.env.local` вместо надписей «ЗАМЕНИТЕ-МЕНЯ»).

⚠️ Никогда и никому не отправляйте пароли от банка. Для этого проекта они не нужны.

## 1. Supabase — база данных и вход (5 минут)
1. Зарегистрируйтесь: https://supabase.com (кнопка Start your project, можно через GitHub)
2. New project → название `finbro`, регион Europe (Frankfurt), придумайте пароль базы (сохраните его)
3. Когда проект создастся: слева меню **SQL Editor** → New query →
   вставьте содержимое файла `finbro/supabase/schema.sql` → Run
4. Слева **Project Settings → API** → скопируйте два значения:
   - Project URL (вида `https://xxxx.supabase.co`)
   - ключ `anon public`
5. (Рекомендую для теста) **Authentication → Sign In / Providers → Email** →
   выключите «Confirm email», чтобы входить без подтверждения почты

## 2. OpenAI — AI-агент (5 минут)
1. Зайдите: https://platform.openai.com
2. Settings → Billing → пополните баланс минимум на $5 (хватит надолго)
3. API keys → Create new secret key → скопируйте ключ `sk-...`
   (он показывается один раз!)

## 3. Stripe — тестовая оплата (5 минут)
1. Зарегистрируйтесь: https://stripe.com (страну выбирайте Польша)
2. Заполнять данные бизнеса НЕ нужно — работаем в тестовом режиме (Test mode,
   переключатель справа сверху должен быть включён)
3. Developers → API keys → скопируйте **Secret key** вида `sk_test_...`
4. Оплату потом проверяем картой `4242 4242 4242 4242`, любая дата, любой CVC —
   реальные деньги не участвуют

## 4. GitHub и Vercel — публикация (позже, когда всё проверим)
1. Аккаунт GitHub: https://github.com
2. Аккаунт Vercel: https://vercel.com → Sign up → Continue with GitHub

## 5. Google-вход (после шага 1, можно отложить)
1. https://console.cloud.google.com → создать проект `finbro`
2. APIs & Services → OAuth consent screen → External → заполнить название и почту
3. Credentials → Create Credentials → OAuth client ID → Web application →
   в Authorized redirect URIs добавить:
   `https://ВАШ-ПРОЕКТ.supabase.co/auth/v1/callback`
   (точный адрес виден в Supabase: Authentication → Sign In / Providers → Google)
4. Скопировать Client ID и Client Secret → вставить в Supabase:
   Authentication → Sign In / Providers → Google → Enable

## 6. Выписка из PKO BP (когда захотите свои данные)
1. Войдите в iPKO → счёт → Historia operacji
2. Выберите период → Pobierz (скачать) → формат **CSV**
3. Загрузите файл на странице «Импорт» в FinBro
Пока выписки нет — на той же странице есть кнопка «Создать демо-данные».
