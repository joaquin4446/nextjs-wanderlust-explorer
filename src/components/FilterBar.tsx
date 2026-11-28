"use client";

import type { ExperienceCategory } from "@/types/experience";

export const experienceCategories: Array<ExperienceCategory | ""> = [
  "",
  "Adventure",
  "Culture",
  "Food",
  "Wellness",
  "Nature",
];

const categoryLabels: Record<ExperienceCategory | "", string> = {
  "": "Todas",
  Adventure: "Adventure",
  Culture: "Culture",
  Food: "Food",
  Wellness: "Wellness",
  Nature: "Nature",
};

interface FilterBarProps {
  category: ExperienceCategory | "";
  destination: string;
  destinations: string[];
  onCategoryChange: (category: ExperienceCategory | "") => void;
  onDestinationChange: (destination: string) => void;
}

export function FilterBar({
  category,
  destination,
  destinations,
  onCategoryChange,
  onDestinationChange,
}: FilterBarProps) {
  return (
    <div className="grid gap-5 lg:grid-cols-[1fr_250px] lg:items-end">
      <fieldset className="min-w-0">
        <legend className="mb-2.5 text-xs font-bold tracking-[0.12em] text-slate-500 uppercase">
          Categoría
        </legend>
        <div className="flex gap-2 overflow-x-auto pb-1" aria-label="Filtrar por categoría">
          {experienceCategories.map((option) => {
            const active = category === option;

            return (
              <button
                key={option || "all"}
                type="button"
                aria-pressed={active}
                onClick={() => onCategoryChange(option)}
                className={`min-h-10 shrink-0 rounded-full px-4 text-sm font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 ${
                  active
                    ? "bg-[#102b3a] text-white shadow-sm"
                    : "border border-slate-200 bg-white text-slate-600 hover:border-teal-300 hover:text-teal-900"
                }`}
              >
                {categoryLabels[option]}
              </button>
            );
          })}
        </div>
      </fieldset>

      <div>
        <label htmlFor="destination-filter" className="mb-2.5 block text-xs font-bold tracking-[0.12em] text-slate-500 uppercase">
          Destino
        </label>
        <select
          id="destination-filter"
          value={destination}
          onChange={(event) => onDestinationChange(event.target.value)}
          className="min-h-11 w-full rounded-xl border border-slate-200 bg-white px-3.5 text-sm font-medium text-slate-700 shadow-sm outline-none transition focus:border-teal-600 focus:ring-4 focus:ring-teal-700/10"
        >
          <option value="">Todos los destinos</option>
          {destinations.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}
