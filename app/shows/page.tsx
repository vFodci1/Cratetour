export default function ShowsPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-4xl font-extrabold text-green-400">🎤 Basement Shows</h1>
      <p className="text-gray-300">
        Keep track of gigs, basement shows, and concerts you’ve been to or want to go to.
      </p>
      <div className="p-6 border-2 border-dashed border-green-500/70 rounded-xl bg-neutral-900/60">
        <p className="text-gray-400 italic">No shows logged yet... better hit up the next gig!</p>
      </div>
    </div>
  );
}