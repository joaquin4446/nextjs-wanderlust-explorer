import Link from "next/link";
import type { Experience } from "@/types/experience";

interface ExperienceCardProps {
  experience: Experience;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
}

export function ExperienceCard({
  experience,
  isFavorite,
  onToggleFavorite,
}: ExperienceCardProps) {
  return (
    <article className="group relative overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-[0_12px_35px_-24px_rgba(16,43,58,0.38)] transition duration-200 hover:-translate-y-1 hover:shadow-[0_20px_45px_-24px_rgba(16,43,58,0.42)]">
      <Link
        href={`/experiences/${experience.id}`}
        aria-label={`Ver detalle: ${experience.title}`}
        className="absolute inset-0 z-0 rounded-3xl focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-teal-700"
      >
        <span className="sr-only">Ver detalle de {experience.title}</span>
      </Link>

      <div className="relative aspect-[4/3] overflow-hidden bg-teal-50">
        {/* Dataset images are remote placeholders; avoid requiring next.config host changes. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={experience.imageUrl}
          alt={`Paisaje de ${experience.destination}`}
          loading="lazy"
          className="absolute inset-0 size-full object-cover transition duration-500 group-hover:scale-105"
        />
        <span className="pointer-events-none absolute top-3 left-3 z-10 rounded-full border border-white/70 bg-white/90 px-3 py-1.5 text-[11px] font-bold text-teal-950 shadow-sm backdrop-blur-sm">
          {experience.category}
        </span>
        <button
          type="button"
          aria-label={isFavorite ? `Quitar ${experience.title} de favoritos` : `Añadir ${experience.title} a favoritos`}
          aria-pressed={isFavorite}
          onClick={(event) => {
            event.preventDefault();
            event.stopPropagation();
            onToggleFavorite(experience.id);
          }}
          className={`absolute top-3 right-3 z-20 flex size-10 items-center justify-center rounded-full shadow-md transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 ${
            isFavorite
              ? "bg-[#f47a64] text-white"
              : "bg-white/95 text-slate-700 hover:bg-white hover:text-[#e96852]"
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
      </div>

      <div className="relative z-10 pointer-events-none p-4 sm:p-5">
        <p className="flex items-center gap-1.5 text-xs font-medium text-slate-500">
          <svg viewBox="0 0 20 20" fill="none" className="size-4 text-teal-700" aria-hidden="true">
            <path d="M16.2 8.3c0 4.5-6.2 9-6.2 9s-6.2-4.5-6.2-9a6.2 6.2 0 1 1 12.4 0Z" stroke="currentColor" strokeWidth="1.5" />
            <circle cx="10" cy="8.2" r="2" stroke="currentColor" strokeWidth="1.5" />
          </svg>
          {experience.destination}
        </p>
        <h2 className="mt-2 line-clamp-2 min-h-[3.25rem] text-lg leading-snug font-bold tracking-tight text-[#102b3a] sm:text-xl">
          {experience.title}
        </h2>
        <div className="mt-4 flex items-end justify-between gap-3 border-t border-slate-100 pt-3">
          <p className="flex items-center gap-1 text-sm font-bold text-slate-800">
            <span className="text-[#f47a64]" aria-hidden="true">★</span>
            <span>{experience.rating.toFixed(1)}</span>
            <span className="font-normal text-slate-400">/ 5</span>
          </p>
          <p className="text-right text-xs text-slate-500">
            From <span className="text-lg font-extrabold tracking-tight text-[#102b3a]">${experience.price}</span>
          </p>
        </div>
      </div>
    </article>
  );
}
