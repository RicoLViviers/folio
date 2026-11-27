"use client";

import { Suspense, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Book from "../components/Book";
import { books } from "../data/books";

const sortOptions = [
  { value: "featured", label: "Featured" },
  { value: "title", label: "Title: A to Z" },
  { value: "price-low", label: "Price: Low to high" },
  { value: "price-high", label: "Price: High to low" },
  { value: "rating", label: "Top rated" },
] as const;

type SortOption = (typeof sortOptions)[number]["value"];

const categories = [...new Set(books.map((book) => book.category))].sort((a, b) =>
  a.localeCompare(b),
);

function BookCatalog({ initialQuery }: { initialQuery: string }) {
  const router = useRouter();
  const [query, setQuery] = useState(initialQuery);
  const [category, setCategory] = useState("all");
  const [bestSellersOnly, setBestSellersOnly] = useState(false);
  const [sortBy, setSortBy] = useState<SortOption>("featured");

  const filteredBooks = useMemo(() => {
    const searchTerm = query.trim().toLocaleLowerCase();
    const results = books.filter((book) => {
      const matchesSearch =
        searchTerm.length === 0 ||
        [book.title, book.author, book.category, book.description]
          .join(" ")
          .toLocaleLowerCase()
          .includes(searchTerm);

      return (
        matchesSearch &&
        (category === "all" || book.category === category) &&
        (!bestSellersOnly || book.bestseller)
      );
    });

    return results.sort((a, b) => {
      switch (sortBy) {
        case "title":
          return a.title.localeCompare(b.title);
        case "price-low":
          return a.price - b.price;
        case "price-high":
          return b.price - a.price;
        case "rating":
          return b.rating - a.rating || a.title.localeCompare(b.title);
        case "featured":
          return (
            Number(b.bestseller) - Number(a.bestseller) ||
            b.rating - a.rating ||
            a.title.localeCompare(b.title)
          );
      }
    });
  }, [query, category, bestSellersOnly, sortBy]);

  const hasActiveFilters =
    query.trim().length > 0 || category !== "all" || bestSellersOnly;

  function clearFilters() {
    setQuery("");
    setCategory("all");
    setBestSellersOnly(false);
    setSortBy("featured");
    if (initialQuery) {
      router.replace("/books", { scroll: false });
    }
  }

  return (
    <main className="min-h-screen bg-[#faf9f6] px-5 pb-20 pt-28 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <header className="mb-8">
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-amber-700">
            The Folio collection
          </p>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h1 className="text-4xl font-semibold tracking-tight text-neutral-900 sm:text-5xl">
                Find your next read
              </h1>
              <p className="mt-3 max-w-2xl text-sm leading-6 text-neutral-600 sm:text-base">
                Search the shelves, browse by category, and sort the collection
                to find a book that feels just right.
              </p>
            </div>
            <p className="text-sm text-neutral-500">
              {books.length} books to explore
            </p>
          </div>
        </header>

        <section
          aria-label="Search and filter books"
          className="mb-8 rounded-2xl border border-neutral-200 bg-white p-4 shadow-sm sm:p-6"
        >
          <div className="relative">
            <label htmlFor="book-search" className="sr-only">
              Search books by title, author, or description
            </label>
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-neutral-400"
            >
              <circle cx="10.8" cy="10.8" r="6.8" />
              <path d="m16 16 4.5 4.5" strokeLinecap="round" />
            </svg>
            <input
              id="book-search"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search by title, author, or keyword"
              className="h-12 w-full rounded-xl border border-neutral-200 bg-neutral-50 pl-12 pr-4 text-sm text-neutral-900 outline-none transition placeholder:text-neutral-400 focus:border-amber-500 focus:bg-white focus:ring-4 focus:ring-amber-500/10"
            />
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_auto]">
            <div>
              <label
                htmlFor="book-category"
                className="mb-1.5 block text-xs font-semibold text-neutral-600"
              >
                Category
              </label>
              <select
                id="book-category"
                value={category}
                onChange={(event) => setCategory(event.target.value)}
                className="h-11 w-full rounded-xl border border-neutral-200 bg-white px-3 text-sm text-neutral-800 outline-none transition focus:border-amber-500 focus:ring-4 focus:ring-amber-500/10"
              >
                <option value="all">All categories</option>
                {categories.map((bookCategory) => (
                  <option key={bookCategory} value={bookCategory}>
                    {bookCategory}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="book-sort"
                className="mb-1.5 block text-xs font-semibold text-neutral-600"
              >
                Sort by
              </label>
              <select
                id="book-sort"
                value={sortBy}
                onChange={(event) => {
                  const selectedOption = sortOptions.find(
                    (option) => option.value === event.target.value,
                  );
                  if (selectedOption) {
                    setSortBy(selectedOption.value);
                  }
                }}
                className="h-11 w-full rounded-xl border border-neutral-200 bg-white px-3 text-sm text-neutral-800 outline-none transition focus:border-amber-500 focus:ring-4 focus:ring-amber-500/10"
              >
                {sortOptions.map(({ value, label }) => (
                  <option key={value} value={value}>{label}</option>
                ))}
              </select>
            </div>

            <div className="flex items-end">
              <label className="flex h-11 w-full cursor-pointer items-center gap-3 rounded-xl border border-neutral-200 px-3 text-sm font-medium text-neutral-700 transition hover:bg-neutral-50 lg:w-auto lg:whitespace-nowrap">
                <input
                  type="checkbox"
                  checked={bestSellersOnly}
                  onChange={(event) => setBestSellersOnly(event.target.checked)}
                  className="h-4 w-4 accent-amber-500"
                />
                Best sellers only
              </label>
            </div>
          </div>
        </section>

        <div className="mb-5 flex min-h-8 flex-wrap items-center justify-between gap-3">
          <p aria-live="polite" className="text-sm text-neutral-600">
            Showing{" "}
            <span className="font-semibold text-neutral-900">
              {filteredBooks.length}
            </span>{" "}
            {filteredBooks.length === 1 ? "book" : "books"}
          </p>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={clearFilters}
              className="rounded-sm text-sm font-semibold text-amber-800 underline decoration-amber-400 underline-offset-4 transition hover:text-amber-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500"
            >
              Clear filters
            </button>
          )}
        </div>

        {filteredBooks.length > 0 ? (
          <div className="grid gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {filteredBooks.map((book) => (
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
        ) : (
          <section className="rounded-2xl border border-dashed border-neutral-300 bg-white px-6 py-16 text-center">
            <span
              aria-hidden="true"
              className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-amber-100 text-2xl text-amber-800"
            >
              ?
            </span>
            <h2 className="mt-5 text-xl font-semibold text-neutral-900">
              No books found
            </h2>
            <p className="mt-2 text-sm text-neutral-500">
              Try a different search or clear your filters to see the full collection.
            </p>
            <button
              type="button"
              onClick={clearFilters}
              className="mt-5 rounded-full bg-neutral-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-neutral-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500"
            >
              Show all books
            </button>
          </section>
        )}
      </div>
    </main>
  );
}

function SearchableCatalog() {
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get("q") ?? "";

  return <BookCatalog key={initialQuery} initialQuery={initialQuery} />;
}

function CatalogLoading() {
  return (
    <main className="min-h-screen bg-[#faf9f6] px-5 pb-20 pt-28 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-7xl text-sm text-neutral-500">
        Loading the collection...
      </div>
    </main>
  );
}

export default function BooksPage() {
  return (
    <Suspense fallback={<CatalogLoading />}>
      <SearchableCatalog />
    </Suspense>
  );
}
