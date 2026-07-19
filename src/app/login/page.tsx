"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import SkyBackground from "@/components/SkyBackground";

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
    <main className="min-h-screen flex items-center justify-center px-6 relative">
      <SkyBackground />

      <div className="w-full max-w-md glass p-8 animate-rise">
        <h1 className="font-display text-2xl font-bold text-center mb-2 text-blue-700">
          FinBro PL
        </h1>
        <p className="text-slate-500 text-center mb-6">
          {mode === "login" ? "Вход в личный кабинет" : "Создание аккаунта"}
        </p>

        <div className="grid grid-cols-2 gap-2 mb-6 bg-slate-100 rounded-xl p-1">
          {(["login", "register"] as const).map((m) => (
            <button
              key={m}
              onClick={() => {
                setMode(m);
                setMessage(null);
              }}
              className={`py-2 rounded-lg text-sm font-medium transition ${
                mode === m
                  ? "bg-gradient-to-r from-sky-500 to-blue-600 text-white shadow"
                  : "text-slate-500 hover:text-slate-800"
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
            className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 outline-none focus:border-blue-400 focus:ring-2 ring-blue-100 transition placeholder:text-slate-400"
          />
          <input
            type="password"
            required
            minLength={6}
            placeholder="Пароль (минимум 6 символов)"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 outline-none focus:border-blue-400 focus:ring-2 ring-blue-100 transition placeholder:text-slate-400"
          />
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-400 hover:to-blue-500 disabled:opacity-50 text-white font-semibold py-3 rounded-xl transition shadow-[0_10px_30px_-10px_rgba(37,99,235,0.6)]"
          >
            {loading
              ? "Подождите..."
              : mode === "login"
                ? "Войти"
                : "Зарегистрироваться"}
          </button>
        </form>

        <div className="flex items-center gap-3 my-5 text-slate-400 text-sm">
          <div className="h-px bg-slate-200 flex-1" />
          или
          <div className="h-px bg-slate-200 flex-1" />
        </div>

        <button
          onClick={handleGoogle}
          className="w-full border border-slate-200 hover:bg-slate-50 text-slate-700 py-3 rounded-xl font-medium transition"
        >
          Войти через Google
        </button>

        {message && (
          <p className="mt-4 text-sm text-center text-amber-600">{message}</p>
        )}
      </div>
    </main>
  );
}
