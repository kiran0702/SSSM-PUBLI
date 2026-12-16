import { Link } from 'react-router-dom';
import Seo from '../components/Seo';
import { AUTHORS } from '../data/content';

export default function Authors() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16">
      <Seo title="Authors" description="Authors published by SSSM Publications." />
      <h1 className="text-4xl">Authors</h1>
      <p className="mt-4 text-ink/80">Authors published by SSSM Publications.</p>
      <ul className="mt-12 grid gap-6 md:grid-cols-2">
        {AUTHORS.map((author) => (
          <li key={author.slug}>
            <Link to={`/authors/${author.slug}`} className="block rounded-xl border border-ink/10 p-6 hover:border-gold">
              <h2 className="text-2xl">{author.name}</h2>
              <p className="mt-2 text-sm text-ink/70">{author.profession.join(' · ')}</p>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
