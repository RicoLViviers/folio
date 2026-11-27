import Link from "next/link";

const principles = [
  {
    number: "01",
    title: "Good books, thoughtfully chosen",
    description:
      "A focused collection makes it easier to find a story, an idea, or a new perspective worth taking home.",
  },
  {
    number: "02",
    title: "Discovery should feel simple",
    description:
      "Browse by category, search by title or author, and keep the books you like together in your basket.",
  },
  {
    number: "03",
    title: "Made for every kind of reader",
    description:
      "From timeless fiction to practical nonfiction, there should always be another shelf to explore.",
  },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#faf9f6]">
      <section className="relative overflow-hidden bg-neutral-950 px-6 pb-20 pt-32 text-white sm:px-8 sm:pb-24 lg:px-12">
        <div
          aria-hidden="true"
          className="absolute -right-24 -top-32 h-96 w-96 rounded-full border border-white/10"
        />
        <div
          aria-hidden="true"
          className="absolute -right-4 -top-12 h-56 w-56 rounded-full border border-amber-300/15"
        />
        <div className="relative mx-auto max-w-7xl">
          <p className="mb-5 text-xs font-bold uppercase tracking-[0.2em] text-amber-300">
            A little about us
          </p>
          <h1 className="max-w-3xl text-4xl font-semibold leading-tight tracking-tight sm:text-6xl">
            More than a shelf. A place to find your next favorite.
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-7 text-neutral-300 sm:text-lg sm:leading-8">
            Folio is an online bookstore concept built around the pleasure of
            finding a book that meets you at just the right moment.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/books"
              className="inline-flex min-h-12 items-center justify-center rounded-full bg-amber-400 px-6 text-sm font-bold text-neutral-950 transition hover:bg-amber-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-300"
            >
              Explore the books
            </Link>
            <Link
              href="/categories"
              className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/25 px-6 text-sm font-semibold text-white transition hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              Browse categories
            </Link>
          </div>
        </div>
      </section>

      <section className="px-6 py-16 sm:px-8 sm:py-20 lg:px-12">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-amber-700">
              The idea behind Folio
            </p>
            <h2 className="text-3xl font-semibold leading-tight tracking-tight text-neutral-950 sm:text-4xl">
              A calmer, more considered way to browse.
            </h2>
          </div>
          <div className="space-y-5 text-base leading-7 text-neutral-600">
            <p>
              Folio started as a portfolio project exploring how an online
              bookstore can feel welcoming, useful, and easy to navigate. It
              brings together a growing catalog, clear book details, category
              browsing, and a basket that stays ready for later.
            </p>
            <p>
              The goal is simple: make it enjoyable to move from “I wonder what
              to read” to discovering a title worth spending time with. The
              collection spans fiction, memoir, history, science, and more.
            </p>
          </div>
        </div>
      </section>

      <section className="border-y border-neutral-200 bg-white px-6 py-16 sm:px-8 sm:py-20 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <div className="mb-9 max-w-2xl">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-amber-700">
              What matters here
            </p>
            <h2 className="text-3xl font-semibold tracking-tight text-neutral-950 sm:text-4xl">
              Built around the reader.
            </h2>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {principles.map(({ number, title, description }) => (
              <article
                key={number}
                className="rounded-2xl border border-neutral-200 bg-[#faf9f6] p-6 sm:p-7"
              >
                <p className="text-sm font-bold tracking-widest text-amber-700">
                  {number}
                </p>
                <h3 className="mt-7 text-xl font-semibold text-neutral-950">
                  {title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-neutral-600">
                  {description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-16 text-center sm:px-8 sm:py-20 lg:px-12">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-amber-700">
          Your next chapter starts here
        </p>
        <h2 className="mx-auto mt-3 max-w-2xl text-3xl font-semibold tracking-tight text-neutral-950 sm:text-4xl">
          There’s always another book to fall into.
        </h2>
        <Link
          href="/books"
          className="mt-7 inline-flex min-h-12 items-center justify-center rounded-full bg-neutral-950 px-7 text-sm font-semibold text-white transition hover:bg-neutral-800 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-500"
        >
          Find your next read
          <span className="ml-2 text-lg" aria-hidden="true">→</span>
        </Link>
      </section>
    </main>
  );
}
