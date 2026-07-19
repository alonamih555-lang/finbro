import { NextResponse } from "next/server";
import OpenAI from "openai";
import { createClient } from "@/lib/supabase/server";
import { buildFinanceContext } from "@/lib/financeContext";

export async function POST(request: Request) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    return NextResponse.json({ error: "Не авторизован" }, { status: 401 });
  }

  const body = await request.json().catch(() => null);
  const question = String(body?.question ?? "").trim().slice(0, 1000);
  if (!question) {
    return NextResponse.json({ error: "Пустой вопрос" }, { status: 400 });
  }

  const context = await buildFinanceContext(supabase, user.id);
  if (!context) {
    return NextResponse.json({
      answer:
        "У вас пока нет транзакций. Загрузите выписку или создайте демо-данные на странице «Импорт» — и я смогу отвечать на вопросы о ваших расходах.",
    });
  }

  const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

  try {
    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      temperature: 0.3,
      max_tokens: 700,
      messages: [
        {
          role: "system",
          content:
            "Ты — FinBro, дружелюбный финансовый аналитик. Отвечай на русском языке, кратко и по делу, " +
            "опираясь ТОЛЬКО на данные пользователя ниже. Суммы указывай в злотых (zł). " +
            "Если данных недостаточно для ответа — честно скажи об этом. Не выдумывай операции.\n\n" +
            "ДАННЫЕ ПОЛЬЗОВАТЕЛЯ:\n" +
            context,
        },
        { role: "user", content: question },
      ],
    });

    const answer =
      completion.choices[0]?.message?.content ?? "Не удалось получить ответ.";
    return NextResponse.json({ answer });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Ошибка OpenAI";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
