export default function LoginPage() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-[url('/posters-bg.png')] bg-cover bg-center">
      <div className="bg-white/95 dark:bg-neutral-900/95 shadow-2xl rounded-2xl p-8 w-full max-w-sm border border-neutral-700">
        <h1 className="text-2xl font-bold text-center text-neutral-900 dark:text-white mb-6">
          Sign in
        </h1>
        <form className="space-y-4">
          <input
            type="email"
            placeholder="you@example.com"
            className="w-full px-4 py-2 rounded-lg border border-neutral-400 bg-white text-neutral-900 placeholder-neutral-500 focus:ring-2 focus:ring-pink-500 focus:outline-none"
          />
          <button
            type="submit"
            className="w-full bg-pink-600 hover:bg-pink-700 text-white font-bold py-2 px-4 rounded-lg shadow-md"
          >
            Send magic link
          </button>
        </form>
      </div>
    </div>
  );
}