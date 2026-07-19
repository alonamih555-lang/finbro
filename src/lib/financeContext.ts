import type { SupabaseClient } from "@supabase/supabase-js";

// Собирает сводку по финансам пользователя для передачи AI-агенту
export async function buildFinanceContext(
  supabase: SupabaseClient,
  userId: string
): Promise<string | null> {
  const { data } = await supabase
    .from("transactions")
    .select("date, description, amount, currency, category")
    .eq("user_id", userId)
    .order("date", { ascending: false })
    .limit(600);

  if (!data || data.length === 0) return null;

  const expenses = data.filter((t) => t.amount < 0);

  const byMonth = new Map<string, number>();
  const byCategory = new Map<string, number>();
  for (const t of expenses) {
    const m = t.date.slice(0, 7);
    byMonth.set(m, (byMonth.get(m) ?? 0) + Math.abs(t.amount));
    byCategory.set(
      t.category,
      (byCategory.get(t.category) ?? 0) + Math.abs(t.amount)
    );
  }

  const monthly = [...byMonth.entries()]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([m, v]) => `${m}: ${v.toFixed(2)} PLN`)
    .join("\n");

  const categories = [...byCategory.entries()]
    .sort(([, a], [, b]) => b - a)
    .map(([c, v]) => `${c}: ${v.toFixed(2)} PLN`)
    .join("\n");

  const recent = data
    .slice(0, 120)
    .map(
      (t) =>
        `${t.date} | ${t.description} | ${t.amount.toFixed(2)} ${t.currency} | ${t.category}`
    )
    .join("\n");

  return [
    `Всего операций в выборке: ${data.length} (расходов: ${expenses.length}).`,
    `\nРасходы по месяцам:\n${monthly}`,
    `\nРасходы по категориям (за весь период):\n${categories}`,
    `\nПоследние операции (дата | описание | сумма | категория), минус = расход:\n${recent}`,
  ].join("\n");
}
