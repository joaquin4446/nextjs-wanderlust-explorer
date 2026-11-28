"use client";

import Link from "next/link";
import { ExperienceCard } from "@/components/ExperienceCard";
import { useFavorites } from "@/components/providers/FavoritesProvider";
import { experiences } from "@/data/experiences";

export default function FavoritesPage() {
  const { favoriteIds, favoriteCount, toggleFavorite } = useFavorites();
  const favoriteIdSet = new Set(favoriteIds);
  const favoriteExperiences = experiences.filter((experience) =>
    favoriteIdSet.has(experience.id),
  );

  return (
    <main className="mx-auto w-full max-w-7xl flex-1 px-5 py-10 sm:px-8 sm:py-14 lg:px-10 lg:py-16">
      <header className="mb-8 flex flex-col gap-4 sm:mb-10 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-bold tracking-[0.16em] text-teal-800 uppercase">
            Tu lista de viaje
          </p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-[#102b3a] sm:text-4xl lg:text-5xl">
            Favoritos
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600 sm:text-base">
            Guarda esos momentos que te gustaría vivir y vuelve a ellos cuando quieras.
          </p>
        </div>
        {favoriteCount > 0 && (
          <p className="shrink-0 rounded-full border border-teal-100 bg-white px-4 py-2 text-sm font-semibold text-slate-600 shadow-sm">
            <span className="text-[#102b3a]">{favoriteExperiences.length}</span>{" "}
            {favoriteExperiences.length === 1 ? "experiencia guardada" : "experiencias guardadas"}
          </p>
        )}
      </header>

      {favoriteExperiences.length > 0 ? (
        <section aria-label="Tus experiencias favoritas" aria-live="polite">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 xl:grid-cols-4">
            {favoriteExperiences.map((experience) => (
              <ExperienceCard
                key={experience.id}
                experience={experience}
                isFavorite
                onToggleFavorite={toggleFavorite}
              />
            ))}
          </div>
        </section>
      ) : (
        <section className="flex min-h-90 flex-col items-center justify-center rounded-4xl border border-dashed border-slate-300 bg-white/70 px-6 py-12 text-center sm:min-h-105">
          <span className="flex size-16 items-center justify-center rounded-3xl bg-[#fff0ed] text-[#e96852]" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" className="size-8" aria-hidden="true">
              <path
                d="M20.4 8.7c0 4.1-8.4 10-8.4 10S3.6 12.8 3.6 8.7A4.1 4.1 0 0 1 12 7.2a4.1 4.1 0 0 1 8.4 1.5Z"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinejoin="round"
              />
            </svg>
          </span>
          <h2 className="mt-5 text-2xl font-bold tracking-tight text-[#102b3a] sm:text-3xl">
            Aún no tienes favoritos
          </h2>
          <p className="mt-3 max-w-md text-sm leading-6 text-slate-600 sm:text-base">
            Explora experiencias locales y guarda con el corazón las que te gustaría descubrir.
          </p>
          <Link
            href="/experiences"
            className="mt-6 inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#102b3a] px-6 text-sm font-bold text-white transition hover:bg-teal-800 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-700"
          >
            Explorar experiencias <span aria-hidden="true">↗</span>
          </Link>
        </section>
      )}
    </main>
  );
}
