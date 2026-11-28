import type { Experience } from "@/types/experience";

interface ExperienceInformationProps {
  experience: Experience;
}

export function ExperienceInformation({ experience }: ExperienceInformationProps) {
  return (
    <section className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-[0_14px_40px_-32px_rgba(16,43,58,0.4)] sm:p-8">
      <p className="text-xs font-bold tracking-[0.15em] text-teal-800 uppercase">
        Sobre esta experiencia
      </p>
      <h2 className="mt-3 text-2xl font-bold tracking-tight text-[#102b3a] sm:text-3xl">
        Una experiencia para recordar
      </h2>
      <p className="mt-5 whitespace-pre-line text-base leading-8 text-slate-600">
        {experience.description}
      </p>

      <div className="mt-7 border-t border-slate-100 pt-6">
        <h3 className="text-sm font-bold text-[#102b3a]">Detalles</h3>
        <dl className="mt-4 grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl bg-[#f4f8f7] p-4">
            <dt className="text-xs font-semibold text-slate-500">Categoría</dt>
            <dd className="mt-1.5 text-sm font-bold text-teal-900">{experience.category}</dd>
          </div>
          <div className="rounded-2xl bg-[#f4f8f7] p-4">
            <dt className="text-xs font-semibold text-slate-500">Destino</dt>
            <dd className="mt-1.5 text-sm font-bold text-teal-900">{experience.destination}</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
