import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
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
      <div className="text-center py-24">
        <h1 className="text-2xl font-bold mb-3">Данных пока нет</h1>
        <p className="text-slate-400 mb-8">
          Загрузите CSV-выписку из iPKO или создайте демо-данные — и здесь
          появится аналитика ваших расходов.
        </p>
        <Link
          href="/dashboard/import"
          className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-semibold px-6 py-3 rounded-xl transition"
        >
          Перейти к импорту
        </Link>
      </div>
    );
  }

  const expenses = transactions.filter((t) => t.amount < 0);

  const now = new Date();
  const monthKey = (d: Date) =>
    `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
  const thisMonth = monthKey(now);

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

  const stats: Array<[string, string, string]> = [
    ["Расходы в этом месяце", fmt(spentThisMonth), "💸"],
    ["Всего операций", String(transactions.length), "🧾"],
    [
      "Топ-категория",
      categories[0] ? `${categories[0].name} · ${fmt(categories[0].value)}` : "—",
      "🏆",
    ],
    [
      "Крупнейшая покупка",
      biggest ? `${fmt(Math.abs(biggest.amount))}` : "—",
      "🛒",
    ],
  ];

  return (
    <div className="space-y-8">
      <h1 className="text-2xl font-bold">Обзор финансов</h1>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map(([title, value, icon]) => (
          <div key={title} className="bg-slate-900 rounded-2xl p-5">
            <div className="text-xl mb-2">{icon}</div>
            <div className="text-sm text-slate-400">{title}</div>
            <div className="text-lg font-bold mt-1">{value}</div>
          </div>
        ))}
      </div>

      <DashboardCharts months={months} categories={categories.slice(0, 8)} />

      <section className="bg-slate-900 rounded-2xl p-5">
        <h2 className="font-semibold mb-4">Последние операции</h2>
        <div className="divide-y divide-slate-800">
          {transactions.slice(0, 10).map((t) => (
            <div key={t.id} className="flex items-center gap-4 py-3 text-sm">
              <span className="text-slate-500 w-24 shrink-0">{t.date}</span>
              <span className="flex-1 truncate">{t.description}</span>
              <span className="text-slate-400 hidden sm:inline">
                {t.category}
              </span>
              <span
                className={`font-semibold ${
                  t.amount < 0 ? "text-rose-400" : "text-emerald-400"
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
