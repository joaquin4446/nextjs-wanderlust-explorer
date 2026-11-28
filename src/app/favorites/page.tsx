import Link from "next/link";

export default function FavoritesPage() {
  return (
    <main className="mx-auto w-full max-w-7xl flex-1 px-5 py-16 sm:px-8 sm:py-24 lg:px-10">
      <p className="text-xs font-bold tracking-[0.16em] text-teal-800 uppercase">Your travel shortlist</p>
      <h1 className="mt-3 text-4xl font-semibold tracking-tight text-[#102b3a] sm:text-5xl">Favorite experiences</h1>
      <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">
        Your saved experiences will appear here. Start exploring to find a moment worth keeping.
      </p>
      <Link href="/experiences" className="mt-7 inline-flex min-h-12 items-center rounded-full bg-[#102b3a] px-6 text-sm font-bold text-white transition hover:bg-teal-800 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-700">
        Explore experiences <span className="ml-2" aria-hidden="true">↗</span>
      </Link>
    </main>
  );
}
