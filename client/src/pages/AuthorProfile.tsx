import { Link, useParams } from 'react-router-dom';
import Seo from '../components/Seo';
import NotFound from './NotFound';
import { AUTHORS, BOOKS, PLACEHOLDER, UPCOMING } from '../data/content';

export default function AuthorProfile() {
  const { slug } = useParams();
  const author = AUTHORS.find((a) => a.slug === slug);
  if (!author) return <NotFound />;

  const books = BOOKS.filter((b) => author.booksSlugs.includes(b.slug));
  const isPlaceholderBio = author.biography === 'Biography to be supplied from the reference PDF.';
  const upcomingWorks = UPCOMING.filter((book) => author.upcoming.includes(book.title));

  return (
    <article className="mx-auto max-w-4xl px-4 py-16">
      <Seo title={author.name} description={`${author.name}, ${author.profession.join(', ')}. Author profile and published works from SSSM Publications.`} />

      <header>
        <p className="text-sm uppercase tracking-[0.2em] text-gold">Author</p>
        <h1 className="mt-2 text-4xl">{author.name}</h1>
        <ul className="mt-4 list-disc pl-5 text-ink/80">
          {author.profession.map((p) => <li key={p}>{p}</li>)}
        </ul>
      </header>

      <section aria-labelledby="bio-heading" className="mt-12">
        <h2 id="bio-heading" className="text-2xl">Biography</h2>
        <p className={`mt-4 leading-relaxed ${isPlaceholderBio || author.biography === PLACEHOLDER ? 'italic text-ink/50' : 'text-ink/80'}`}>{author.biography}</p>
      </section>

      <section aria-labelledby="field-heading" className="mt-12">
        <h2 id="field-heading" className="text-2xl">Field of Independent Study</h2>
        <p className="mt-4 text-ink/80">{author.fieldOfStudy}</p>
      </section>

      <section aria-labelledby="published-heading" className="mt-12">
        <h2 id="published-heading" className="text-2xl">Published Books</h2>
        <ul className="mt-4 space-y-3">
          {books.map((b) => (
            <li key={b.slug}>
              <Link to={`/books/${b.slug}`} className="text-gold underline underline-offset-4">{b.title}</Link>
              <span className="text-ink/70"> – {b.subtitle}</span>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="upcoming-works-heading" className="mt-12">
        <h2 id="upcoming-works-heading" className="text-2xl">Upcoming Works</h2>
        <ul className="mt-4 list-disc pl-5 text-ink/80">
          {upcomingWorks.map((book) => <li key={book.title}>{book.title} ({book.status})</li>)}
        </ul>
        <Link to="/upcoming" className="mt-4 inline-block text-gold underline underline-offset-4">See status and descriptions</Link>
      </section>

      <section aria-labelledby="speaking-heading" className="mt-12">
        <h2 id="speaking-heading" className="text-2xl">Speaking and Teaching</h2>
        <p className="mt-4 text-ink/80">{author.speaking}</p>
        <Link to={`/contact?type=${encodeURIComponent('Author Enquiry')}`} className="mt-4 inline-block rounded-full bg-night px-6 py-3 text-paper hover:bg-ink">
          Make an author enquiry
        </Link>
      </section>
    </article>
  );
}
