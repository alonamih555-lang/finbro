import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import SkyBackground from "@/components/SkyBackground";

export default async function Home() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (user) redirect("/dashboard");

  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-6 py-16 relative">
      <SkyBackground />

      <div className="max-w-3xl text-center animate-rise">
        <p className="font-display text-blue-600 tracking-[0.35em] uppercase text-sm mb-6">
          FinBro PL
        </p>
        <h1 className="font-display text-4xl sm:text-6xl font-bold leading-tight mb-6 text-slate-900">
          Финансы{" "}
          <span className="bg-gradient-to-r from-sky-500 via-blue-600 to-indigo-600 bg-clip-text text-transparent">
            под контролем
          </span>
        </h1>
        <p className="text-slate-600 text-lg sm:text-xl mb-10 max-w-xl mx-auto">
          Загрузите выписку из iPKO — и ваши расходы превратятся в живую
          картину: категории, графики и AI-агент, который отвечает на вопросы
          о деньгах обычным языком.
        </p>
        <Link
          href="/login"
          className="inline-block bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-400 hover:to-blue-500 text-white font-display font-semibold px-10 py-4 rounded-2xl transition shadow-[0_12px_40px_-10px_rgba(37,99,235,0.55)] hover:shadow-[0_16px_50px_-10px_rgba(37,99,235,0.7)]"
        >
          Начать бесплатно
        </Link>

        <div className="grid sm:grid-cols-3 gap-4 mt-20 text-left">
          {[
            ["📊", "Живой дашборд", "Каждая злотувка находит свою категорию — от Żabki до Netflix"],
            ["🤖", "AI-агент", "«На что я трачу больше всего?» — спросите, он знает"],
            ["📈", "Прогноз", "Премиум подскажет, что ждёт ваш кошелёк в следующем месяце"],
          ].map(([icon, title, text], i) => (
            <div
              key={title}
              className="glass glass-hover p-6 animate-rise"
              style={{ animationDelay: `${0.15 * (i + 1)}s` }}
            >
              <div className="text-3xl mb-3">{icon}</div>
              <div className="font-display font-semibold mb-2 text-slate-800">
                {title}
              </div>
              <div className="text-sm text-slate-500 leading-relaxed">
                {text}
              </div>
            </div>
          ))}
        </div>

        <p className="text-slate-400 text-xs mt-16">
          🔒 Каждый пользователь видит только свои данные · Row Level Security
        </p>
      </div>
    </main>
  );
}
