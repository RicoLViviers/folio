/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { notFound } from "next/navigation";
import AddToBasketButton from "../../components/AddToBasketButton";
import Book from "../../components/Book";
import { books } from "../../data/books";

type BookDetailsProps = {
  params: Promise<{ id: string }>;
};

export function generateStaticParams() {
  return books.map((book) => ({ id: book.id }));
}

export default async function BookDetailsPage({ params }: BookDetailsProps) {
  const { id } = await params;
  const book = books.find((item) => item.id === id);

  if (!book) {
    notFound();
  }

  const relatedBooks = books
    .filter((item) => item.id !== book.id)
    .sort(
      (a, b) =>
        Number(b.category === book.category) - Number(a.category === book.category) ||
        Number(b.bestseller) - Number(a.bestseller) ||
        b.rating - a.rating,
    )
    .slice(0, 4);
  const categoryId = book.category.toLowerCase().replace(/[^a-z0-9]+/g, "-");

  return (
    <main className="min-h-screen bg-[#faf9f6] px-5 pb-20 pt-24 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <nav aria-label="Breadcrumb" className="mb-6 text-sm text-neutral-500">
          <ol className="flex flex-wrap items-center gap-2">
            <li><Link href="/" className="hover:text-neutral-900">Home</Link></li>
            <li aria-hidden="true">/</li>
            <li><Link href="/books" className="hover:text-neutral-900">Books</Link></li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="max-w-56 truncate text-neutral-800">
              {book.title}
            </li>
          </ol>
        </nav>

        <article className="grid gap-8 rounded-3xl border border-neutral-200 bg-white p-5 shadow-sm sm:p-8 lg:grid-cols-[minmax(300px,0.85fr)_1.15fr] lg:gap-12 lg:p-10">
          <div className="flex min-h-[360px] items-center justify-center overflow-hidden rounded-2xl bg-[#f0eee8] p-8 sm:min-h-[480px]">
            <img
              src={book.image}
              alt={`Cover of ${book.title}`}
              className="max-h-[500px] w-full object-contain drop-shadow-xl"
            />
          </div>

          <div className="flex flex-col py-2 sm:py-4">
            <div className="mb-5 flex flex-wrap items-center gap-3">
              {book.bestseller && (
                <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-bold uppercase tracking-wide text-amber-900">
                  Reader favorite
                </span>
              )}
              <Link
                href={`/categories#${categoryId}`}
                className="text-sm font-medium text-neutral-500 underline decoration-neutral-300 underline-offset-4 transition hover:text-amber-800"
              >
                {book.category}
              </Link>
            </div>

            <h1 className="text-3xl font-semibold leading-tight tracking-tight text-neutral-950 sm:text-4xl lg:text-5xl">
              {book.title}
            </h1>
            <p className="mt-3 text-lg text-neutral-600">by {book.author}</p>

            <div className="mt-5 flex items-center gap-2">
              <span className="text-lg tracking-wide text-amber-500" aria-hidden="true">
                ★★★★★
              </span>
              <span className="font-semibold text-neutral-900">
                {book.rating.toFixed(1)}
              </span>
              <span className="text-sm text-neutral-500">out of 5</span>
            </div>

            <div className="my-7 h-px bg-neutral-200" />

            <section aria-labelledby="book-description-heading">
              <h2
                id="book-description-heading"
                className="text-sm font-bold uppercase tracking-[0.14em] text-neutral-500"
              >
                About this book
              </h2>
              <p className="mt-3 max-w-2xl text-base leading-7 text-neutral-700">
                {book.description}
              </p>
            </section>

            <div className="mt-8 rounded-2xl bg-[#faf9f6] p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-neutral-500">
                Price
              </p>
              <p className="mt-1 text-3xl font-bold tracking-tight text-neutral-950">
                R {book.price.toFixed(2)}
              </p>
              <p className="mt-1 text-sm text-neutral-500">
                Free delivery included
              </p>
            </div>

            <AddToBasketButton bookId={book.id} />
          </div>
        </article>

        <section className="py-16">
          <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-amber-700">
                Keep exploring
              </p>
              <h2 className="text-2xl font-semibold tracking-tight text-neutral-900 sm:text-3xl">
                You might also enjoy
              </h2>
            </div>
            <Link
              href={`/categories#${categoryId}`}
              className="text-sm font-semibold text-neutral-800 underline decoration-amber-400 decoration-2 underline-offset-4 hover:text-amber-800"
            >
              More in {book.category}
            </Link>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {relatedBooks.map((relatedBook) => (
              <Book
                key={relatedBook.id}
                id={relatedBook.id}
                title={relatedBook.title}
                author={relatedBook.author}
                price={relatedBook.price}
                image={relatedBook.image}
                rating={relatedBook.rating}
              />
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
