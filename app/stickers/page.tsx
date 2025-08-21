"use client";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabaseClient";

type Item = { id: string; name: string; rarity: string; image_url: string; release_title: string; artist: string; };

export default function StickersPage() {
  const [items, setItems] = useState<Item[]>([]);

  useEffect(() => {
    (async () => {
      const { data } = await supabase
        .from("user_stickers")
        .select("id, stickers(name, rarity, image_url, releases(title, artists(name)))");
      const flat = (data ?? []).map((u: any) => ({
        id: u.id,
        name: u.stickers?.name,
        rarity: u.stickers?.rarity,
        image_url: u.stickers?.image_url,
        release_title: u.stickers?.releases?.title,
        artist: u.stickers?.releases?.artists?.name,
      }));
      setItems(flat);
    })();
  }, []);

  return (
    <main className="max-w-4xl mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Your Stickers</h1>
      {items.length === 0 ? <p>No stickers yet.</p> : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {items.map((s) => (
            <div key={s.id} className="bg-white rounded-2xl shadow p-3">
              <img src={s.image_url || "https://placehold.co/300"} alt={s.name} className="w-full rounded" />
              <div className="mt-2 text-sm">
                <div className="font-medium">{s.artist} — {s.release_title}</div>
                <div className="text-gray-600">{s.name} · {s.rarity}</div>
              </div>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}
