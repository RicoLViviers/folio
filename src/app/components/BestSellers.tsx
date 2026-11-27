"use client";

import { useRef } from "react";
import Link from "next/link";
import Book from "./Book";
import { books } from "../data/books";

export default function BestSellers() {
  const carouselRef = useRef<HTMLDivElement>(null);
  const bestSellers = books.filter((book) => book.bestseller);

  function scroll(direction: "left" | "right") {
    carouselRef.current?.scrollBy({
      left: direction === "left" ? -300 : 300,
      behavior: "smooth",
    });
  }

  return (
    <section id="best-sellers" className="mx-auto max-w-7xl px-6 py-16 sm:px-8 lg:px-12">
      <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-amber-700">
            Reader favorites
          </p>
          <h2 className="text-3xl font-semibold tracking-tight text-neutral-900 sm:text-4xl">
            Best sellers
          </h2>
          <p className="mt-2 text-sm text-neutral-500">
            The stories readers can’t stop recommending.
          </p>
        </div>
        <Link
          href="/books"
          className="text-sm font-semibold text-neutral-800 underline decoration-amber-400 decoration-2 underline-offset-4 transition hover:text-amber-800"
        >
          View all books
        </Link>
      </div>

      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => scroll("left")}
          aria-label="Scroll books left"
          className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-full border border-neutral-200 bg-white transition hover:border-neutral-400 hover:bg-neutral-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500 sm:flex"
        >
          <span aria-hidden="true" className="text-xl">←</span>
        </button>

        <div
          ref={carouselRef}
          className="flex min-w-0 flex-1 snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth pb-5"
        >
          {bestSellers.map((book) => (
            <div className="w-64 shrink-0 snap-start" key={book.id}>
              <Book
                id={book.id}
                title={book.title}
                author={book.author}
                price={book.price}
                image={book.image}
                rating={book.rating}
              />
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={() => scroll("right")}
          aria-label="Scroll books right"
          className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-full border border-neutral-200 bg-white transition hover:border-neutral-400 hover:bg-neutral-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500 sm:flex"
        >
          <span aria-hidden="true" className="text-xl">→</span>
        </button>
      </div>
    </section>
  );
}