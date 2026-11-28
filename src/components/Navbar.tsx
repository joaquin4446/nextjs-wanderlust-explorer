"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useFavorites } from "@/components/providers/FavoritesProvider";

const navigationLinks = [
  { href: "/", label: "Inicio" },
  { href: "/experiences", label: "Explorar" },
  { href: "/favorites", label: "Favoritos" },
  { href: "/profile", label: "Perfil" },
] as const;

export function Navbar() {
  const pathname = usePathname();
  const { favoriteCount } = useFavorites();

  function isActive(href: string) {
    return href === "/" ? pathname === "/" : pathname.startsWith(href);
  }

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex w-full max-w-7xl flex-col px-4 sm:px-6 lg:px-8">
        <div className="flex h-17 items-center justify-between">
          <Link
            href="/"
            aria-label="Wanderlust Explorer, inicio"
            className="flex min-w-0 items-center gap-2.5 rounded-lg text-slate-950 outline-offset-4 focus-visible:outline-2 focus-visible:outline-teal-700"
          >
            <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-teal-700 text-white" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" className="size-5" aria-hidden="true">
                <path d="M3.5 18.5 10 5l3.5 7 2-3.5 5 10H3.5Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
                <path d="m8.4 8.3 2.2 2.2 1.2-1.2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
            <span className="truncate text-sm font-extrabold tracking-tight sm:text-base">Wanderlust Explorer</span>
          </Link>

          <p className="hidden text-xs font-semibold tracking-[0.14em] text-slate-500 uppercase lg:block">
            Find your somewhere
          </p>
        </div>

        <nav aria-label="Navegación principal" className="-mx-1 flex items-center justify-between gap-1 pb-2 sm:justify-end sm:gap-2 sm:pb-3">
          {navigationLinks.map(({ href, label }) => {
            const active = isActive(href);
            const accessibleLabel = label === "Favoritos"
              ? `Favoritos, ${favoriteCount} guardados`
              : label;

            return (
              <Link
                key={href}
                href={href}
                aria-label={accessibleLabel}
                aria-current={active ? "page" : undefined}
                className={`inline-flex min-h-9 items-center justify-center gap-1 rounded-full px-2.5 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 sm:px-4 sm:text-sm ${
                  active
                    ? "bg-teal-50 text-teal-900"
                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-950"
                }`}
              >
                <span>{label}</span>
                {label === "Favoritos" && (
                  <span className={`min-w-5 rounded-full px-1 text-center text-[10px] leading-5 ${active ? "bg-teal-700 text-white" : "bg-slate-100 text-slate-600"}`}>
                    {favoriteCount}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
