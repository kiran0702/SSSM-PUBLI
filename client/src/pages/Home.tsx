import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Seo from '../components/Seo';
import CoverImage from '../components/CoverImage';
import { AUTHORS, BOOK, UPCOMING } from '../data/content';

export default function Home() {
  const author = AUTHORS[0];

  return (
    <>
      <Seo
        title="Home"
        description="SSSM Publications, a Chennai publishing house, publishes thought-provoking books, imaginative ideas and meaningful perspectives in multiple languages."
      />

      <section className="mx-auto grid max-w-6xl gap-12 px-4 py-16 md:grid-cols-2 md:items-center md:py-24">
        <div>
          <p className="text-sm uppercase tracking-[0.2em] text-gold">SSSM Publications</p>
          <h1 className="mt-4 text-4xl leading-tight md:text-5xl">
            Stories, Ideas and Knowledge Beyond Boundaries.
          </h1>
          <p className="mt-6 text-lg text-ink/80">
            Discover thought-provoking books, imaginative ideas and meaningful perspectives published by SSSM Publications.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/books" className="inline-flex items-center gap-2 rounded-full bg-night px-6 py-3 text-paper hover:bg-ink">
              Explore Our Books <ArrowRight size={18} aria-hidden="true" />
            </Link>
            <Link to="/about" className="rounded-full border border-ink/30 px-6 py-3 hover:border-gold">
              About SSSM Publications
            </Link>
          </div>
        </div>

        <article aria-labelledby="featured-title" className="rounded-xl bg-mist p-6 md:p-8">
          <p className="text-xs uppercase tracking-[0.2em] text-gold">Featured Book</p>
          <div className="mt-5 grid min-w-0 grid-cols-[110px_minmax(0,1fr)] gap-4 sm:grid-cols-[140px_minmax(0,1fr)] sm:gap-6">
            <CoverImage src={BOOK.covers.english} alt={`Cover of ${BOOK.title}, English edition`} />
            <div>
              <h2 id="featured-title" className="text-2xl">{BOOK.title}</h2>
              <p className="mt-1 italic text-ink/70">{BOOK.subtitle}</p>
              <p className="mt-3 text-sm">By {author.name}</p>
              <dl className="mt-4 grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 text-sm">
                <dt className="text-ink/60">ISBN</dt><dd>{BOOK.isbn}</dd>
                <dt className="text-ink/60">Format</dt><dd>{BOOK.format}</dd>
                <dt className="text-ink/60">Languages</dt><dd>{BOOK.languageCount} editions</dd>
              </dl>
            </div>
          </div>
          <p className="mt-6 text-sm leading-relaxed text-ink/80">{BOOK.description}</p>
          <p className="mt-4 rounded-md border-l-4 border-gold bg-paper p-3 text-sm text-ink/80">
            This is a speculative interpretation and an invitation to explore ideas. It is not established or peer-reviewed scientific fact.
          </p>
          <Link to={`/books/${BOOK.slug}`} className="mt-6 inline-flex items-center gap-2 text-gold underline underline-offset-4">
            View Book Details <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </article>
      </section>

      <section aria-labelledby="about-heading" className="bg-night py-16 text-paper">
        <div className="mx-auto max-w-6xl px-4">
          <h2 id="about-heading" className="text-3xl">About SSSM Publications</h2>
          <p className="mt-4 max-w-3xl text-paper/80">
            SSSM Publications is a Chennai-based publishing house. We publish meaningful written works, support authors and their ideas, make publications accessible to readers, and publish across multiple languages.
          </p>
          <Link to="/about" className="mt-6 inline-block text-gold underline underline-offset-4">Read more about us</Link>
        </div>
      </section>

      <section aria-labelledby="spotlight-heading" className="mx-auto max-w-6xl px-4 py-16">
        <h2 id="spotlight-heading" className="text-3xl">Author Spotlight</h2>
        <div className="mt-6 rounded-xl border border-ink/10 p-6 md:p-8">
          <h3 className="text-2xl">{author.name}</h3>
          <ul className="mt-3 list-disc pl-5 text-ink/80">
            {author.profession.map((p) => <li key={p}>{p}</li>)}
          </ul>
          <p className="mt-3 text-ink/80">Author of {BOOK.title}.</p>
          <Link to={`/authors/${author.slug}`} className="mt-6 inline-flex items-center gap-2 text-gold underline underline-offset-4">
            View author profile <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </section>

      <section aria-labelledby="upcoming-heading" className="mx-auto max-w-6xl px-4 pb-20">
        <h2 id="upcoming-heading" className="text-3xl">Other Publications</h2>
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {UPCOMING.map((book) => (
            <article key={book.title} className="rounded-xl border border-ink/10 p-6">
              <p className="text-xs uppercase tracking-[0.2em] text-gold">{book.status}</p>
              <h3 className="mt-2 text-xl">{book.title}</h3>
              <p className="mt-2 text-ink/80">{book.description}</p>
            </article>
          ))}
        </div>
        <Link to="/upcoming" className="mt-6 inline-block text-gold underline underline-offset-4">All upcoming publications</Link>
      </section>
    </>
  );
}
