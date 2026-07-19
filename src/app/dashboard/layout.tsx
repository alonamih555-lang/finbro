import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import SkyBackground from "@/components/SkyBackground";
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
    <div className="min-h-screen text-white relative">
      <SkyBackground moon={false} />

      <header className="sticky top-0 z-20 border-b border-white/10 bg-[#060613]/70 backdrop-blur-xl">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center gap-6">
          <Link
            href="/dashboard"
            className="font-display font-bold text-emerald-300 glow-text"
          >
            FinBro <span className="text-slate-500 font-normal">PL</span>
          </Link>
          <nav className="flex gap-1 text-sm text-slate-300">
            {[
              ["/dashboard", "Обзор"],
              ["/dashboard/import", "Импорт"],
              ["/dashboard/chat", "AI-агент"],
              ["/dashboard/premium", "Премиум"],
            ].map(([href, label]) => (
              <Link
                key={href}
                href={href}
                className="px-3 py-1.5 rounded-lg hover:bg-white/5 hover:text-white transition"
              >
                {label}
              </Link>
            ))}
          </nav>
          <div className="ml-auto flex items-center gap-3 text-sm text-slate-400">
            <span className="hidden sm:inline">{user.email}</span>
            <SignOutButton />
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-8 relative z-10">
        {children}
      </main>
    </div>
  );
}
