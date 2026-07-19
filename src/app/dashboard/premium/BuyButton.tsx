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
        className="bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-400 hover:to-blue-500 disabled:opacity-50 text-white font-semibold px-6 py-3 rounded-xl transition"
      >
        {busy ? "Открываю оплату..." : "Купить премиум"}
      </button>
      {error && <p className="text-sm text-rose-500 mt-2">{error}</p>}
    </div>
  );
}
