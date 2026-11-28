"use client";

import { useMemo } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { experiences } from "@/data/experiences";
import { ExperienceCard } from "@/components/ExperienceCard";
import { FilterBar, experienceCategories } from "@/components/FilterBar";
import { SearchBar } from "@/components/SearchBar";
import { useFavorites } from "@/components/providers/FavoritesProvider";
import { useExperiences } from "@/hooks/useExperiences";
import type { ExperienceCategory } from "@/types/experience";

function readCategory(value: string | null): ExperienceCategory | "" {
  return experienceCategories.find((category) => category === value) ?? "";
}

function buildDestinationOptions(): string[] {
  const options = new Set<string>();

  for (const experience of experiences) {
    for (const part of experience.destination.split(",")) {
      const value = part.trim();
      if (value) options.add(value);
    }
  }

  return [...options].sort((first, second) => first.localeCompare(second));
}

const destinationOptions = buildDestinationOptions();

export function ExplorerPage() {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const router = useRouter();
  const { isFavorite, toggleFavorite } = useFavorites();
  const paramsString = searchParams.toString();
  const search = searchParams.get("search") ?? "";
  const category = readCategory(searchParams.get("category"));
  const destination = searchParams.get("destination") ?? "";

  function updateFilter(
    key: "search" | "category" | "destination",
    value: string,
    historyMode: "push" | "replace",
  ) {
    const nextParams = new URLSearchParams(paramsString);

    if (value) {
      nextParams.set(key, value);
    } else {
      nextParams.delete(key);
    }

    const query = nextParams.toString();
    const nextUrl = query ? `${pathname}?${query}` : pathname;

    if (historyMode === "push") {
      router.push(nextUrl, { scroll: false });
    } else {
      router.replace(nextUrl, { scroll: false });
    }
  }

  function handleSearchChange(value: string) {
    updateFilter("search", value, "replace");
  }

  function handleCategoryChange(value: ExperienceCategory | "") {
    updateFilter("category", value, "push");
  }

  function handleDestinationChange(value: string) {
    updateFilter("destination", value, "push");
  }

  function clearFilters() {
    router.replace(pathname, { scroll: false });
  }

  const filters = useMemo(
    () => ({ search, category, destination }),
    [category, destination, search],
  );
  const filteredExperiences = useExperiences(experiences, filters);
  const hasActiveFilters = Boolean(search || category || destination);

  const selectDestinations = useMemo(() => {
    if (!destination || destinationOptions.some((option) => option.toLowerCase() === destination.toLowerCase())) {
      return destinationOptions;
    }

    return [destination, ...destinationOptions];
  }, [destination]);

  return (
    <main className="mx-auto w-full max-w-7xl flex-1 px-5 py-9 sm:px-8 sm:py-12 lg:px-10 lg:py-14">
      <header className="mb-8 sm:mb-10">
        <p className="text-xs font-bold tracking-[0.16em] text-teal-800 uppercase">Find your somewhere</p>
        <div className="mt-2 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="text-3xl font-semibold tracking-tight text-[#102b3a] sm:text-4xl">Explore experiences</h1>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600 sm:text-base">
              Discover memorable moments, guided by local people in extraordinary places.
            </p>
          </div>
          <div className="flex shrink-0 items-center gap-3">
            <p className="text-sm font-semibold text-slate-500">
              <span className="text-[#102b3a]">{filteredExperiences.length}</span>{" "}
              {filteredExperiences.length === 1 ? "experience" : "experiences"}
            </p>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={clearFilters}
                className="text-sm font-bold text-teal-800 underline decoration-teal-300 underline-offset-4 hover:text-teal-950 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-700"
              >
                Limpiar filtros
              </button>
            )}
          </div>
        </div>
      </header>

      <section aria-label="Buscar y filtrar experiencias" className="mb-8 rounded-3xl border border-slate-200/80 bg-white/75 p-4 shadow-[0_14px_40px_-32px_rgba(16,43,58,0.4)] sm:mb-10 sm:p-6">
        <div className="mb-5">
          <SearchBar value={search} onChange={handleSearchChange} />
        </div>
        <FilterBar
          category={category}
          destination={destination}
          destinations={selectDestinations}
          onCategoryChange={handleCategoryChange}
          onDestinationChange={handleDestinationChange}
        />
      </section>

      {filteredExperiences.length > 0 ? (
        <section aria-label="Resultados de experiencias" aria-live="polite">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 xl:grid-cols-4">
            {filteredExperiences.map((experience) => (
              <ExperienceCard
                key={experience.id}
                experience={experience}
                isFavorite={isFavorite(experience.id)}
                onToggleFavorite={toggleFavorite}
              />
            ))}
          </div>
        </section>
      ) : (
        <section aria-live="polite" className="flex min-h-72 flex-col items-center justify-center rounded-3xl border border-dashed border-slate-300 bg-white/60 px-5 py-12 text-center">
          <span className="flex size-14 items-center justify-center rounded-2xl bg-teal-50 text-teal-800" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" className="size-7" aria-hidden="true">
              <circle cx="10.8" cy="10.8" r="6.6" stroke="currentColor" strokeWidth="1.7" />
              <path d="m16 16 4.3 4.3" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
            </svg>
          </span>
          <h2 className="mt-4 text-xl font-bold tracking-tight text-[#102b3a]">No se encontraron resultados</h2>
          <p className="mt-2 max-w-md text-sm leading-6 text-slate-500">
            Prueba con otro término o elimina alguno de los filtros para volver a explorar.
          </p>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={clearFilters}
              className="mt-5 inline-flex min-h-11 items-center justify-center rounded-full bg-[#102b3a] px-5 text-sm font-bold text-white transition hover:bg-teal-800 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-700"
            >
              Limpiar filtros
            </button>
          )}
        </section>
      )}
    </main>
  );
}
