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
    <main className="min-h-screen text-white flex flex-col items-center justify-center px-6 py-16 relative">
      <SkyBackground />

      <div className="max-w-3xl text-center animate-rise">
        <p className="font-display text-emerald-400 tracking-[0.35em] uppercase text-sm mb-6 glow-text">
          FinBro PL
        </p>
        <h1 className="font-display text-4xl sm:text-6xl font-bold leading-tight mb-6">
          Финансы{" "}
          <span className="bg-gradient-to-r from-emerald-300 via-teal-200 to-cyan-300 bg-clip-text text-transparent">
            под контролем
          </span>
        </h1>
        <p className="text-slate-300/90 text-lg sm:text-xl mb-10 max-w-xl mx-auto">
          Загрузите выписку из iPKO — и ваши расходы превратятся в живую
          картину: категории, графики и AI-агент, который отвечает на вопросы
          о деньгах обычным языком.
        </p>
        <Link
          href="/login"
          className="inline-block bg-gradient-to-r from-emerald-400 to-teal-400 hover:from-emerald-300 hover:to-teal-300 text-slate-950 font-display font-semibold px-10 py-4 rounded-2xl transition shadow-[0_0_40px_-8px_rgba(52,211,153,0.6)] hover:shadow-[0_0_60px_-8px_rgba(52,211,153,0.8)]"
        >
          Начать бесплатно
        </Link>

        <div className="grid sm:grid-cols-3 gap-4 mt-20 text-left">
          {[
            ["📊", "Живой дашборд", "Каждая злотувка находит свою категорию — от Żabki до Netflix"],
            ["🤖", "AI-агент", "«На что я трачу больше всего?» — спросите, он знает"],
            ["🌙", "Прогноз", "Премиум-луна подскажет, что ждёт ваш кошелёк в следующем месяце"],
          ].map(([icon, title, text], i) => (
            <div
              key={title}
              className="glass glass-hover p-6 animate-rise"
              style={{ animationDelay: `${0.15 * (i + 1)}s` }}
            >
              <div className="text-3xl mb-3">{icon}</div>
              <div className="font-display font-semibold mb-2">{title}</div>
              <div className="text-sm text-slate-400 leading-relaxed">
                {text}
              </div>
            </div>
          ))}
        </div>

        <p className="text-slate-500 text-xs mt-16">
          🔒 Каждый пользователь видит только свои данные · Row Level Security
        </p>
      </div>
    </main>
  );
}
