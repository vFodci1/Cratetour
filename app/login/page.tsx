"use client";
import { useState, useEffect } from "react";
import { supabase } from "@/lib/supabaseClient";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [msg, setMsg] = useState("");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: { emailRedirectTo: typeof window !== "undefined" ? window.location.origin : undefined },
    });
    setMsg(error ? error.message : "Check your email for the login link.");
  };

  return (
    <main className="min-h-screen flex items-center justify-center p-6">
      <form onSubmit={handleLogin} className="w-full max-w-sm space-y-4 p-6 rounded-2xl shadow bg-white">
        <h1 className="text-2xl font-bold">Sign in</h1>
        <input
          className="w-full border rounded p-2"
          type="email"
          placeholder="you@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <button className="w-full rounded bg-black text-white py-2">Send magic link</button>
        {msg && <p className="text-sm">{msg}</p>}
      </form>
    </main>
  );
}
