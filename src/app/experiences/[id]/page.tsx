import type { Metadata } from "next";
import { Suspense } from "react";
import { experiences } from "@/data/experiences";
import { ExperienceDetail } from "@/components/ExperienceDetail";
import { ExperienceNotFound } from "@/components/ExperienceNotFound";

interface ExperiencePageProps {
  params: Promise<{ id: string }>;
}

export function generateStaticParams() {
  return experiences.map((experience) => ({ id: experience.id }));
}

export async function generateMetadata({ params }: ExperiencePageProps): Promise<Metadata> {
  const { id } = await params;
  const experience = experiences.find((item) => item.id === id);

  if (!experience) {
    return { title: "Experiencia no encontrada | Wanderlust Explorer" };
  }

  return {
    title: `${experience.title} | Wanderlust Explorer`,
    description: experience.description,
  };
}

async function ExperiencePageContent({ params }: ExperiencePageProps) {
  const { id } = await params;
  const experience = experiences.find((item) => item.id === id);

  if (!experience) {
    return <ExperienceNotFound id={id} />;
  }

  return <ExperienceDetail experience={experience} />;
}

export default function ExperiencePage({ params }: ExperiencePageProps) {
  return (
    <Suspense
      fallback={
        <main className="mx-auto w-full max-w-7xl flex-1 px-5 py-16 sm:px-8 sm:py-24 lg:px-10" aria-busy="true">
          <p className="text-sm font-medium text-slate-500">Cargando experiencia…</p>
        </main>
      }
    >
      <ExperiencePageContent params={params} />
    </Suspense>
  );
}
