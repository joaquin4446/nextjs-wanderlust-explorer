import { useMemo } from "react";
import type { Experience, ExperienceCategory } from "@/types/experience";

export interface ExperienceFilters {
  search: string;
  category: ExperienceCategory | "";
  destination: string;
}

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

export function useExperiences(
  allExperiences: Experience[],
  filters: ExperienceFilters,
): Experience[] {
  return useMemo(() => {
    const titlePattern = filters.search
      ? new RegExp(escapeRegExp(filters.search), "i")
      : null;
    const destinationPattern = filters.destination
      ? new RegExp(escapeRegExp(filters.destination), "i")
      : null;

    return allExperiences.filter((experience) => {
      const matchesSearch =
        !titlePattern || titlePattern.test(experience.title);
      const matchesCategory =
        !filters.category || experience.category === filters.category;
      const matchesDestination =
        !destinationPattern || destinationPattern.test(experience.destination);

      return matchesSearch && matchesCategory && matchesDestination;
    });
  }, [allExperiences, filters.category, filters.destination, filters.search]);
}
