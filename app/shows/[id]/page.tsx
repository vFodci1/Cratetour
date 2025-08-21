"use client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { supabase } from "@/lib/supabaseClient";

export default function ShowDetailPage() {
  const params = useParams<{ id: string }>();
  const [show, setShow] = useState<any>(null);
  const [msg, setMsg] = useState("");

  useEffect(() => {
    (async () => {
      const { data } = await supabase.from("shows").select("*, artists(name)").eq("id", params.id).single();
      setShow(data);
    })();
  }, [params.id]);

  const checkIn = async () => {
    const { data: u } = await supabase.auth.getUser();
    const userId = u.user?.id;
    if (!userId) { setMsg("Sign in first"); return; }
    const { error } = await supabase.from("checkins").insert({ user_id: userId, show_id: params.id });
    if (error) return setMsg(error.message);
    setMsg("Checked in! You should have received a sticker pack.");
  };

  if (!show) return <main className="p-4">Loading…</main>;

  return (
    <main className="max-w-3xl mx-auto p-4 space-y-4">
      <h1 className="text-2xl font-bold">{show.artists?.name} — {show.date}</h1>
      <p className="text-gray-700">{show.venue} · {show.city} · {show.country}</p>
      <button onClick={checkIn} className="rounded bg-black text-white px-4 py-2">Check in</button>
      {msg && <p className="text-sm">{msg}</p>}
      <p className="text-sm text-gray-600">After checking in, visit <a className="underline" href="/stickers">/stickers</a> to see your new stickers.</p>
    </main>
  );
}
