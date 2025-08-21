"use client";
import Link from "next/link";

export default function Nav() {
  return (
    <nav className="w-full sticky top-0 z-50 bg-neutral-950/90 backdrop-blur border-b-4 border-dashed border-red-700/70">
      <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between">
        {/* Brand */}
        <Link
          href="/"
          className="text-2xl font-extrabold tracking-widest text-red-500 hover:text-yellow-400 transition-transform hover:rotate-1 hover:scale-105"
        >
          CrateTour
        </Link>

        {/* Tabs */}
        <div className="flex items-center gap-6 text-sm uppercase">
          <Link className="text-gray-100 hover:text-red-400 underline-offset-4 hover:underline" href="/collection">
            Collection
          </Link>
          <Link className="text-gray-100 hover:text-yellow-400 underline-offset-4 hover:underline" href="/stickers">
            Stickers
          </Link>
          <Link className="text-gray-100 hover:text-green-400 underline-offset-4 hover:underline" href="/shows">
            Shows
          </Link>
        </div>
      </div>
    </nav>
  );
}
