import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import Seo from '../components/Seo';
import CoverImage from '../components/CoverImage';
import LanguageSelector from '../components/LanguageSelector';
import NotFound from './NotFound';
import { BOOKS, LANGUAGES, PLACEHOLDER, type Language } from '../data/content';

export default function BookDetails() {
  const { slug } = useParams();
  const book = BOOKS.find((b) => b.slug === slug);
  const [selected, setSelected] = useState<Language>(LANGUAGES[2]);

  if (!book) return <NotFound />;

  const enquiryHref = `/contact?${new URLSearchParams({
    type: 'Language Edition Enquiry',
    edition: selected.name,
  }).toString()}`;

  return (
    <article className="mx-auto max-w-6xl px-4 py-16">
      <Seo title={book.title} description={`${book.title}: ${book.subtitle}. By ${book.author}. ${book.description.slice(0, 140)}...`} />

      <header className="grid gap-10 md:grid-cols-[320px_1fr]">
        <CoverImage src={book.covers[selected.slug]} alt={`Cover of ${book.title}, ${selected.name} edition`} />
        <div>
          <h1 className="text-4xl leading-tight">{book.title}</h1>
          <p className="mt-2 text-xl italic text-ink/70">{book.subtitle}</p>
          <dl className="mt-8 grid grid-cols-[auto_1fr] gap-x-6 gap-y-3 text-sm">
            <dt className="text-ink/60">Author</dt><dd>{book.author}</dd>
            <dt className="text-ink/60">Publisher</dt><dd>{book.publisher}</dd>
            <dt className="text-ink/60">Format</dt><dd>{book.format}</dd>
            <dt className="text-ink/60">Dimensions</dt><dd>{book.dimensions}</dd>
            <dt className="text-ink/60">ISBN</dt><dd>{book.isbn}</dd>
            <dt className="text-ink/60">Languages</dt><dd>{book.languageCount} editions</dd>
          </dl>
          <p className="mt-8 leading-relaxed text-ink/80">{book.description}</p>
          <p className="mt-4 rounded-md border-l-4 border-gold bg-mist p-3 text-sm">
            This is a speculative interpretation and an invitation to explore ideas. It is not established or peer-reviewed scientific fact.
          </p>
        </div>
      </header>

      <section aria-labelledby="editions-heading" className="mt-16">
        <h2 id="editions-heading" className="text-3xl">Language Editions</h2>
        <p className="mt-2 text-ink/70">Select a language edition to see its cover. Prices and availability are not listed here. Use an enquiry to ask about any edition.</p>
        <div className="mt-6">
          <LanguageSelector selected={selected} onSelect={setSelected} />
        </div>
        <p className="mt-6 text-lg">
          Selected edition: <strong className="text-gold">{selected.name}</strong>
        </p>
        <Link to={enquiryHref} className="mt-4 inline-block rounded-full bg-night px-6 py-3 text-paper hover:bg-ink">
          Enquire about the {selected.name} edition
        </Link>
      </section>

      <section aria-labelledby="overview-heading" className="mt-16">
        <h2 id="overview-heading" className="text-3xl">Book Overview</h2>
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {book.parts.map((part) => (
            <div key={part.title} className="rounded-xl border border-ink/10 p-6">
              <h3 className="text-xl">{part.title}</h3>
              <p className="mt-3 text-ink/80">{part.summary}</p>
            </div>
          ))}
        </div>
      </section>

      <section aria-labelledby="stages-heading" className="mt-16">
        <h2 id="stages-heading" className="text-3xl">Eight Stages</h2>
        <ol className="mt-8 border-l-2 border-gold/60 pl-6">
          {book.stages.map((stage) => (
            <li key={stage.number} className="relative mb-6 last:mb-0">
              <span className="absolute -left-[37px] flex h-7 w-7 items-center justify-center rounded-full bg-gold text-sm text-paper" aria-hidden="true">
                {stage.number}
              </span>
              <p className="text-lg">
                <span className="sr-only">Stage {stage.number}: </span>
                {stage.title}
              </p>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="ideas-heading" className="mt-16">
        <h2 id="ideas-heading" className="text-3xl">Additional Ideas</h2>
        <p className="mt-2 rounded-md bg-mist p-3 text-sm">
          The ideas below are the author's speculative proposals. They are not established scientific consensus.
        </p>
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {book.ideas.map((idea) => (
            <div key={idea.title} className="rounded-xl border border-ink/10 p-6">
              <h3 className="text-lg">{idea.title}</h3>
              <p className={`mt-3 text-sm ${idea.summary === PLACEHOLDER ? 'italic text-ink/50' : 'text-ink/80'}`}>{idea.summary}</p>
            </div>
          ))}
        </div>
      </section>
    </article>
  );
}
