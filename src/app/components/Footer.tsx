import Link from "next/link";
import { books } from "../data/books";

const featuredCategories = Array.from(
  new Set(books.map((book) => book.category)),
).slice(0, 4);

const footerLinkStyle =
  "inline-flex py-1 text-sm text-neutral-400 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400";

function categoryId(category: string) {
  return category.toLowerCase().replace(/[^a-z0-9]+/g, "-");
}

export default function Footer() {
  return (
    <footer id="about" className="bg-neutral-950 text-white">
      <div className="mx-auto max-w-7xl px-5 pb-6 pt-10 sm:px-8 lg:px-12">
        <section className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-emerald-950 via-[#1d3026] to-neutral-900 px-6 py-8 sm:px-10 sm:py-10">
          <div
            aria-hidden="true"
            className="absolute -right-20 -top-32 h-80 w-80 rounded-full border border-white/10"
          />
          <div
            aria-hidden="true"
            className="absolute -right-8 -top-20 h-56 w-56 rounded-full border border-white/10"
          />
          <div className="relative flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
            <div className="max-w-xl">
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-amber-300">
                Make room for one more story
              </p>
              <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                Your next favorite is waiting.
              </h2>
              <p className="mt-2 text-sm leading-6 text-neutral-300">
                Take another look through the shelves and find a book worth
                staying up for.
              </p>
            </div>
            <Link
              href="/books"
              className="inline-flex min-h-11 shrink-0 items-center justify-center rounded-full bg-amber-400 px-6 text-sm font-bold text-neutral-950 transition hover:bg-amber-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-300"
            >
              Browse the books
              <span className="ml-2 text-lg" aria-hidden="true">→</span>
            </Link>
          </div>
        </section>

        <div className="grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_0.8fr] lg:gap-16">
          <div>
            <Link
              href="/"
              className="inline-flex rounded-sm text-xl font-extrabold tracking-[0.24em] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-400"
            >
              FOLIO<span className="text-amber-400">.</span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-7 text-neutral-400">
              A thoughtfully gathered collection for curious minds, devoted
              readers, and anyone looking for their next great story.
            </p>
            <p className="mt-5 text-xs font-medium uppercase tracking-[0.16em] text-neutral-500">
              Stories worth keeping
            </p>
          </div>

          <nav aria-label="Shop links">
            <h2 className="mb-4 text-xs font-bold uppercase tracking-[0.18em] text-neutral-200">
              Shop
            </h2>
            <ul className="space-y-2">
              <li><Link href="/books" className={footerLinkStyle}>All books</Link></li>
              <li><Link href="/categories" className={footerLinkStyle}>All categories</Link></li>
              <li><Link href="/#best-sellers" className={footerLinkStyle}>Best sellers</Link></li>
              <li><Link href="/cart" className={footerLinkStyle}>Your basket</Link></li>
            </ul>
          </nav>

          <nav aria-label="Featured categories">
            <h2 className="mb-4 text-xs font-bold uppercase tracking-[0.18em] text-neutral-200">
              Explore
            </h2>
            <ul className="space-y-2">
              {featuredCategories.map((category) => (
                <li key={category}>
                  <Link
                    href={`/categories#${categoryId(category)}`}
                    className={footerLinkStyle}
                  >
                    {category}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="flex flex-col gap-3 border-t border-white/10 pt-5 text-xs text-neutral-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© FOLIO. Made for readers.</p>
          <p>Thoughtful reads, all in one place.</p>
        </div>
      </div>
    </footer>
  );
}
