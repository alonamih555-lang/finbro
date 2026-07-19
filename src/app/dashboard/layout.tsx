import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import SignOutButton from "./SignOutButton";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <header className="border-b border-slate-800">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center gap-6">
          <Link href="/dashboard" className="font-bold text-emerald-400">
            FinBro PL
          </Link>
          <nav className="flex gap-4 text-sm text-slate-300">
            <Link href="/dashboard" className="hover:text-white">
              Обзор
            </Link>
            <Link href="/dashboard/import" className="hover:text-white">
              Импорт
            </Link>
            <Link href="/dashboard/chat" className="hover:text-white">
              AI-агент
            </Link>
            <Link href="/dashboard/premium" className="hover:text-white">
              Премиум
            </Link>
          </nav>
          <div className="ml-auto flex items-center gap-3 text-sm text-slate-400">
            <span className="hidden sm:inline">{user.email}</span>
            <SignOutButton />
          </div>
        </div>
      </header>
      <main className="max-w-6xl mx-auto px-4 py-8">{children}</main>
    </div>
  );
}
