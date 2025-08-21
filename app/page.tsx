"use client";
import { useState } from "react";

export default function Page() {
  const [q, setQ] = useState("");

  const handleSearch = () => {
    // TODO: wire to Discogs/Supabase
    console.log("Searching:", q);
  };

  return (
    <section className="min-h-[60vh] flex flex-col items-center justify-center gap-6">
      <h2 className="text-4xl font-extrabold tracking-wide">
        Dig the Underground
      </h2>

      <div className="w-full max-w-xl flex gap-2">
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search albums, artists…"
          className="flex-1 rounded-md bg-neutral-900 text-gray-100 placeholder-gray-400 
                     border border-neutral-700 px-4 py-3 outline-none
                     focus:ring-2 focus:ring-red-600/70"
        />
        <button
          onClick={handleSearch}
          className="px-5 py-3 rounded-md font-bold bg-red-600 hover:bg-red-500 
                     text-white border border-red-700 transition"
        >
          Search
        </button>
      </div>

      <p className="text-gray-400 text-sm italic">
        Tip: we’ll add barcode scan here later.
      </p>
    </section>
  );
}
