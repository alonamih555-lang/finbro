"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export default function LoginPage() {
  const router = useRouter();
  const [mode, setMode] = useState<"login" | "register">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setMessage(null);
    const supabase = createClient();

    if (mode === "register") {
      const { error } = await supabase.auth.signUp({
        email,
        password,
        options: { emailRedirectTo: `${location.origin}/auth/callback` },
      });
      if (error) setMessage(`Ошибка: ${error.message}`);
      else
        setMessage(
          "Проверьте почту и подтвердите регистрацию по ссылке из письма. Если подтверждение отключено — просто войдите."
        );
    } else {
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });
      if (error) setMessage(`Ошибка: ${error.message}`);
      else {
        router.push("/dashboard");
        router.refresh();
      }
    }
    setLoading(false);
  }

  async function handleGoogle() {
    const supabase = createClient();
    await supabase.auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo: `${location.origin}/auth/callback` },
    });
  }

  return (
    <main className="min-h-screen bg-slate-950 text-white flex items-center justify-center px-6">
      <div className="w-full max-w-md bg-slate-900 rounded-2xl p-8 shadow-xl">
        <h1 className="text-2xl font-bold text-center mb-2">FinBro PL</h1>
        <p className="text-slate-400 text-center mb-6">
          {mode === "login" ? "Вход в личный кабинет" : "Создание аккаунта"}
        </p>

        <div className="grid grid-cols-2 gap-2 mb-6 bg-slate-800 rounded-xl p-1">
          {(["login", "register"] as const).map((m) => (
            <button
              key={m}
              onClick={() => {
                setMode(m);
                setMessage(null);
              }}
              className={`py-2 rounded-lg text-sm font-medium transition ${
                mode === m ? "bg-emerald-500 text-slate-950" : "text-slate-300"
              }`}
            >
              {m === "login" ? "Вход" : "Регистрация"}
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="email"
            required
            placeholder="Электронная почта"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full bg-slate-800 rounded-xl px-4 py-3 outline-none focus:ring-2 ring-emerald-500"
          />
          <input
            type="password"
            required
            minLength={6}
            placeholder="Пароль (минимум 6 символов)"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full bg-slate-800 rounded-xl px-4 py-3 outline-none focus:ring-2 ring-emerald-500"
          />
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-emerald-500 hover:bg-emerald-400 disabled:opacity-50 text-slate-950 font-semibold py-3 rounded-xl transition"
          >
            {loading
              ? "Подождите..."
              : mode === "login"
                ? "Войти"
                : "Зарегистрироваться"}
          </button>
        </form>

        <div className="flex items-center gap-3 my-5 text-slate-500 text-sm">
          <div className="h-px bg-slate-700 flex-1" />
          или
          <div className="h-px bg-slate-700 flex-1" />
        </div>

        <button
          onClick={handleGoogle}
          className="w-full border border-slate-700 hover:bg-slate-800 py-3 rounded-xl font-medium transition"
        >
          Войти через Google
        </button>

        {message && (
          <p className="mt-4 text-sm text-center text-amber-300">{message}</p>
        )}
      </div>
    </main>
  );
}
