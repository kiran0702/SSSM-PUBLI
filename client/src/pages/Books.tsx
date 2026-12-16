import { Link } from 'react-router-dom';
import Seo from '../components/Seo';
import CoverImage from '../components/CoverImage';
import { BOOKS } from '../data/content';

export default function Books() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16">
      <Seo title="Books" description="Browse books published by SSSM Publications, available in multiple language editions." />
      <h1 className="text-4xl">Books</h1>
      <p className="mt-4 max-w-2xl text-ink/80">Publications from SSSM Publications, available in multiple language editions.</p>

      {BOOKS.length === 0 ? (
        <p className="mt-12 rounded-md bg-mist p-6">No books have been published yet. Check back soon.</p>
      ) : (
        <ul className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {BOOKS.map((book) => (
            <li key={book.slug}>
              <Link to={`/books/${book.slug}`} className="group block">
                <CoverImage src={book.covers.english} alt={`Cover of ${book.title}, English edition`} />
                <h2 className="mt-4 text-xl group-hover:text-gold">{book.title}</h2>
                <p className="text-sm italic text-ink/70">{book.subtitle}</p>
                <p className="mt-1 text-sm">By {book.author}</p>
                <p className="mt-2 text-sm text-ink/60">{book.languageCount} language editions</p>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
