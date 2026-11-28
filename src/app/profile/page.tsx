"use client";

import Link from "next/link";
import { useFavorites } from "@/components/providers/FavoritesProvider";

export default function ProfilePage() {
  const { favoriteCount } = useFavorites();

  return (
    <main className="mx-auto w-full max-w-7xl flex-1 px-5 py-10 sm:px-8 sm:py-14 lg:px-10 lg:py-16">
      <header className="mb-8 sm:mb-10">
        <p className="text-xs font-bold tracking-[0.16em] text-teal-800 uppercase">
          Tu espacio de viaje
        </p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-[#102b3a] sm:text-4xl lg:text-5xl">
          Perfil de viajero
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600 sm:text-base">
          Un rincón para reunir la inspiración de tus próximos viajes.
        </p>
      </header>

      <section className="overflow-hidden rounded-4xl border border-slate-200/80 bg-white shadow-[0_18px_55px_-40px_rgba(16,43,58,0.55)]">
        <div className="h-28 bg-linear-to-r from-[#102b3a] via-teal-800 to-[#2a938c] sm:h-36" />
        <div className="px-5 pb-6 sm:px-8 sm:pb-8">
          <div className="-mt-11 flex flex-col gap-4 sm:-mt-12 sm:flex-row sm:items-end sm:justify-between">
            <div className="flex items-end gap-4">
              <div
                className="flex size-20 shrink-0 items-center justify-center rounded-3xl border-4 border-white bg-[#f47a64] text-2xl font-extrabold tracking-wide text-white shadow-md sm:size-24 sm:text-3xl"
                aria-label="Avatar de Alex Rivera"
              >
                AR
              </div>
              <div className="pb-1">
                <h2 className="text-xl font-bold tracking-tight text-[#102b3a] sm:text-2xl">
                  Alex Rivera
                </h2>
                <p className="mt-1 flex items-center gap-1.5 text-sm text-slate-500">
                  <svg viewBox="0 0 20 20" fill="none" className="size-4 text-teal-700" aria-hidden="true">
                    <path d="M16.2 8.3c0 4.5-6.2 9-6.2 9s-6.2-4.5-6.2-9a6.2 6.2 0 1 1 12.4 0Z" stroke="currentColor" strokeWidth="1.5" />
                    <circle cx="10" cy="8.2" r="2" stroke="currentColor" strokeWidth="1.5" />
                  </svg>
                  Valencia, España
                </p>
              </div>
            </div>
            <Link
              href="/favorites"
              className="inline-flex min-h-11 items-center justify-center gap-2 self-start rounded-full border border-teal-100 bg-teal-50 px-4 text-sm font-bold text-teal-900 transition hover:border-teal-200 hover:bg-teal-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 sm:self-auto"
            >
              <svg viewBox="0 0 24 24" fill="none" className="size-4 text-[#e96852]" aria-hidden="true">
                <path d="M20.4 8.7c0 4.1-8.4 10-8.4 10S3.6 12.8 3.6 8.7A4.1 4.1 0 0 1 12 7.2a4.1 4.1 0 0 1 8.4 1.5Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
              </svg>
              Ver favoritos
            </Link>
          </div>

          <div className="mt-6 max-w-2xl border-t border-slate-100 pt-5 sm:mt-7">
            <p className="text-xs font-bold tracking-[0.12em] text-slate-500 uppercase">Sobre Alex</p>
            <p className="mt-2 text-sm leading-6 text-slate-600 sm:text-base">
              Viajero curioso, siempre en busca de sabores locales, paseos tranquilos y nuevas historias que llevar a casa.
            </p>
          </div>
        </div>
      </section>

      <section className="mt-6 grid gap-4 sm:mt-8 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] sm:gap-6" aria-label="Resumen de actividad">
        <article className="flex min-h-36 items-center gap-4 rounded-3xl border border-slate-200/80 bg-white p-5 shadow-[0_14px_40px_-34px_rgba(16,43,58,0.45)] sm:p-6">
          <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-[#fff0ed] text-[#e96852]" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" className="size-6" aria-hidden="true">
              <path d="M20.4 8.7c0 4.1-8.4 10-8.4 10S3.6 12.8 3.6 8.7A4.1 4.1 0 0 1 12 7.2a4.1 4.1 0 0 1 8.4 1.5Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
            </svg>
          </span>
          <div>
            <p className="text-3xl font-extrabold tracking-tight text-[#102b3a]" aria-live="polite">
              {favoriteCount}
            </p>
            <p className="mt-1 text-sm font-medium text-slate-600">
              {favoriteCount === 1 ? "experiencia favorita" : "experiencias favoritas"}
            </p>
          </div>
        </article>

        <article className="flex min-h-36 items-center gap-4 rounded-3xl border border-slate-200/80 bg-white p-5 shadow-[0_14px_40px_-34px_rgba(16,43,58,0.45)] sm:p-6">
          <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-teal-50 text-teal-800" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" className="size-6" aria-hidden="true">
              <path d="M3.5 18.5 10 5l3.5 7 2-3.5 5 10H3.5Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
              <path d="m8.4 8.3 2.2 2.2 1.2-1.2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
          <div>
            <p className="text-base font-bold tracking-tight text-[#102b3a]">Próxima parada</p>
            <p className="mt-1 text-sm leading-5 text-slate-600">El destino que todavía no conoces.</p>
          </div>
        </article>
      </section>

      <div className="mt-7 sm:mt-9">
        <Link
          href="/experiences"
          className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#102b3a] px-5 text-sm font-bold text-white transition hover:bg-teal-800 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-700"
        >
          Explorar experiencias <span aria-hidden="true">↗</span>
        </Link>
      </div>
    </main>
  );
}
