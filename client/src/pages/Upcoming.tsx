import Seo from '../components/Seo';
import { UPCOMING } from '../data/content';

export default function Upcoming() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16">
      <Seo title="Upcoming Publications" description="Forthcoming books from SSSM Publications, including the next volume in the cosmology series and a new suspense series." />
      <h1 className="text-4xl">Upcoming Publications</h1>
      <p className="mt-4 max-w-2xl text-ink/80">Forthcoming titles from SSSM Publications. Cover artwork will be added when it is available.</p>

      {UPCOMING.length === 0 ? (
        <p className="mt-12 rounded-md bg-mist p-6">No upcoming publications have been announced.</p>
      ) : (
        <ul className="mt-12 grid gap-8 md:grid-cols-2">
          {UPCOMING.map((book) => (
            <li key={book.title} className="grid grid-cols-[120px_1fr] gap-6 rounded-xl border border-ink/10 p-6">
              <div
                role="img"
                aria-label={`${book.title} cover placeholder`}
                className="flex aspect-[2/3] items-center justify-center rounded-md border border-dashed border-ink/30 bg-mist p-2 text-center text-xs text-ink/60"
              >
                <span className="italic">Cover to be supplied</span>
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-gold">{book.status}</p>
                <h2 className="mt-2 text-xl">{book.title}</h2>
                <p className="mt-3 text-ink/80">{book.description}</p>
                <p className="mt-3 text-sm text-ink/60">{book.kind}</p>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
