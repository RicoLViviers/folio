/* eslint-disable @next/next/no-img-element */
import { notFound } from "next/navigation";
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

  return (
    <main className="min-h-screen bg-gray-50 px-6 pb-16 pt-28">
      <article className="mx-auto grid max-w-5xl gap-10 rounded-2xl border border-gray-200 bg-white p-8 md:grid-cols-[320px_1fr]">
        <div className="flex min-h-96 items-center justify-center overflow-hidden rounded-xl bg-gray-100 p-6">
          <img
            src={book.image}
            alt={book.title}
            className="max-h-[440px] w-full rounded-lg object-contain"
          />
        </div>

        <div className="flex flex-col">
          {book.bestseller && (
            <span className="mb-4 w-fit rounded-full bg-amber-100 px-3 py-1 text-sm font-semibold text-amber-800">
              Best Seller
            </span>
          )}
          <h1 className="text-4xl font-bold text-gray-900">{book.title}</h1>
          <p className="mt-2 text-lg text-gray-500">by {book.author}</p>
          <div className="mt-4 flex items-center gap-2 text-sm">
            <span className="text-amber-500" aria-hidden="true">★</span>
            <span className="font-medium text-gray-700">{book.rating.toFixed(1)} / 5</span>
          </div>
          <p className="mt-6 max-w-xl leading-7 text-gray-700">{book.description}</p>
          <p className="mt-8 text-3xl font-bold text-gray-900">R {book.price.toFixed(2)}</p>
          <button
            type="button"
            className="mt-6 w-full max-w-xs rounded-full bg-amber-400 px-6 py-3 font-semibold text-gray-900 transition-colors hover:bg-amber-500"
          >
            Add to basket
          </button>
        </div>
      </article>
    </main>
  );
}
