import Book from "../components/Book";
import { books } from "../data/books";

export default function BooksPage() {
  return (
    <main className="min-h-screen bg-gray-50 px-6 pb-16 pt-28">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8">
          <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-amber-600">
            The Folio collection
          </p>
          <h1 className="text-4xl font-bold text-gray-900">Browse our books</h1>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {books.map((book) => (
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
      </div>
    </main>
  );
}
