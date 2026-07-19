import { NextResponse } from "next/server";
import OpenAI from "openai";
import { createClient } from "@/lib/supabase/server";
import { buildFinanceContext } from "@/lib/financeContext";

export async function POST() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    return NextResponse.json({ error: "Не авторизован" }, { status: 401 });
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("is_premium")
    .eq("id", user.id)
    .single();

  if (!profile?.is_premium) {
    return NextResponse.json(
      { error: "Прогноз доступен только премиум-пользователям" },
      { status: 403 }
    );
  }

  const context = await buildFinanceContext(supabase, user.id);
  if (!context) {
    return NextResponse.json(
      { error: "Нет данных для прогноза — сначала загрузите транзакции" },
      { status: 400 }
    );
  }

  const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

  try {
    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      temperature: 0.3,
      max_tokens: 800,
      messages: [
        {
          role: "system",
          content:
            "Ты — финансовый аналитик FinBro. На основе данных пользователя составь прогноз " +
            "расходов на следующий месяц: общая ожидаемая сумма, разбивка по основным категориям, " +
            "регулярные платежи, которые точно повторятся, и 2-3 совета, где можно сэкономить. " +
            "Отвечай на русском, суммы в злотых (zł), кратко и структурированно.\n\n" +
            "ДАННЫЕ ПОЛЬЗОВАТЕЛЯ:\n" +
            context,
        },
        {
          role: "user",
          content: "Составь прогноз моих расходов на следующий месяц.",
        },
      ],
    });

    const forecast =
      completion.choices[0]?.message?.content ?? "Не удалось построить прогноз.";
    return NextResponse.json({ forecast });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Ошибка OpenAI";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
