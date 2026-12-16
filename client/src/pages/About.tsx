import { Link } from 'react-router-dom';
import Seo from '../components/Seo';
import { COMPANY } from '../data/content';

const FOCUS = [
  'Publishing meaningful written works.',
  'Supporting authors and their ideas.',
  'Making publications accessible to readers.',
  'Publishing across multiple languages.',
];

export default function About() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-16">
      <Seo title="About Us" description="SSSM Publications is a Chennai-based publishing house focused on meaningful written works, supporting authors and publishing across languages." />
      <h1 className="text-4xl">About SSSM Publications</h1>
      <p className="mt-6 text-lg text-ink/80">
        SSSM Publications is a publishing house based in Chennai, Tamil Nadu, India.
      </p>
      <h2 className="mt-10 text-2xl">What we do</h2>
      <ul className="mt-4 list-disc space-y-2 pl-6 text-ink/80">
        {FOCUS.map((item) => <li key={item}>{item}</li>)}
      </ul>
      <h2 className="mt-10 text-2xl">Contact</h2>
      <address className="mt-4 not-italic text-ink/80">
        {COMPANY.addressLines.map((line) => <div key={line}>{line}</div>)}
      </address>
      <p className="mt-4">
        Email: <a className="text-gold underline" href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
      </p>
      <Link to="/contact" className="mt-8 inline-block rounded-full bg-night px-6 py-3 text-paper hover:bg-ink">Send an enquiry</Link>
    </section>
  );
}
