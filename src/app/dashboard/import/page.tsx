"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Papa from "papaparse";

type ParsedTx = {
  date: string;
  description: string;
  amount: number;
  currency: string;
};

function decodeCsv(buffer: ArrayBuffer): string {
  const utf8 = new TextDecoder("utf-8").decode(buffer);
  if (!utf8.includes("�")) return utf8;
  // Выписки iPKO часто сохранены в windows-1250
  return new TextDecoder("windows-1250").decode(buffer);
}

function parseAmount(raw: string): number | null {
  const cleaned = raw
    .replace(/\s| /g, "")
    .replace(",", ".")
    .replace(/[^0-9.+-]/g, "");
  const n = parseFloat(cleaned);
  return Number.isFinite(n) ? n : null;
}

function parseDate(raw: string): string | null {
  const s = raw.trim();
  if (/^\d{4}-\d{2}-\d{2}/.test(s)) return s.slice(0, 10);
  const m = s.match(/^(\d{2})[.\/-](\d{2})[.\/-](\d{4})/);
  if (m) return `${m[3]}-${m[2]}-${m[1]}`;
  return null;
}

function extractTransactions(text: string): ParsedTx[] {
  const result = Papa.parse<Record<string, string>>(text, {
    header: true,
    skipEmptyLines: true,
  });
  const rows = result.data;
  if (rows.length === 0) return [];

  const headers = Object.keys(rows[0]);
  const find = (...needles: string[]) =>
    headers.find((h) =>
      needles.some((n) => h.toLowerCase().includes(n))
    );

  const dateCol = find("data operacji", "data ksi", "data", "date");
  const amountCol = find("kwota", "amount");
  const currencyCol = find("waluta", "currency");
  const descCols = headers.filter((h) =>
    ["opis", "tytu", "odbiorc", "nadawc", "typ transakcji", "description"].some(
      (n) => h.toLowerCase().includes(n)
    )
  );

  if (!dateCol || !amountCol) return [];

  const out: ParsedTx[] = [];
  for (const row of rows) {
    const date = parseDate(row[dateCol] ?? "");
    const amount = parseAmount(row[amountCol] ?? "");
    if (!date || amount === null || amount === 0) continue;
    const description =
      descCols
        .map((c) => (row[c] ?? "").trim())
        .filter(Boolean)
        .join(" · ")
        .slice(0, 300) || "Операция";
    out.push({
      date,
      description,
      amount,
      currency: (currencyCol && row[currencyCol]?.trim()) || "PLN",
    });
  }
  return out;
}

export default function ImportPage() {
  const router = useRouter();
  const [status, setStatus] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function upload(transactions: ParsedTx[], source: string) {
    const res = await fetch("/api/import", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ transactions, source }),
    });
    const json = await res.json();
    if (!res.ok) throw new Error(json.error ?? "Ошибка сервера");
    return json.inserted as number;
  }

  async function handleFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setBusy(true);
    setStatus("Читаю файл...");
    try {
      const text = decodeCsv(await file.arrayBuffer());
      const transactions = extractTransactions(text);
      if (transactions.length === 0) {
        setStatus(
          "Не удалось распознать транзакции. Проверьте, что это CSV-выписка из iPKO (история операций → экспорт → CSV)."
        );
        return;
      }
      setStatus(`Найдено операций: ${transactions.length}. Сохраняю...`);
      const inserted = await upload(transactions, "csv");
      setStatus(`Готово! Сохранено операций: ${inserted}.`);
      router.refresh();
    } catch (err) {
      setStatus(`Ошибка: ${err instanceof Error ? err.message : String(err)}`);
    } finally {
      setBusy(false);
      e.target.value = "";
    }
  }

  async function handleDemo() {
    setBusy(true);
    setStatus("Генерирую демо-данные...");
    try {
      const res = await fetch("/api/demo", { method: "POST" });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error ?? "Ошибка сервера");
      setStatus(`Готово! Создано демо-операций: ${json.inserted}.`);
      router.refresh();
    } catch (err) {
      setStatus(`Ошибка: ${err instanceof Error ? err.message : String(err)}`);
    } finally {
      setBusy(false);
    }
  }

  async function handleClear() {
    if (!confirm("Удалить все ваши транзакции из базы?")) return;
    setBusy(true);
    try {
      const res = await fetch("/api/import", { method: "DELETE" });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error ?? "Ошибка сервера");
      setStatus("Все транзакции удалены.");
      router.refresh();
    } catch (err) {
      setStatus(`Ошибка: ${err instanceof Error ? err.message : String(err)}`);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="max-w-2xl space-y-6">
      <h1 className="text-2xl font-bold">Импорт данных</h1>

      <section className="bg-slate-900 rounded-2xl p-6 space-y-3">
        <h2 className="font-semibold">Выписка из iPKO (PKO BP)</h2>
        <ol className="text-sm text-slate-400 list-decimal list-inside space-y-1">
          <li>Войдите в iPKO → Мои продукты → счёт → История операций</li>
          <li>Выберите период и нажмите «Загрузить» → формат CSV</li>
          <li>Загрузите скачанный файл сюда</li>
        </ol>
        <label className="block">
          <span className="sr-only">Выбрать CSV-файл</span>
          <input
            type="file"
            accept=".csv,text/csv"
            disabled={busy}
            onChange={handleFile}
            className="block w-full text-sm text-slate-400 file:mr-4 file:py-2.5 file:px-5 file:rounded-xl file:border-0 file:font-semibold file:bg-emerald-500 file:text-slate-950 hover:file:bg-emerald-400 file:transition file:cursor-pointer"
          />
        </label>
        <p className="text-xs text-slate-500">
          Файл обрабатывается в вашем браузере, в базу попадают только дата,
          описание, сумма и валюта операций.
        </p>
      </section>

      <section className="bg-slate-900 rounded-2xl p-6 space-y-3">
        <h2 className="font-semibold">Нет выписки под рукой?</h2>
        <p className="text-sm text-slate-400">
          Создайте реалистичные демо-данные (около 130 операций за 4 месяца:
          Żabka, Biedronka, Orlen, Netflix и другие) — чтобы посмотреть, как
          работает платформа.
        </p>
        <button
          onClick={handleDemo}
          disabled={busy}
          className="bg-slate-700 hover:bg-slate-600 disabled:opacity-50 px-5 py-2.5 rounded-xl font-semibold transition"
        >
          Создать демо-данные
        </button>
      </section>

      <section className="bg-slate-900 rounded-2xl p-6 space-y-3">
        <h2 className="font-semibold">Очистка</h2>
        <button
          onClick={handleClear}
          disabled={busy}
          className="border border-rose-500/50 text-rose-400 hover:bg-rose-500/10 disabled:opacity-50 px-5 py-2.5 rounded-xl font-semibold transition"
        >
          Удалить все мои транзакции
        </button>
      </section>

      {status && <p className="text-sm text-amber-300">{status}</p>}
    </div>
  );
}
