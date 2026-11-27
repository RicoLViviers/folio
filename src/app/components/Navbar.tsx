"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useCart } from "./CartProvider";

const links = [
  { label: "Home", href: "/" },
  { label: "Books", href: "/books" },
  { label: "Categories", href: "/categories" },
  { label: "About", href: "/#about" },
];

const linkStyle =
  "group relative py-2 text-sm font-medium text-neutral-300 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-400";

export default function Navbar() {
  const { items } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const cartCount = Object.values(items).reduce(
    (total, quantity) => total + quantity,
    0,
  );

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-neutral-950/95 text-white shadow-lg shadow-black/10 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          aria-label="Folio home"
          onClick={closeMenu}
          className="shrink-0 rounded-sm text-lg font-extrabold tracking-[0.24em] text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-400"
        >
          FOLIO<span className="text-amber-400">.</span>
        </Link>

        <nav aria-label="Main navigation" className="hidden items-center gap-8 md:flex">
          {links.map(({ label, href }) => (
            <Link key={label} href={href} className={linkStyle}>
              {label}
              <span className="absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 bg-amber-400 transition-transform duration-200 group-hover:scale-x-100" />
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-1 sm:gap-2">
          <button
            type="button"
            aria-label={searchOpen ? "Close search" : "Open search"}
            aria-expanded={searchOpen}
            onClick={() => setSearchOpen((open) => !open)}
            className="rounded-full p-2.5 text-neutral-300 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400"
          >
            <Image
              src="/images/magnify.svg"
              alt=""
              width={21}
              height={21}
              className="h-[21px] w-[21px] cursor-pointer"
            />
          </button>

          <span
            aria-label="Account"
            className="hidden rounded-full p-2.5 sm:inline-flex"
          >
            <Image
              src="/images/account.svg"
              alt=""
              width={21}
              height={21}
              className="h-[21px] w-[21px] cursor-pointer"
            />
          </span>

          <Link
            href="/cart"
            aria-label={`Shopping cart, ${cartCount} ${cartCount === 1 ? "item" : "items"}`}
            className="relative rounded-full p-2.5 text-neutral-300 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400"
          >
            <Image
              src="/images/cart.svg"
              alt=""
              width={21}
              height={21}
              className="h-[21px] w-[21px]"
            />
            {cartCount > 0 && (
              <span className="absolute right-0.5 top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-amber-400 px-1 text-[10px] font-bold leading-none text-neutral-950">
                {cartCount}
              </span>
            )}
          </Link>

          <button
            type="button"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen((open) => !open)}
            className="rounded-full p-2.5 text-neutral-300 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400 md:hidden"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              className="h-[21px] w-[21px]"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
            >
              {menuOpen ? (
                <path d="m6 6 12 12M18 6 6 18" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {searchOpen && (
        <div className="border-t border-white/10 bg-neutral-900 px-4 py-3 sm:px-6">
          <form
            action="/books"
            method="get"
            role="search"
            className="mx-auto max-w-7xl"
          >
            <label htmlFor="site-search" className="sr-only">
              Search books
            </label>
            <div className="relative">
              <input
                id="site-search"
                name="q"
                type="search"
                placeholder="Search books by title, author, or keyword..."
                className="w-full rounded-lg border border-white/15 bg-neutral-800 py-3 pl-4 pr-12 text-sm text-white outline-none placeholder:text-neutral-400 focus:border-amber-400 focus:ring-2 focus:ring-amber-400/30"
              />
              <button
                type="submit"
                aria-label="Search books"
                className="absolute inset-y-0 right-0 flex w-12 items-center justify-center rounded-r-lg text-neutral-300 transition hover:text-amber-300 focus-visible:outline-2 focus-visible:outline-amber-400"
              >
                <Image
                  src="/images/magnify.svg"
                  alt=""
                  width={19}
                  height={19}
                  className="h-[19px] w-[19px] cursor-pointer"
                />
              </button>
            </div>
          </form>
        </div>
      )}

      {menuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="border-t border-white/10 bg-neutral-900 px-4 py-2 md:hidden"
        >
          {links.map(({ label, href }) => (
            <Link
              key={label}
              href={href}
              onClick={closeMenu}
              className="block border-b border-white/5 py-3.5 text-sm font-medium text-neutral-200 transition-colors last:border-b-0 hover:text-amber-300 focus-visible:outline-2 focus-visible:outline-amber-400"
            >
              {label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
