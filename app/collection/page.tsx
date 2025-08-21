export default function CollectionPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-4xl font-extrabold text-red-400">💿 My Collection</h1>
      <p className="text-gray-300">
        Track your albums, CDs, vinyl, and tapes here. Organize your stash the way you want.
      </p>
      <div className="p-6 border-2 border-dashed border-red-700/70 rounded-xl bg-neutral-900/60">
        <p className="text-gray-400 italic">No albums yet... start digging and add some!</p>
      </div>
    </div>
  );
}
