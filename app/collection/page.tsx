"use client";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabaseClient";

type Row = { id: string; title: string; artist: string; variant_id: string; variant_name: string; };

export default function CollectionPage() {
  const [rows, setRows] = useState<Row[]>([]);
  const [variants, setVariants] = useState<any[]>([]);
  const [pickVariant, setPickVariant] = useState("");
  const [msg, setMsg] = useState("");

  useEffect(() => {
    (async () => {
      const { data: v } = await supabase
        .from("variants")
        .select("id, name, releases(title, artists(name))")
        .order("name", { ascending: true });
      setVariants(v ?? []);

      const { data: c, error } = await supabase.rpc("get_my_collection");
      if (!error && c) setRows(c as Row[]);
    })();
  }, []);

  const addToCollection = async () => {
    const { data: u } = await supabase.auth.getUser();
    const userId = u.user?.id;
    if (!userId) { setMsg("Sign in first"); return; }
    if (!pickVariant) { setMsg("Pick a variant"); return; }

    const { error } = await supabase.from("collection_items").insert({ user_id: userId, variant_id: pickVariant });
    if (error) return setMsg(error.message);
    setMsg("Added! Click 'Refresh' to reload.");
  };

  const refresh = async () => {
    const { data: c, error } = await supabase.rpc("get_my_collection");
    if (!error && c) setRows(c as Row[]);
  };

  return (
    <main className="max-w-3xl mx-auto p-4 space-y-6">
      <h1 className="text-2xl font-bold">Your Collection</h1>

      <div className="bg-white p-4 rounded-2xl shadow space-y-3">
        <label className="block text-sm font-medium">Add a variant</label>
        <select className="w-full border rounded p-2" value={pickVariant} onChange={(e)=>setPickVariant(e.target.value)}>
          <option value="">-- choose --</option>
          {variants.map((v) => (
            <option key={v.id} value={v.id}>
              {v.releases?.artists?.name} — {v.releases?.title} — {v.name}
            </option>
          ))}
        </select>
        <div className="flex gap-2">
          <button onClick={addToCollection} className="flex-1 rounded bg-black text-white py-2">Add to Collection</button>
          <button onClick={refresh} className="flex-1 rounded border py-2">Refresh</button>
        </div>
        {msg && <p>{msg}</p>}
      </div>

      <div className="bg-white p-4 rounded-2xl shadow">
        <h2 className="font-semibold mb-2">My Items</h2>
        {rows.length === 0 ? <p>No items yet.</p> : (
          <ul className="space-y-2">
            {rows.map((r) => (
              <li key={r.id} className="border rounded p-3">
                <div className="font-medium">{r.artist} — {r.title}</div>
                <div className="text-sm text-gray-600">{r.variant_name}</div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </main>
  );
}
