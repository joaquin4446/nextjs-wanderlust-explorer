import Link from "next/link";

interface ExperienceNotFoundProps {
  id: string;
}

export function ExperienceNotFound({ id }: ExperienceNotFoundProps) {
  return (
    <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col items-center justify-center px-5 py-20 text-center sm:px-8 sm:py-28">
      <span className="flex size-16 items-center justify-center rounded-3xl bg-teal-50 text-teal-800" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" className="size-8" aria-hidden="true">
          <circle cx="10.8" cy="10.8" r="6.6" stroke="currentColor" strokeWidth="1.7" />
          <path d="m16 16 4.3 4.3" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      </span>
      <p className="mt-6 text-xs font-bold tracking-[0.15em] text-teal-800 uppercase">Wanderlust Explorer</p>
      <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#102b3a] sm:text-4xl">Experiencia no encontrada</h1>
      <p className="mt-3 max-w-lg text-sm leading-6 text-slate-600 sm:text-base">
        No encontramos una experiencia con el identificador <code className="rounded bg-slate-100 px-1.5 py-0.5 text-sm">{id}</code>. Puede que el enlace no sea válido.
      </p>
      <Link
        href="/experiences"
        className="mt-7 inline-flex min-h-12 items-center justify-center rounded-full bg-[#102b3a] px-6 text-sm font-bold text-white transition hover:bg-teal-800 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-700"
      >
        Volver a explorar
      </Link>
    </main>
  );
}
