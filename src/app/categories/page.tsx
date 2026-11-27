import Link from "next/link";
import Book from "../components/Book";
import { books, type Book as CatalogBook } from "../data/books";

const categoryDescriptions: Record<string, string> = {
  Fiction: "Immersive stories, unforgettable characters, and worlds to get lost in.",
  "Personal Growth": "Ideas and practical guidance for a more intentional life.",
  "Science Fiction": "Big ideas, distant worlds, and adventures beyond the ordinary.",
  Memoir: "Remarkable true stories told in the voices of the people who lived them.",
  History: "Explore the people, ideas, and events that shaped our world.",
  "Mystery & Thriller": "Page-turning suspense, twists, and mysteries to solve.",
  "Fantasy & Mythology": "Myths retold and magical worlds brought vividly to life.",
};

const booksByCategory = books.reduce<Record<string, CatalogBook[]>>((groups, book) => {
  const category = book.category.trim() || "Other";
  groups[category] ??= [];
  groups[category].push(book);
  return groups;
}, {});

const categories = Object.entries(booksByCategory).map(([name, categoryBooks]) => ({
  name,
  description: categoryDescriptions[name] ?? "Browse books from this category.",
  books: categoryBooks,
}));

export default function CategoriesPage() {
  return (
    <main className="min-h-screen bg-gray-50 px-6 pb-16 pt-28">
      <div className="mx-auto max-w-6xl">
        <section className="mb-12 rounded-3xl bg-neutral-900 px-8 py-12 text-white sm:px-12">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-amber-400">
            Find your next read
          </p>
          <h1 className="max-w-2xl text-4xl font-bold sm:text-5xl">
            Explore books by category
          </h1>
          <p className="mt-4 max-w-xl leading-7 text-gray-300">
            From page-turning fiction to ideas that stay with you, find a shelf
            that suits your mood.
          </p>
        </section>

        <nav aria-label="Book categories" className="mb-12 flex flex-wrap gap-3">
          {categories.map(({ name, books: categoryBooks }) => (
            <Link
              key={name}
              href={`#${name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
              className="rounded-full border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 transition-colors hover:border-amber-400 hover:bg-amber-50"
            >
              {name}
              <span className="ml-2 text-gray-400">{categoryBooks.length}</span>
            </Link>
          ))}
        </nav>

        <div className="space-y-14">
          {categories.map(({ name, description, books: categoryBooks }) => (
            <section
              key={name}
              id={name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}
              className="scroll-mt-28"
            >
              <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">{name}</h2>
                  <p className="mt-1 max-w-2xl text-gray-500">{description}</p>
                </div>
                <span className="text-sm text-gray-400">
                  {categoryBooks.length} {categoryBooks.length === 1 ? "book" : "books"}
                </span>
              </div>

              <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                {categoryBooks.map((book) => (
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
          ))}
        </div>
      </div>
    </main>
  );
}
