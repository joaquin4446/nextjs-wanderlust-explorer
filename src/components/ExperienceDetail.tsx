"use client";

import Link from "next/link";
import { ExperienceBookingCard } from "@/components/ExperienceBookingCard";
import { ExperienceHero } from "@/components/ExperienceHero";
import { ExperienceInformation } from "@/components/ExperienceInformation";
import { useFavorites } from "@/components/providers/FavoritesProvider";
import type { Experience } from "@/types/experience";

interface ExperienceDetailProps {
  experience: Experience;
}

export function ExperienceDetail({ experience }: ExperienceDetailProps) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const favorite = isFavorite(experience.id);

  return (
    <main className="mx-auto w-full max-w-7xl flex-1 px-5 py-7 sm:px-8 sm:py-10 lg:px-10 lg:py-12">
      <nav aria-label="Ruta de navegación" className="mb-5 flex items-center gap-2 text-sm text-slate-500">
        <Link href="/" className="font-medium transition hover:text-teal-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700">
          Inicio
        </Link>
        <span aria-hidden="true">/</span>
        <Link href="/experiences" className="font-medium transition hover:text-teal-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700">
          Explorar
        </Link>
        <span aria-hidden="true">/</span>
        <span className="max-w-[45vw] truncate font-semibold text-[#102b3a]" aria-current="page">
          {experience.title}
        </span>
      </nav>

      <ExperienceHero
        experience={experience}
        isFavorite={favorite}
        onToggleFavorite={() => toggleFavorite(experience.id)}
      />

      <div className="mt-7 grid items-start gap-6 lg:mt-9 lg:grid-cols-[minmax(0,1fr)_360px] lg:gap-8">
        <ExperienceInformation experience={experience} />
        <ExperienceBookingCard experience={experience} />
      </div>
    </main>
  );
}
