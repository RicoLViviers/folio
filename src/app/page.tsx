import Link from "next/link";
import Book from "./components/Book";
import BestSellers from "./components/BestSellers";
import Hero from "./components/Hero";
import { books } from "./data/books";

const categoryColors = [
  "from-emerald-950 to-emerald-800",
  "from-amber-950 to-stone-800",
  "from-indigo-950 to-slate-800",
  "from-rose-950 to-red-900",
];

const categories = Array.from(new Set(books.map((book) => book.category))).slice(0, 4);
const moreBooks = books.filter((book) => !book.bestseller).slice(0, 4);

export default function Home() {
  return (
    <main className="bg-[#faf9f6]">
      <Hero />
      <BestSellers />

      <section id="categories" className="bg-[#f0eee8] px-6 py-16 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-amber-700">
                Follow your curiosity
              </p>
              <h2 className="text-3xl font-semibold tracking-tight text-neutral-900 sm:text-4xl">
                Browse by mood
              </h2>
            </div>
            <Link
              href="/categories"
              className="text-sm font-semibold text-neutral-800 underline decoration-amber-400 decoration-2 underline-offset-4 transition hover:text-amber-800"
            >
              All categories
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {categories.map((category, index) => {
              const count = books.filter((book) => book.category === category).length;
              const categoryId = category.toLowerCase().replace(/[^a-z0-9]+/g, "-");

              return (
                <Link
                  key={category}
                  href={`/categories#${categoryId}`}
                  className={`group relative flex min-h-48 flex-col justify-between overflow-hidden rounded-2xl bg-gradient-to-br ${categoryColors[index]} p-6 text-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl`}
                >
                  <span
                    aria-hidden="true"
                    className="absolute -right-7 -top-10 h-40 w-40 rounded-full border border-white/10 transition-transform duration-500 group-hover:scale-125"
                  />
                  <span className="relative text-xs font-semibold uppercase tracking-[0.16em] text-white/65">
                    {count} {count === 1 ? "book" : "books"}
                  </span>
                  <span className="relative flex items-end justify-between gap-3">
                    <span className="text-2xl font-semibold tracking-tight">{category}</span>
                    <span
                      aria-hidden="true"
                      className="mb-1 text-xl transition-transform group-hover:translate-x-1"
                    >
                      →
                    </span>
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16 sm:px-8 lg:px-12">
        <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-amber-700">
              Handpicked for your shelf
            </p>
            <h2 className="text-3xl font-semibold tracking-tight text-neutral-900 sm:text-4xl">
              More to explore
            </h2>
            <p className="mt-2 text-sm text-neutral-500">
              Find a new favorite among our carefully chosen reads.
            </p>
          </div>
          <Link
            href="/books"
            className="text-sm font-semibold text-neutral-800 underline decoration-amber-400 decoration-2 underline-offset-4 transition hover:text-amber-800"
          >
            Shop the collection
          </Link>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {moreBooks.map((book) => (
            <Book
              key={book.id}
              id={book.id}
              title={book.title}
              author={book.author}
              price={book.price}
              image={book.image}
              rating={book.rating}
            />
          ))}
        </div>
      </section>

      <section className="border-y border-neutral-200 bg-white px-6 py-12 sm:px-8 lg:px-12">
        <div className="mx-auto grid max-w-7xl gap-8 sm:grid-cols-3">
          {[
            {
              title: "A thoughtful collection",
              text: "Discover a compact selection spanning fiction, ideas, memoir, and more.",
              icon: "✳",
            },
            {
              title: "Simple, clear pricing",
              text: "Every book is listed with its price up front. No surprises at the shelf.",
              icon: "R",
            },
            {
              title: "Your basket, ready when you are",
              text: "Add a book now and your basket will be waiting when you come back.",
              icon: "✓",
            },
          ].map(({ title, text, icon }) => (
            <article key={title} className="flex gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-amber-100 text-lg font-bold text-amber-800">
                {icon}
              </span>
              <div>
                <h3 className="font-semibold text-neutral-900">{title}</h3>
                <p className="mt-1 text-sm leading-6 text-neutral-500">{text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
