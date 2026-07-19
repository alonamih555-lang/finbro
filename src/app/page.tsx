import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export default async function Home() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (user) redirect("/dashboard");

  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-950 to-slate-900 text-white flex flex-col items-center justify-center px-6">
      <div className="max-w-2xl text-center">
        <p className="text-emerald-400 font-semibold tracking-widest uppercase mb-4">
          FinBro PL
        </p>
        <h1 className="text-4xl sm:text-5xl font-bold leading-tight mb-6">
          Ваши финансы из PKO BP — понятно, наглядно, с AI
        </h1>
        <p className="text-slate-300 text-lg mb-10">
          Загрузите выписку из iPKO — получите дашборд расходов по категориям,
          графики по месяцам и AI-агента, который отвечает на вопросы о ваших
          тратах обычным языком.
        </p>
        <div className="flex gap-4 justify-center">
          <Link
            href="/login"
            className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-semibold px-8 py-3 rounded-xl transition"
          >
            Начать бесплатно
          </Link>
        </div>
        <div className="grid sm:grid-cols-3 gap-4 mt-16 text-left">
          {[
            ["📊", "Дашборд", "Расходы по категориям и месяцам"],
            ["🤖", "AI-агент", "Вопросы о тратах обычным языком"],
            ["🔒", "Приватность", "Каждый видит только свои данные"],
          ].map(([icon, title, text]) => (
            <div key={title} className="bg-slate-800/60 rounded-xl p-5">
              <div className="text-2xl mb-2">{icon}</div>
              <div className="font-semibold mb-1">{title}</div>
              <div className="text-sm text-slate-400">{text}</div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
