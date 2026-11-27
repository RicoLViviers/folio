"use client";

import Link from "next/link";
import { useState } from "react";
import { useCart } from "./CartProvider";

export default function AddToBasketButton({ bookId }: { bookId: string }) {
  const { addItem, items } = useCart();
  const [added, setAdded] = useState(false);
  const quantity = items[bookId] ?? 0;

  function addToBasket() {
    addItem(bookId);
    setAdded(true);
  }

  return (
    <div className="mt-8">
      <button
        type="button"
        onClick={addToBasket}
        className="inline-flex min-h-13 w-full items-center justify-center rounded-full bg-amber-400 px-7 text-base font-bold text-neutral-950 shadow-sm transition hover:bg-amber-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-500 sm:w-auto sm:min-w-64"
      >
        Add to basket
        <span className="ml-2 text-lg" aria-hidden="true">→</span>
      </button>
      {added && (
        <p role="status" className="mt-3 text-sm text-green-800">
          Added to your basket ({quantity}).{" "}
          <Link
            href="/cart"
            className="font-semibold underline underline-offset-2 hover:text-green-950"
          >
            View basket
          </Link>
        </p>
      )}
    </div>
  );
}
