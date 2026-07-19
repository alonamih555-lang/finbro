import Stripe from "stripe";
import { createClient } from "@/lib/supabase/server";
import BuyButton from "./BuyButton";
import Forecast from "./Forecast";

export default async function PremiumPage({
  searchParams,
}: {
  searchParams: Promise<{ session_id?: string }>;
}) {
  const { session_id } = await searchParams;
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  let justActivated = false;

  // Возврат со Stripe Checkout: проверяем оплату и включаем премиум
  if (session_id && user && process.env.STRIPE_SECRET_KEY) {
    try {
      const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
      const session = await stripe.checkout.sessions.retrieve(session_id);
      if (
        session.payment_status === "paid" &&
        session.metadata?.user_id === user.id
      ) {
        await supabase
          .from("profiles")
          .update({ is_premium: true, premium_since: new Date().toISOString() })
          .eq("id", user.id);
        justActivated = true;
      }
    } catch {
      // Неверный session_id — просто показываем обычную страницу
    }
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("is_premium")
    .eq("id", user?.id ?? "")
    .single();

  const isPremium = Boolean(profile?.is_premium);

  return (
    <div className="max-w-2xl space-y-6">
      <h1 className="text-2xl font-bold">Премиум</h1>

      {justActivated && (
        <div className="bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 rounded-2xl p-4">
          Оплата прошла успешно — премиум активирован! 🎉
        </div>
      )}

      {isPremium ? (
        <>
          <div className="bg-slate-900 rounded-2xl p-6">
            <p className="text-emerald-400 font-semibold mb-1">
              ⭐ Премиум активен
            </p>
            <p className="text-sm text-slate-400">
              Вам доступен AI-прогноз расходов на следующий месяц.
            </p>
          </div>
          <Forecast />
        </>
      ) : (
        <div className="bg-slate-900 rounded-2xl p-6 space-y-4">
          <div>
            <p className="font-semibold text-lg mb-1">
              FinBro Premium — 19,99 zł
            </p>
            <ul className="text-sm text-slate-400 list-disc list-inside space-y-1">
              <li>AI-прогноз расходов на следующий месяц</li>
              <li>Рекомендации, где можно сэкономить</li>
              <li>Поддержка развития проекта 💚</li>
            </ul>
          </div>
          <BuyButton />
          <p className="text-xs text-slate-500">
            Оплата через Stripe в тестовом режиме: используйте карту 4242 4242
            4242 4242, любую будущую дату и любой CVC. Реальные деньги не
            списываются.
          </p>
        </div>
      )}
    </div>
  );
}
