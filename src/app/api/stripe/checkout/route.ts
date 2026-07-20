import { NextResponse } from "next/server";
import Stripe from "stripe";
import { createClient } from "@/lib/supabase/server";

export async function POST(request: Request) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    return NextResponse.json({ error: "Не авторизован" }, { status: 401 });
  }

  // Адрес сайта берём из самого запроса — работает и локально, и на Vercel
  const siteUrl = new URL(request.url).origin;
  const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);

  try {
    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      customer_email: user.email ?? undefined,
      metadata: { user_id: user.id },
      line_items: [
        {
          price_data: {
            currency: "pln",
            product_data: {
              name: "FinBro Premium",
              description: "AI-прогноз расходов и расширенная аналитика",
            },
            unit_amount: 1999, // 19,99 zł
          },
          quantity: 1,
        },
      ],
      success_url: `${siteUrl}/dashboard/premium?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${siteUrl}/dashboard/premium`,
    });

    return NextResponse.json({ url: session.url });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Ошибка Stripe";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
