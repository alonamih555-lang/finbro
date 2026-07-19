# FinBro PL — план проекта (домашнее задание, Модуль 6)

## Идея
Финансовая аналитическая платформа для Польши. Пользователь регистрируется,
импортирует выписку из банка PKO BP (CSV из iPKO) или генерирует демо-данные,
видит дашборд расходов и общается с AI-агентом о своих финансах.
Премиум-функция (AI-прогноз расходов) активируется через Stripe (тестовый режим).

Отличия от версии из урока (Finbro + Monobank + WayForPay):
- Monobank API → импорт CSV-выписки из iPKO (у польских банков нет личных API-токенов,
  доступ по PSD2 выдают только лицензированным компаниям) + генератор демо-данных.
- WayForPay → Stripe Checkout в тестовом режиме (работает в Польше, тестовые карты).

## Стек
- Next.js 16 (App Router, TypeScript, Tailwind CSS)
- Supabase: Postgres + Auth (email/пароль + Google OAuth), Row Level Security
- OpenAI API (gpt-4o-mini) — AI-агент и прогноз
- Stripe Checkout (test mode) — премиум
- Vercel — хостинг, GitHub — репозиторий

## База данных (supabase/schema.sql)
- `profiles` — профиль пользователя: id (= auth.users.id), email, is_premium
- `transactions` — транзакции: user_id, date, description, amount (минус = расход),
  currency (PLN), category, source (csv | demo)
- RLS: каждый пользователь видит и меняет только свои строки
- Триггер: при регистрации автоматически создаётся profile

## Страницы
- `/` — лендинг (если вошёл — редирект в кабинет)
- `/login` — вход и регистрация (email + Google)
- `/dashboard` — обзор: сумма расходов за месяц, топ-категория, крупнейшая покупка,
  график по месяцам, разбивка по категориям, последние операции
- `/dashboard/import` — загрузка CSV из iPKO + кнопка «Демо-данные»
- `/dashboard/chat` — AI-агент: вопросы о расходах обычным языком
- `/dashboard/premium` — статус премиума, оплата через Stripe, AI-прогноз (премиум)

## API
- `POST /api/import` — приём распарсенных транзакций, категоризация, запись в БД
- `POST /api/demo` — генерация демо-транзакций
- `POST /api/chat` — вопрос AI-агенту (данные только текущего пользователя)
- `POST /api/forecast` — AI-прогноз на следующий месяц (только премиум)
- `POST /api/stripe/checkout` — создание Stripe Checkout Session
- `GET /auth/callback` — обмен кода OAuth на сессию

## Безопасность
- Ключи только в `.env.local` (в .gitignore)
- RLS на всех таблицах — чужие данные недоступны даже при ошибке в коде
- Проверка пользователя на сервере в каждом API-маршруте

## Этапы
1. ✅ Скаффолд Next.js + зависимости
2. Схема БД + SQL для Supabase
3. Auth: страницы входа, proxy-защита /dashboard, OAuth callback
4. Импорт CSV + демо-данные + категоризация
5. Дашборд с графиками (Recharts)
6. AI-агент (OpenAI)
7. Премиум + Stripe Checkout + прогноз
8. Локальное тестирование → GitHub → Vercel
