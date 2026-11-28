import Link from "next/link";

const destinations = [
  { city: "Kyoto", country: "Japan", color: "from-amber-200 via-orange-100 to-rose-100", mark: "東" },
  { city: "Marrakesh", country: "Morocco", color: "from-rose-200 via-orange-100 to-amber-100", mark: "✳" },
  { city: "Queenstown", country: "New Zealand", color: "from-cyan-200 via-sky-100 to-emerald-100", mark: "⌁" },
];

const categoryNames = ["Nature escapes", "Local flavors", "Cultural moments", "Slow mornings"];

export default function Home() {
  return (
    <main className="flex-1 overflow-hidden">
      <section className="relative isolate">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_8%_15%,rgba(204,251,241,0.72),transparent_36%),linear-gradient(135deg,#fbfaf7_0%,#f2f6f3_57%,#fff5ee_100%)]" />
        <div className="mx-auto grid min-h-155 w-full max-w-7xl items-center gap-12 px-5 py-14 sm:px-8 sm:py-20 lg:min-h-172.5 lg:grid-cols-[1.02fr_0.98fr] lg:gap-10 lg:px-10 lg:py-16">
          <div className="relative z-10 max-w-2xl">
            <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-teal-900/10 bg-white/75 px-3.5 py-2 text-xs font-bold tracking-[0.12em] text-teal-900 uppercase shadow-sm sm:text-sm">
              <span className="size-2 rounded-full bg-[#f47a64]" aria-hidden="true" />
              The world, a little closer
            </p>
            <h1 className="max-w-[13ch] text-[clamp(3.25rem,9vw,6.6rem)] leading-[0.99] font-semibold tracking-[-0.065em] text-[#102b3a]">
              Find your <span className="font-serif font-medium italic text-teal-700">somewhere.</span>
            </h1>
            <p className="mt-7 max-w-xl text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
              Small-group adventures, local flavors, and stories you’ll carry home. Your next unforgettable moment starts here.
            </p>
            <div className="mt-9 flex flex-col gap-3 min-[420px]:flex-row min-[420px]:items-center">
              <Link
                href="/experiences"
                className="inline-flex min-h-14 items-center justify-center gap-3 rounded-full bg-[#102b3a] px-7 text-sm font-bold text-white shadow-[0_12px_25px_-12px_rgba(16,43,58,0.6)] transition hover:-translate-y-0.5 hover:bg-teal-800 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-700"
              >
                Explorar experiencias
                <span aria-hidden="true">↗</span>
              </Link>
              <p className="px-2 text-sm font-medium text-slate-500">Made for curious travelers</p>
            </div>
            <div className="mt-10 flex flex-wrap gap-2" aria-label="Tipos de experiencias">
              {categoryNames.map((category) => (
                <span key={category} className="rounded-full border border-slate-900/10 bg-white/65 px-3.5 py-2 text-xs font-semibold text-slate-600 sm:text-sm">
                  {category}
                </span>
              ))}
            </div>
          </div>

          <div className="relative mx-auto h-97.5 w-full max-w-140 sm:h-122.5 lg:h-135" aria-label="Inspiración de destinos" role="img">
            <div className="absolute left-[8%] top-[7%] h-[68%] w-[67%] rotate-[-7deg] rounded-4xl border-7 border-white bg-linear-to-br from-emerald-200 via-teal-300 to-sky-500 shadow-[0_28px_80px_-35px_rgba(16,43,58,0.5)] sm:rounded-[2.5rem] sm:border-10">
              <div className="absolute inset-0 overflow-hidden rounded-3xl bg-[radial-gradient(ellipse_at_24%_78%,#f2d7a2_0_12%,transparent_12.5%),linear-gradient(160deg,transparent_0_48%,rgba(22,78,82,.45)_49%_53%,transparent_54%),linear-gradient(15deg,rgba(255,255,255,.2),transparent_55%)] sm:rounded-[1.9rem]">
                <div className="absolute inset-x-0 bottom-0 h-[46%] bg-linear-to-t from-[#143f4b]/75 to-transparent" />
                <div className="absolute bottom-6 left-5 text-white sm:bottom-8 sm:left-7">
                  <p className="text-[10px] font-bold tracking-[0.2em] uppercase sm:text-xs">A little further</p>
                  <p className="mt-1 text-2xl font-semibold tracking-tight sm:text-3xl">Find the wild</p>
                </div>
                <span className="absolute top-[14%] right-[13%] size-14 rounded-full bg-[#ffe6ae]/90 blur-[1px] sm:size-20" />
                <div className="absolute right-[12%] bottom-[28%] h-[24%] w-[28%] rounded-t-[50%] bg-[#f7e6c3]/85 [clip-path:polygon(50%_0,100%_100%,0_100%)]" />
              </div>
            </div>

            <div className="absolute top-[20%] right-[2%] z-10 w-[39%] rotate-[7deg] rounded-3xl border-5 border-white bg-linear-to-br from-orange-200 via-rose-200 to-amber-300 shadow-[0_22px_55px_-24px_rgba(16,43,58,0.45)] sm:rounded-4xl sm:border-7">
              <div className="relative aspect-4/5 overflow-hidden rounded-[1.1rem] bg-[radial-gradient(ellipse_at_50%_100%,#bd5437_0_18%,transparent_18.5%),linear-gradient(160deg,#f8c978_0%,#f49b72_43%,#b65456_100%)] sm:rounded-3xl">
                <span className="absolute top-[13%] left-[17%] size-11 rounded-full bg-[#fff0ba] sm:size-14" />
                <div className="absolute right-[8%] bottom-0 left-[8%] h-[62%] bg-[#8b3e40]/60 [clip-path:polygon(10%_100%,12%_35%,28%_35%,28%_13%,40%_13%,40%_0,60%_0,60%_14%,72%_14%,72%_34%,88%_34%,90%_100%)]" />
              </div>
            </div>

            <div className="absolute right-[14%] bottom-[1%] z-20 w-[48%] rotate-[4deg] rounded-3xl border-5 border-white bg-linear-to-br from-cyan-100 via-sky-200 to-emerald-300 shadow-[0_25px_60px_-25px_rgba(16,43,58,0.5)] sm:rounded-4xl sm:border-7">
              <div className="relative aspect-5/3 overflow-hidden rounded-[1.1rem] bg-[linear-gradient(165deg,#c9f3ed_0_42%,#80c8c7_43%_52%,#237783_53%_70%,#164b5b_71%)] sm:rounded-3xl">
                <span className="absolute top-[12%] right-[17%] size-9 rounded-full bg-white/80 blur-[1px] sm:size-12" />
                <div className="absolute right-0 bottom-0 left-0 h-[45%] bg-[linear-gradient(175deg,transparent_35%,rgba(255,255,255,.42)_36%,transparent_39%,rgba(255,255,255,.25)_41%,transparent_45%)]" />
              </div>
            </div>

            <div className="absolute bottom-[18%] left-0 z-30 max-w-45 rounded-2xl border border-white/80 bg-white/90 p-3.5 shadow-xl backdrop-blur sm:bottom-[16%] sm:max-w-52.5 sm:p-4">
              <div className="flex items-center gap-1 text-[#f47a64]" aria-label="Valoración cinco de cinco">
                <span aria-hidden="true">★★★★★</span>
              </div>
              <p className="mt-1 text-xs font-bold text-slate-800 sm:text-sm">Moments over checklists.</p>
              <p className="mt-1 text-[10px] text-slate-500 sm:text-xs">Go where the story takes you.</p>
            </div>
            <span className="absolute top-[2%] right-[21%] -z-10 size-20 rounded-full bg-[#f5a28f]/35 blur-2xl sm:size-28" />
            <span className="absolute right-[1%] bottom-[5%] -z-10 size-28 rounded-full bg-teal-300/40 blur-3xl sm:size-40" />
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-5 pb-16 sm:px-8 sm:pb-20 lg:px-10" aria-labelledby="inspiration-title">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-bold tracking-[0.16em] text-teal-800 uppercase">A world of possibilities</p>
            <h2 id="inspiration-title" className="mt-2 text-2xl font-semibold tracking-tight text-[#102b3a] sm:text-3xl">Somewhere worth getting lost in</h2>
          </div>
          <p className="max-w-md text-sm leading-6 text-slate-500">Handpicked ideas for the kind of trip that feels like it was made just for you.</p>
        </div>
        <div className="mt-7 grid gap-4 sm:grid-cols-3">
          {destinations.map((destination, index) => (
            <Link
              key={destination.city}
              href="/experiences"
              className={`group relative min-h-44 overflow-hidden rounded-3xl bg-linear-to-br ${destination.color} p-5 transition hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-700 sm:min-h-52 sm:p-6`}
            >
              <span className="absolute -right-4 -bottom-10 text-[10rem] leading-none font-serif text-white/40 transition-transform group-hover:scale-110" aria-hidden="true">{destination.mark}</span>
              <span className="relative inline-flex rounded-full bg-white/65 px-3 py-1 text-[10px] font-bold tracking-[0.12em] text-slate-700 uppercase">0{index + 1} · Curated escape</span>
              <div className="absolute right-5 bottom-5 left-5 flex items-end justify-between sm:right-6 sm:bottom-6 sm:left-6">
                <div>
                  <h3 className="text-xl font-semibold tracking-tight text-[#102b3a] sm:text-2xl">{destination.city}</h3>
                  <p className="mt-0.5 text-sm text-slate-700">{destination.country}</p>
                </div>
                <span className="flex size-10 items-center justify-center rounded-full bg-white/80 text-lg text-[#102b3a] transition group-hover:bg-[#102b3a] group-hover:text-white" aria-hidden="true">↗</span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
