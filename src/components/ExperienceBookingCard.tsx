"use client";

import { useEffect, useState } from "react";
import type { Experience } from "@/types/experience";

interface ExperienceBookingCardProps {
  experience: Experience;
}

export function ExperienceBookingCard({ experience }: ExperienceBookingCardProps) {
  const [showConfirmation, setShowConfirmation] = useState(false);

  useEffect(() => {
    if (!showConfirmation) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setShowConfirmation(false);
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [showConfirmation]);

  return (
    <aside className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-[0_18px_50px_-36px_rgba(16,43,58,0.5)] sm:p-7 lg:sticky lg:top-6">
      <p className="text-xs font-bold tracking-[0.13em] text-slate-500 uppercase">
        Precio por persona
      </p>
      <p className="mt-2 flex items-baseline gap-1.5 text-[#102b3a]">
        <span className="text-4xl font-extrabold tracking-tight">${experience.price}</span>
        <span className="text-sm font-medium text-slate-500">USD</span>
      </p>

      <div className="mt-5 flex items-center gap-3 rounded-2xl bg-[#f4f8f7] p-4">
        <span className="flex size-11 items-center justify-center rounded-xl bg-white text-[#f47a64] shadow-sm" aria-hidden="true">
          <svg viewBox="0 0 24 24" className="size-5" fill="currentColor">
            <path d="m12 2.6 2.9 5.9 6.5.9-4.7 4.6 1.1 6.5-5.8-3.1-5.8 3.1 1.1-6.5-4.7-4.6 6.5-.9L12 2.6Z" />
          </svg>
        </span>
        <div>
          <p className="text-lg leading-tight font-extrabold text-[#102b3a]">
            {experience.rating.toFixed(1)} <span className="text-xs font-medium text-slate-500">/ 5</span>
          </p>
          <p className="mt-1 text-xs text-slate-500">Valoración de esta experiencia</p>
        </div>
      </div>

      <button
        type="button"
        onClick={() => setShowConfirmation(true)}
        className="mt-6 inline-flex min-h-12 w-full items-center justify-center rounded-full bg-[#f47a64] px-5 text-sm font-bold text-white shadow-[0_10px_24px_-12px_rgba(244,122,100,0.9)] transition hover:bg-[#e96852] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#e96852]"
      >
        Consultar disponibilidad
      </button>
      <p className="mt-3 text-center text-xs leading-5 text-slate-500">
        Experiencia demostrativa · sin pagos ni reservas reales
      </p>

      {showConfirmation && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="availability-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#071923]/55 p-4 backdrop-blur-sm"
          onClick={() => setShowConfirmation(false)}
        >
          <div
            className="w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl sm:p-8"
            onClick={(event) => event.stopPropagation()}
          >
            <span className="flex size-12 items-center justify-center rounded-2xl bg-teal-50 text-teal-800" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" className="size-6" aria-hidden="true">
                <path d="m5 12.5 4.4 4.3L19.5 6.8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
            <h2 id="availability-title" className="mt-5 text-xl font-bold tracking-tight text-[#102b3a]">
              ¡Gracias por tu interés!
            </h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              Esta es una demostración académica. La consulta de disponibilidad para “{experience.title}” no se envía y no se ha realizado ninguna reserva.
            </p>
            <button
              type="button"
              autoFocus
              onClick={() => setShowConfirmation(false)}
              className="mt-6 inline-flex min-h-11 w-full items-center justify-center rounded-full bg-[#102b3a] px-5 text-sm font-bold text-white transition hover:bg-teal-800 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-700"
            >
              Entendido
            </button>
          </div>
        </div>
      )}
    </aside>
  );
}
