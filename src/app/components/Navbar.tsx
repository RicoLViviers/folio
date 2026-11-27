'use client'
import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { useCart } from './CartProvider'


let searchbarEnabled = false;
function showSearchbar() {
  const searchbar = document.getElementById('searchbar');

  if (searchbar && searchbarEnabled) {
    searchbar.style.display = 'none';
    searchbarEnabled = false;
  } else if (searchbar && !searchbarEnabled) {
    searchbar.style.display = 'flex';
    searchbarEnabled = true;
  }
}

export default function Navbar() {
  const { items } = useCart()
  const cartCount = Object.values(items).reduce((total, quantity) => total + quantity, 0)

  return (
    <header className='fixed top-0 w-full z-50 flex flex-row justify-between items-center bg-neutral-900 py-6 text-white px-20'>
        <h1 className='cursor-pointer font-extrabold tracking-widest'>FOLIO</h1>

        <nav className='flex flex-row gap-8 text-sm'>
            <Link href="/" className='group relative py-1'>
              Home
              <span className='absolute bottom-0 left-0 w-0 bg-white h-[1px] transition-all duration-200 group-hover:w-full'></span>
            </Link>
            <Link href="/books" className='group relative py-1'>
              Books
              <span className='absolute bottom-0 left-0 w-0 bg-white h-[1px] transition-all duration-200 group-hover:w-full'></span>
            </Link>
            <Link href="/categories" className='group relative py-1'>
              Categories
              <span className='absolute bottom-0 left-0 w-0 bg-white h-[1px] transition-all duration-200 group-hover:w-full'></span>
            </Link>
            <a href="#about" className='group relative py-1'>
              About
              <span className='absolute bottom-0 left-0 w-0 bg-white h-[1px] transition-all duration-200 group-hover:w-full'></span>
            </a>
        </nav>

        <div className='relative flex flex-row gap-6'>
          <input id='searchbar' type="text" className='absolute right-full mr-4 border-white bg-neutral-800 hidden'/>
          <Image onClick={showSearchbar} className='cursor-pointer' src={"images/magnify.svg"} alt='Search Icon' width={25} height={25}/>
          <Image className='cursor-pointer' src={"images/account.svg"} alt='Account Icon' width={25} height={25}/>
          <Link href="/cart" aria-label={`Cart, ${cartCount} items`} className="relative">
            <Image className='cursor-pointer' src={"/images/cart.svg"} alt='Cart Icon' width={25} height={25}/>
            {cartCount > 0 && (
              <span className="absolute -right-2 -top-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-amber-400 px-1 text-xs font-bold text-gray-900">
                {cartCount}
              </span>
            )}
          </Link>
        </div>
    </header>
  )
}
