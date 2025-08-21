"use client";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabaseClient";

type Show = { id: string; date: string; venue: string | null; city: string | null; country: string | null; artist: string };

export default function ShowsPage() {
  const [shows, setShows] = useState<Show[]>([]);
  const [artistName, setArtistName] = useState("");
  const [date, setDate] = useState("");
  const [venue, setVenue] = useState("");
  const [city, setCity] = useState("");
  const [country, setCountry] = useState("");
  const [msg, setMsg] = useState("");

  const load = async () => {
    const { data } = await supabase
      .from("shows")
      .select("id, date, venue, city, country, artists(name)")
      .order("date", { ascending: false });
    setShows((data ?? []).map((s: any) => ({
      id: s.id, date: s.date, venue: s.venue, city: s.city, country: s.country, artist: s.artists?.name
    })));
  };

  useEffect(() => { load(); }, []);

  const createShow = async (e: React.FormEvent) => {
    e.preventDefault();
    setMsg("");
    if (!artistName || !date) { setMsg("Artist + date required"); return; }
    // upsert artist
    const { data: existing } = await supabase.from("artists").select("id").eq("name", artistName).maybeSingle();
    let artistId = existing?.id as string | undefined;
    if (!artistId) {
      const ins = await supabase.from("artists").insert({ name: artistName }).select("id").single();
      if (ins.error) return setMsg(ins.error.message);
      artistId = ins.data.id;
    }
    const insShow = await supabase.from("shows").insert({
      artist_id: artistId, date, venue, city, country
    });
    if (insShow.error) return setMsg(insShow.error.message);
    setArtistName(""); setDate(""); setVenue(""); setCity(""); setCountry("");
    setMsg("Show created."); load();
  };

  return (
    <main className="max-w-3xl mx-auto p-4 space-y-6">
      <h1 className="text-2xl font-bold">Shows</h1>

      <form onSubmit={createShow} className="bg-white p-4 rounded-2xl shadow space-y-3">
        <h2 className="font-semibold">Create Show</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          <input className="border rounded p-2" placeholder="Artist" value={artistName} onChange={e=>setArtistName(e.target.value)} />
          <input className="border rounded p-2" type="date" value={date} onChange={e=>setDate(e.target.value)} />
          <input className="border rounded p-2" placeholder="Venue" value={venue} onChange={e=>setVenue(e.target.value)} />
          <input className="border rounded p-2" placeholder="City" value={city} onChange={e=>setCity(e.target.value)} />
          <input className="border rounded p-2" placeholder="Country" value={country} onChange={e=>setCountry(e.target.value)} />
        </div>
        <button className="w-full rounded bg-black text-white py-2">Save Show</button>
        {msg && <p>{msg}</p>}
      </form>

      <div className="bg-white p-4 rounded-2xl shadow">
        <h2 className="font-semibold mb-2">All Shows</h2>
        <ul className="space-y-2">
          {shows.map(s => (
            <li key={s.id} className="border rounded p-3 flex items-center justify-between">
              <div>
                <div className="font-medium">{s.artist} — {s.date}</div>
                <div className="text-sm text-gray-600">{s.venue} · {s.city} · {s.country}</div>
              </div>
              <a className="rounded bg-black text-white px-3 py-1" href={`/shows/${s.id}`}>Open</a>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
