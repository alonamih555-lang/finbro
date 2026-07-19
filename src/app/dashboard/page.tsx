import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import CountUp from "@/components/CountUp";
import DashboardCharts from "./DashboardCharts";

type Tx = {
  id: number;
  date: string;
  description: string;
  amount: number;
  currency: string;
  category: string;
};

const fmt = (n: number) =>
  new Intl.NumberFormat("pl-PL", {
    style: "currency",
    currency: "PLN",
  }).format(n);

export default async function DashboardPage() {
  const supabase = await createClient();
  const { data } = await supabase
    .from("transactions")
    .select("id, date, description, amount, currency, category")
    .order("date", { ascending: false })
    .limit(2000);

  const transactions: Tx[] = data ?? [];

  if (transactions.length === 0) {
    return (
      <div className="text-center py-24 animate-rise">
        <div className="text-5xl mb-6">📊</div>
        <h1 className="font-display text-2xl font-bold mb-3 text-slate-900">
          Данных пока нет
        </h1>
        <p className="text-slate-500 mb-8 max-w-md mx-auto">
          Загрузите CSV-выписку из iPKO или создайте демо-данные — и дашборд
          оживёт: графики, категории и аналитика ваших расходов.
        </p>
        <Link
          href="/dashboard/import"
          className="inline-block bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-400 hover:to-blue-500 text-white font-semibold px-8 py-3 rounded-xl transition shadow-[0_10px_30px_-10px_rgba(37,99,235,0.6)]"
        >
          Перейти к импорту
        </Link>
      </div>
    );
  }

  const expenses = transactions.filter((t) => t.amount < 0);

  const now = new Date();
  const thisMonth = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;

  const spentThisMonth = expenses
    .filter((t) => t.date.startsWith(thisMonth))
    .reduce((s, t) => s + Math.abs(t.amount), 0);

  const byCategory = new Map<string, number>();
  for (const t of expenses) {
    byCategory.set(
      t.category,
      (byCategory.get(t.category) ?? 0) + Math.abs(t.amount)
    );
  }
  const categories = [...byCategory.entries()]
    .map(([name, value]) => ({ name, value: Math.round(value * 100) / 100 }))
    .sort((a, b) => b.value - a.value);

  const byMonth = new Map<string, number>();
  for (const t of expenses) {
    const key = t.date.slice(0, 7);
    byMonth.set(key, (byMonth.get(key) ?? 0) + Math.abs(t.amount));
  }
  const months = [...byMonth.entries()]
    .sort(([a], [b]) => a.localeCompare(b))
    .slice(-6)
    .map(([month, value]) => ({
      month,
      value: Math.round(value * 100) / 100,
    }));

  const biggest = expenses.reduce(
    (max, t) => (Math.abs(t.amount) > Math.abs(max.amount) ? t : max),
    expenses[0] ?? transactions[0]
  );

  return (
    <div className="space-y-6">
      <h1 className="font-display text-2xl font-bold animate-rise text-slate-900">
        Обзор финансов
      </h1>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          {
            icon: "💸",
            title: "Расходы в этом месяце",
            node: <CountUp value={spentThisMonth} decimals={2} suffix=" zł" />,
          },
          {
            icon: "🧾",
            title: "Всего операций",
            node: <CountUp value={transactions.length} />,
          },
          {
            icon: "🏆",
            title: "Топ-категория",
            node: categories[0] ? (
              <>
                {categories[0].name} ·{" "}
                <CountUp value={categories[0].value} suffix=" zł" />
              </>
            ) : (
              "—"
            ),
          },
          {
            icon: "🛒",
            title: "Крупнейшая покупка",
            node: biggest ? (
              <CountUp
                value={Math.abs(biggest.amount)}
                decimals={2}
                suffix=" zł"
              />
            ) : (
              "—"
            ),
          },
        ].map(({ icon, title, node }, i) => (
          <div
            key={title}
            className="glass glass-hover p-5 animate-rise"
            style={{ animationDelay: `${0.08 * i}s` }}
          >
            <div className="text-2xl mb-2">{icon}</div>
            <div className="text-sm text-slate-500">{title}</div>
            <div className="font-display text-lg font-semibold mt-1 text-blue-700">
              {node}
            </div>
          </div>
        ))}
      </div>

      <DashboardCharts months={months} categories={categories.slice(0, 8)} />

      <section
        className="glass p-5 animate-rise"
        style={{ animationDelay: "0.3s" }}
      >
        <h2 className="font-display font-semibold mb-4 text-slate-800">
          Последние операции
        </h2>
        <div className="divide-y divide-slate-100">
          {transactions.slice(0, 10).map((t) => (
            <div key={t.id} className="flex items-center gap-4 py-3 text-sm">
              <span className="text-slate-400 w-24 shrink-0">{t.date}</span>
              <span className="flex-1 truncate text-slate-700">
                {t.description}
              </span>
              <span className="text-slate-500 hidden sm:inline text-xs px-2 py-1 rounded-full bg-blue-50">
                {t.category}
              </span>
              <span
                className={`font-semibold ${
                  t.amount < 0 ? "text-rose-500" : "text-emerald-600"
                }`}
              >
                {fmt(t.amount)}
              </span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
