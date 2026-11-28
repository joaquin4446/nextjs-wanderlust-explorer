import Link from "next/link";
import type { Experience } from "@/types/experience";

interface ExperienceHeroProps {
  experience: Experience;
  isFavorite: boolean;
  onToggleFavorite: () => void;
}

export function ExperienceHero({
  experience,
  isFavorite,
  onToggleFavorite,
}: ExperienceHeroProps) {
  return (
    <section className="relative isolate overflow-hidden rounded-[2rem] bg-[#102b3a] shadow-[0_24px_70px_-35px_rgba(16,43,58,0.65)]">
      <div className="relative min-h-[360px] sm:min-h-[460px] lg:min-h-[520px]">
        {/* External placeholder images are intentionally rendered without next/image host configuration. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={experience.imageUrl}
          alt={`Imagen de ${experience.title}, en ${experience.destination}`}
          fetchPriority="high"
          className="absolute inset-0 size-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#071923]/90 via-[#071923]/25 to-[#071923]/10" />

        <Link
          href="/experiences"
          className="absolute top-4 left-4 z-10 inline-flex min-h-11 items-center gap-2 rounded-full border border-white/30 bg-[#102b3a]/60 px-4 text-sm font-semibold text-white backdrop-blur-md transition hover:bg-[#102b3a]/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:top-6 sm:left-6"
        >
          <span aria-hidden="true">←</span>
          Explorar
        </Link>

        <button
          type="button"
          aria-label={isFavorite ? "Quitar de favoritos" : "Añadir a favoritos"}
          aria-pressed={isFavorite}
          onClick={onToggleFavorite}
          className={`absolute top-4 right-4 z-10 flex size-11 items-center justify-center rounded-full shadow-lg transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:top-6 sm:right-6 ${
            isFavorite
              ? "bg-[#f47a64] text-white"
              : "bg-white/95 text-[#102b3a] hover:bg-white hover:text-[#e96852]"
          }`}
        >
          <svg viewBox="0 0 24 24" className="size-5" aria-hidden="true">
            <path
              d="M20.4 8.7c0 4.1-8.4 10-8.4 10S3.6 12.8 3.6 8.7A4.1 4.1 0 0 1 12 7.2a4.1 4.1 0 0 1 8.4 1.5Z"
              fill={isFavorite ? "currentColor" : "none"}
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
          </svg>
        </button>

        <div className="absolute inset-x-0 bottom-0 z-10 p-6 text-white sm:p-10 lg:p-12">
          <div className="mb-4 flex flex-wrap items-center gap-2">
            <span className="rounded-full border border-white/30 bg-white/15 px-3.5 py-1.5 text-xs font-bold tracking-wide text-white backdrop-blur-sm">
              {experience.category}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/30 bg-white/15 px-3.5 py-1.5 text-xs font-semibold text-white backdrop-blur-sm">
              <svg viewBox="0 0 20 20" fill="none" className="size-3.5" aria-hidden="true">
                <path d="M16.2 8.3c0 4.5-6.2 9-6.2 9s-6.2-4.5-6.2-9a6.2 6.2 0 1 1 12.4 0Z" stroke="currentColor" strokeWidth="1.5" />
                <circle cx="10" cy="8.2" r="2" stroke="currentColor" strokeWidth="1.5" />
              </svg>
              {experience.destination}
            </span>
          </div>
          <h1 className="max-w-4xl text-3xl leading-tight font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
            {experience.title}
          </h1>
        </div>
      </div>
    </section>
  );
}
