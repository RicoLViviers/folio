"use client";

/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { books, type Book } from "../data/books";
import { useCart } from "../components/CartProvider";

export default function CartPage() {
  const { items, hydrated, setQuantity, removeItem } = useCart();
  const cartEntries = Object.entries(items)
    .map(([id, quantity]) => ({
      book: books.find((book) => book.id === id),
      quantity,
    }))
    .filter(
      (entry): entry is { book: Book; quantity: number } =>
        entry.book !== undefined,
    );
  const subtotal = cartEntries.reduce(
    (total, { book, quantity }) => total + book.price * quantity,
    0,
  );
  const itemCount = cartEntries.reduce((total, entry) => total + entry.quantity, 0);

  return (
    <main className="min-h-screen bg-gray-50 px-6 pb-16 pt-28">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-amber-600">
              Your next great read
            </p>
            <h1 className="text-4xl font-bold text-gray-900">Your basket</h1>
          </div>
          {hydrated && cartEntries.length > 0 && (
            <p className="text-sm text-gray-500">
              {itemCount} {itemCount === 1 ? "item" : "items"}
            </p>
          )}
        </div>

        {!hydrated ? (
          <div className="rounded-2xl border border-gray-200 bg-white p-10 text-center text-gray-500">
            Loading your basket…
          </div>
        ) : cartEntries.length === 0 ? (
          <section className="rounded-2xl border border-gray-200 bg-white px-6 py-16 text-center">
            <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-amber-100 text-3xl text-amber-700" aria-hidden="true">
              ♡
            </div>
            <h2 className="text-2xl font-semibold text-gray-900">Your basket is empty</h2>
            <p className="mt-2 text-gray-500">Find a story you love and it will appear here.</p>
            <Link
              href="/books"
              className="mt-6 inline-flex rounded-full bg-amber-400 px-6 py-3 font-semibold text-gray-900 transition-colors hover:bg-amber-500"
            >
              Browse books
            </Link>
          </section>
        ) : (
          <div className="grid items-start gap-8 lg:grid-cols-[1fr_340px]">
            <section aria-label="Basket items" className="space-y-4">
              {cartEntries.map(({ book, quantity }) => (
                <article
                  key={book.id}
                  className="flex flex-col gap-5 rounded-2xl border border-gray-200 bg-white p-5 sm:flex-row"
                >
                  <Link
                    href={`/books/${book.id}`}
                    className="flex h-40 w-full shrink-0 items-center justify-center overflow-hidden rounded-xl bg-gray-50 p-3 sm:w-32"
                  >
                    <img
                      src={book.image}
                      alt={book.title}
                      className="h-full max-w-full object-contain"
                    />
                  </Link>

                  <div className="flex min-w-0 flex-1 flex-col">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <Link
                          href={`/books/${book.id}`}
                          className="text-lg font-semibold text-gray-900 hover:text-blue-700"
                        >
                          {book.title}
                        </Link>
                        <p className="mt-1 text-sm text-gray-500">by {book.author}</p>
                      </div>
                      <p className="whitespace-nowrap font-bold text-gray-900">
                        R {(book.price * quantity).toFixed(2)}
                      </p>
                    </div>

                    <div className="mt-auto flex flex-wrap items-center justify-between gap-4 pt-5">
                      <div className="flex items-center rounded-full border border-gray-300">
                        <button
                          type="button"
                          aria-label={`Decrease quantity of ${book.title}`}
                          onClick={() => setQuantity(book.id, quantity - 1)}
                          disabled={quantity <= 1}
                          className="h-10 w-10 rounded-l-full text-lg text-gray-700 hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-40"
                        >
                          −
                        </button>
                        <span className="min-w-10 text-center text-sm font-medium" aria-live="polite">
                          {quantity}
                        </span>
                        <button
                          type="button"
                          aria-label={`Increase quantity of ${book.title}`}
                          onClick={() => setQuantity(book.id, quantity + 1)}
                          className="h-10 w-10 rounded-r-full text-lg text-gray-700 hover:bg-gray-100"
                        >
                          +
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeItem(book.id)}
                        className="text-sm font-medium text-gray-500 underline underline-offset-4 hover:text-red-600"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </section>

            <aside className="rounded-2xl border border-gray-200 bg-white p-6 lg:sticky lg:top-28">
              <h2 className="text-xl font-semibold text-gray-900">Order summary</h2>
              <div className="mt-6 space-y-3 border-b border-gray-200 pb-5 text-sm">
                <div className="flex justify-between gap-4 text-gray-600">
                  <span>Subtotal ({itemCount} {itemCount === 1 ? "item" : "items"})</span>
                  <span>R {subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Delivery</span>
                  <span className="font-medium text-green-700">Free</span>
                </div>
              </div>
              <div className="mt-5 flex justify-between text-lg font-bold text-gray-900">
                <span>Total</span>
                <span>R {subtotal.toFixed(2)}</span>
              </div>
              <button
                type="button"
                disabled
                className="mt-6 w-full cursor-not-allowed rounded-full bg-amber-400 px-5 py-3 font-semibold text-gray-900 opacity-70"
              >
                Checkout coming soon
              </button>
              <Link
                href="/books"
                className="mt-4 block text-center text-sm font-medium text-gray-600 hover:text-gray-900"
              >
                Continue shopping
              </Link>
            </aside>
          </div>
        )}
      </div>
    </main>
  );
}
