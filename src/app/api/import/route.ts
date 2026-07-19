import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { categorize } from "@/lib/categorize";

const MAX_ROWS = 5000;

export async function POST(request: Request) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    return NextResponse.json({ error: "Не авторизован" }, { status: 401 });
  }

  const body = await request.json().catch(() => null);
  const transactions: unknown = body?.transactions;
  const source = body?.source === "demo" ? "demo" : "csv";

  if (!Array.isArray(transactions) || transactions.length === 0) {
    return NextResponse.json({ error: "Нет транзакций" }, { status: 400 });
  }

  const rows = transactions
    .slice(0, MAX_ROWS)
    .map((t) => ({
      user_id: user.id,
      date: String(t.date ?? "").slice(0, 10),
      description: String(t.description ?? "").slice(0, 300),
      amount: Number(t.amount),
      currency: String(t.currency ?? "PLN").slice(0, 3).toUpperCase(),
      category: categorize(String(t.description ?? "")),
      source,
    }))
    .filter(
      (r) =>
        /^\d{4}-\d{2}-\d{2}$/.test(r.date) &&
        Number.isFinite(r.amount) &&
        r.amount !== 0
    );

  if (rows.length === 0) {
    return NextResponse.json(
      { error: "Не удалось распознать ни одной операции" },
      { status: 400 }
    );
  }

  const { error } = await supabase.from("transactions").insert(rows);
  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ inserted: rows.length });
}

export async function DELETE() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    return NextResponse.json({ error: "Не авторизован" }, { status: 401 });
  }

  const { error } = await supabase
    .from("transactions")
    .delete()
    .eq("user_id", user.id);
  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ ok: true });
}
