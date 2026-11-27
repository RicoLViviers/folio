import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative isolate min-h-[660px] overflow-hidden bg-neutral-950 pt-16 text-white">
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-20 bg-[url('/images/hero.jpeg')] bg-cover bg-[center_58%]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-r from-neutral-950 via-neutral-950/90 to-neutral-950/15"
      />
      <div className="mx-auto flex min-h-[596px] max-w-7xl items-center px-6 py-20 sm:px-8 lg:px-12">
        <div className="max-w-2xl">
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-amber-300/30 bg-black/25 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-amber-200">
            <span className="h-1.5 w-1.5 rounded-full bg-amber-300" />
            A bookstore for curious minds
          </p>
          <h1 className="max-w-xl text-5xl font-semibold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
            Find a story that stays with you.
          </h1>
          <p className="mt-6 max-w-lg text-base leading-7 text-neutral-300 sm:text-lg sm:leading-8">
            Discover handpicked page-turners, timeless favorites, and fresh
            perspectives for wherever your curiosity takes you.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Link
              href="/books"
              className="inline-flex min-h-12 items-center justify-center rounded-full bg-amber-400 px-7 text-sm font-bold text-neutral-950 shadow-lg shadow-amber-950/20 transition hover:bg-amber-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-300"
            >
              Shop all books
              <span className="ml-2 text-lg" aria-hidden="true">→</span>
            </Link>
            <Link
              href="#best-sellers"
              className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/30 px-7 text-sm font-semibold text-white transition hover:border-white hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              Explore best sellers
            </Link>
          </div>
          <p className="mt-8 text-sm text-neutral-300">
            <span className="mr-2 text-amber-300" aria-hidden="true">★★★★★</span>
            Reader favorites, thoughtfully gathered
          </p>
        </div>
      </div>
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-neutral-950/40 to-transparent" />
    </section>
  );
}
