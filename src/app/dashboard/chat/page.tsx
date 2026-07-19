"use client";

import { useRef, useState } from "react";

type Message = { role: "user" | "assistant"; text: string };

const SUGGESTIONS = [
  "На что я потратила больше всего денег?",
  "Какие траты выглядят необычно?",
  "Как изменились мои расходы за последние месяцы?",
  "Сколько я трачу на продукты в месяц?",
];

export default function ChatPage() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  async function ask(question: string) {
    if (!question.trim() || busy) return;
    setBusy(true);
    setInput("");
    setMessages((m) => [...m, { role: "user", text: question }]);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question }),
      });
      const json = await res.json();
      const text = res.ok
        ? json.answer
        : `Ошибка: ${json.error ?? "что-то пошло не так"}`;
      setMessages((m) => [...m, { role: "assistant", text }]);
    } catch {
      setMessages((m) => [
        ...m,
        { role: "assistant", text: "Ошибка сети. Попробуйте ещё раз." },
      ]);
    } finally {
      setBusy(false);
      setTimeout(
        () => bottomRef.current?.scrollIntoView({ behavior: "smooth" }),
        50
      );
    }
  }

  return (
    <div className="max-w-2xl mx-auto flex flex-col gap-4">
      <h1 className="text-2xl font-bold">AI-агент</h1>
      <p className="text-slate-500 text-sm">
        Задавайте вопросы о своих финансах обычным языком — агент видит только
        ваши транзакции.
      </p>

      <div className="glass p-4 min-h-[360px] space-y-3">
        {messages.length === 0 && (
          <div className="space-y-2">
            <p className="text-slate-500 text-sm">Например:</p>
            {SUGGESTIONS.map((s) => (
              <button
                key={s}
                onClick={() => ask(s)}
                className="block w-full text-left text-sm bg-white border border-slate-200 hover:border-blue-300 text-slate-700 rounded-xl px-4 py-2.5 transition"
              >
                {s}
              </button>
            ))}
          </div>
        )}
        {messages.map((m, i) => (
          <div
            key={i}
            className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm whitespace-pre-wrap ${
              m.role === "user"
                ? "ml-auto bg-gradient-to-r from-sky-500 to-blue-600 text-white"
                : "bg-white border border-slate-200 text-slate-700"
            }`}
          >
            {m.text}
          </div>
        ))}
        {busy && (
          <div className="bg-white border border-slate-200 rounded-2xl px-4 py-2.5 text-sm w-fit text-slate-400">
            Думаю...
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          ask(input);
        }}
        className="flex gap-2"
      >
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ваш вопрос о расходах..."
          className="flex-1 bg-white border border-slate-200 rounded-xl px-4 py-3 outline-none focus:border-blue-400 focus:ring-2 ring-blue-100"
        />
        <button
          type="submit"
          disabled={busy || !input.trim()}
          className="bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-400 hover:to-blue-500 disabled:opacity-50 text-white font-semibold px-6 rounded-xl transition"
        >
          →
        </button>
      </form>
    </div>
  );
}
