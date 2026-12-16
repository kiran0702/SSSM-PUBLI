import { Link } from 'react-router-dom';
import Seo from '../components/Seo';

export default function NotFound() {
  return (
    <section className="mx-auto max-w-2xl px-4 py-24 text-center">
      <Seo title="Page not found" description="The page you were looking for could not be found." />
      <h1 className="text-4xl">Page not found</h1>
      <p className="mt-4 text-ink/80">The page you requested does not exist or has moved.</p>
      <Link to="/" className="mt-8 inline-block rounded-full bg-night px-6 py-3 text-paper hover:bg-ink">Return to the homepage</Link>
    </section>
  );
}
