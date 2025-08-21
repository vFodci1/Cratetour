"use client";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabaseClient";

export default function Nav() {
  const [email, setEmail] = useState<string | null>(null);

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => setEmail(data.user?.email ?? null));
    const { data: sub } = supabase.auth.onAuthStateChange((_e, session) => {
      setEmail(session?.user?.email ?? null);
    });
    return () => sub.subscription.unsubscribe();
  }, []);

  const signOut = async () => { await supabase.auth.signOut(); window.location.href = "/login"; };

  return (
    <header className="w-full border-b bg-white">
      <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
        <a href="/" className="font-bold">CrateTour</a>
        <nav className="flex items-center gap-4">
          <a href="/add-release">Add Release</a>
          <a href="/collection">Collection</a>
          <a href="/stickers">Stickers</a>
          <a href="/shows">Shows</a>
          {email ? (
            <button onClick={signOut} className="px-3 py-1 rounded bg-black text-white">Sign out</button>
          ) : (
            <a href="/login" className="px-3 py-1 rounded bg-black text-white">Sign in</a>
          )}
        </nav>
      </div>
    </header>
  );
}
