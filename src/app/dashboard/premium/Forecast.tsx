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
    <div className="glass p-6 space-y-4">
      <h2 className="font-semibold">🔮 AI-прогноз на следующий месяц</h2>
      <button
        onClick={handleForecast}
        disabled={busy}
        className="bg-slate-100 hover:bg-slate-200 border border-slate-200 text-slate-700 disabled:opacity-50 px-5 py-2.5 rounded-xl font-semibold transition"
      >
        {busy ? "Анализирую..." : "Построить прогноз"}
      </button>
      {error && <p className="text-sm text-rose-500">{error}</p>}
      {result && (
        <div className="text-sm whitespace-pre-wrap bg-blue-50/60 border border-blue-100 rounded-xl p-4">
          {result}
        </div>
      )}
    </div>
  );
}
