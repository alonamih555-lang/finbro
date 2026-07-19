"use client";

import { useState } from "react";

export default function BuyButton() {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleBuy() {
    setBusy(true);
    setError(null);
    try {
      const res = await fetch("/api/stripe/checkout", { method: "POST" });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error ?? "Ошибка сервера");
      window.location.href = json.url;
    } catch (err) {
      setError(err instanceof Error ? err.message : "Ошибка");
      setBusy(false);
    }
  }

  return (
    <div>
      <button
        onClick={handleBuy}
        disabled={busy}
        className="bg-emerald-500 hover:bg-emerald-400 disabled:opacity-50 text-slate-950 font-semibold px-6 py-3 rounded-xl transition"
      >
        {busy ? "Открываю оплату..." : "Купить премиум"}
      </button>
      {error && <p className="text-sm text-rose-400 mt-2">{error}</p>}
    </div>
  );
}
