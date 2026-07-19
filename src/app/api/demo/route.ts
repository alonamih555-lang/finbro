import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { categorize } from "@/lib/categorize";

const MERCHANTS: Array<[string, number, number]> = [
  // [описание, мин. сумма, макс. сумма] — расходы
  ["ŻABKA Z1234 WARSZAWA", 8, 45],
  ["BIEDRONKA 456 WARSZAWA", 25, 180],
  ["LIDL SP. Z O.O. WARSZAWA", 40, 220],
  ["ORLEN STACJA 0789", 120, 350],
  ["MCDONALDS WARSZAWA", 25, 70],
  ["PYSZNE.PL PLATNOSC", 45, 120],
  ["ROSSMANN SDP WARSZAWA", 20, 130],
  ["ALLEGRO PL PLATNOSC", 30, 400],
  ["NETFLIX.COM", 43, 43],
  ["SPOTIFY AB", 24, 24],
  ["APTEKA DOZ WARSZAWA", 20, 95],
  ["UBER *TRIP", 15, 60],
  ["JAKDOJADE BILET", 4, 15],
  ["EMPIK S.A. WARSZAWA", 30, 150],
  ["PLAY - FAKTURA", 55, 55],
  ["TAURON - RACHUNEK ZA PRAD", 150, 260],
  ["BANKOMAT WYPŁATA GOTÓWKI", 100, 500],
  ["ZALANDO SE", 90, 350],
  ["KAWIARNIA COSTA COFFEE", 15, 40],
  ["DECATHLON WARSZAWA", 50, 300],
];

export async function POST() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    return NextResponse.json({ error: "Не авторизован" }, { status: 401 });
  }

  const rows = [];
  const today = new Date();

  for (let daysAgo = 0; daysAgo < 120; daysAgo++) {
    const d = new Date(today);
    d.setDate(d.getDate() - daysAgo);
    const date = d.toISOString().slice(0, 10);

    const txCount = Math.random() < 0.75 ? Math.ceil(Math.random() * 2) : 0;
    for (let i = 0; i < txCount; i++) {
      const [desc, min, max] =
        MERCHANTS[Math.floor(Math.random() * MERCHANTS.length)];
      const amount = -(min + Math.random() * (max - min));
      rows.push({
        user_id: user.id,
        date,
        description: desc,
        amount: Math.round(amount * 100) / 100,
        currency: "PLN",
        category: categorize(desc),
        source: "demo",
      });
    }

    // Зарплата раз в месяц
    if (d.getDate() === 10) {
      rows.push({
        user_id: user.id,
        date,
        description: "PRZELEW PRZYCHODZĄCY - WYNAGRODZENIE",
        amount: 6800 + Math.round(Math.random() * 400),
        currency: "PLN",
        category: "Переводы",
        source: "demo",
      });
    }
  }

  const { error } = await supabase.from("transactions").insert(rows);
  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ inserted: rows.length });
}
