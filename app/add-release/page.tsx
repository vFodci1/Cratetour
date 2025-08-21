"use client";
import { useState } from "react";
import { supabase } from "@/lib/supabaseClient";

export default function AddReleasePage() {
  const [artistName, setArtistName] = useState("");
  const [title, setTitle] = useState("");
  const [year, setYear] = useState<number | "">("");
  const [format, setFormat] = useState("");
  const [variantName, setVariantName] = useState("");
  const [msg, setMsg] = useState("");

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    setMsg("");
    if (!artistName || !title || !variantName) { setMsg("Fill artist, title, and variant"); return; }

    // 1) upsert artist
    const { data: existing, error: findErr } = await supabase.from("artists").select("id").eq("name", artistName).maybeSingle();
    if (findErr) return setMsg(findErr.message);
    let artistId = existing?.id as string | undefined;
    if (!artistId) {
      const ins = await supabase.from("artists").insert({ name: artistName }).select("id").single();
      if (ins.error) return setMsg(ins.error.message);
      artistId = ins.data.id;
    }

    // 2) insert release
    const rel = await supabase.from("releases").insert({
      artist_id: artistId, title, year: year ? Number(year) : null, format
    }).select("id").single();
    if (rel.error) return setMsg(rel.error.message);

    // 3) insert variant
    const v = await supabase.from("variants").insert({ release_id: rel.data.id, name: variantName });
    if (v.error) return setMsg(v.error.message);

    setMsg("Saved! Now add a common sticker for this release in Supabase (table: stickers), then test Collection.");
    setArtistName(""); setTitle(""); setYear(""); setFormat(""); setVariantName("");
  };

  return (
    <main className="max-w-xl mx-auto p-4 space-y-4">
      <h1 className="text-2xl font-bold">Add Release</h1>
      <form onSubmit={save} className="space-y-3 bg-white p-4 rounded-2xl shadow">
        <input className="w-full border rounded p-2" placeholder="Artist" value={artistName} onChange={e=>setArtistName(e.target.value)} />
        <input className="w-full border rounded p-2" placeholder="Title" value={title} onChange={e=>setTitle(e.target.value)} />
        <div className="flex gap-2">
          <input className="w-1/2 border rounded p-2" placeholder="Year" value={year} onChange={e=>setYear(e.target.value as any)} />
          <input className="w-1/2 border rounded p-2" placeholder="Format (Vinyl/CD/...)" value={format} onChange={e=>setFormat(e.target.value)} />
        </div>
        <input className="w-full border rounded p-2" placeholder="Variant name (e.g., Blue Splatter)" value={variantName} onChange={e=>setVariantName(e.target.value)} />
        <button className="w-full rounded bg-black text-white py-2">Save Release</button>
      </form>
      {msg && <p>{msg}</p>}
    </main>
  );
}
