"use client";

import { useState } from "react";

export default function Forecast() {
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function handleForecast() {
    setBusy(true);
    setError(null);
    try {
      const res = await fetch("/api/forecast", { method: "POST" });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error ?? "Ошибка сервера");
      setResult(json.forecast);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Ошибка");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="bg-slate-900 rounded-2xl p-6 space-y-4">
      <h2 className="font-semibold">🔮 AI-прогноз на следующий месяц</h2>
      <button
        onClick={handleForecast}
        disabled={busy}
        className="bg-slate-700 hover:bg-slate-600 disabled:opacity-50 px-5 py-2.5 rounded-xl font-semibold transition"
      >
        {busy ? "Анализирую..." : "Построить прогноз"}
      </button>
      {error && <p className="text-sm text-rose-400">{error}</p>}
      {result && (
        <div className="text-sm whitespace-pre-wrap bg-slate-800 rounded-xl p-4">
          {result}
        </div>
      )}
    </div>
  );
}
