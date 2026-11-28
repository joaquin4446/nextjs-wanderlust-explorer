import { Suspense } from "react";
import { ExplorerPage } from "@/components/ExplorerPage";

function ExplorerLoading() {
  return (
    <main className="mx-auto w-full max-w-7xl flex-1 px-5 py-16 sm:px-8 sm:py-24 lg:px-10" aria-busy="true">
      <p className="text-sm font-medium text-slate-500">Cargando experiencias…</p>
    </main>
  );
}

export default function ExperiencesPage() {
  return (
    <Suspense fallback={<ExplorerLoading />}>
      <ExplorerPage />
    </Suspense>
  );
}
