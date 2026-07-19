"use client";

import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export default function SignOutButton() {
  const router = useRouter();

  async function handleSignOut() {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/login");
    router.refresh();
  }

  return (
    <button
      onClick={handleSignOut}
      className="border border-slate-200 hover:bg-slate-100 text-slate-600 px-3 py-1.5 rounded-lg transition"
    >
      Выйти
    </button>
  );
}
