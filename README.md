# Folio

Folio is a bookstore-themed **portfolio project** exploring how book discovery
and shopping flows can work in a modern web app. It is a design and development
demo, not a real bookstore.

## Live Demo

[folio-black-tau.vercel.app](https://folio-black-tau.vercel.app)

The live site is for demonstration only. It does not accept orders or payments.

## Features

- Responsive storefront landing page with best sellers and category highlights
- 62 sample books with individual detail pages
- Catalog search by title, author, category, or description
- Category and best-seller filters, plus title, price, and rating sorting
- Category browsing and related book suggestions
- Basket actions on book cards and detail pages
- Basket quantities and totals, persisted in browser local storage

## Demo Limitations

Folio is not a real retail business. Catalog prices, ratings, and descriptions
are sample content; inventory, checkout, payment processing, accounts, delivery,
and newsletter subscriptions are not connected to real services. Basket data
is stored only in the current browser. Book cover images are loaded from the
Open Library Covers service and require an internet connection.

## Technology

- Next.js App Router
- React
- TypeScript
- Tailwind CSS

## Getting Started

### Requirements

- Node.js 20.9 or later
- npm

### Install and run

```bash
git clone https://github.com/RicoLViviers/folio.git
cd folio
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Available scripts

```bash
npm run dev    # Start the development server
npm run lint   # Run ESLint
npm run build  # Create a production build
npm run start  # Serve the production build
```

## Project Structure

- `src/app/page.tsx` — storefront landing page
- `src/app/books/` — searchable catalog and individual book pages
- `src/app/categories/` — category browsing
- `src/app/cart/` — browser-persisted basket
- `src/app/data/books.ts` — sample catalog data

## License

Distributed under the Apache-2.0 License.

## Author

**Rico Viviers** · [GitHub](https://github.com/RicoLViviers)
