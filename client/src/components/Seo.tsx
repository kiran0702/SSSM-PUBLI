import { useEffect } from 'react';

type SeoProps = { title: string; description: string };

/** Sets the document title and meta description for the current page. */
export default function Seo({ title, description }: SeoProps) {
  useEffect(() => {
    document.title = title === 'Home' ? 'SSSM Publications' : `${title} | SSSM Publications`;
    let meta = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (!meta) {
      meta = document.createElement('meta');
      meta.name = 'description';
      document.head.appendChild(meta);
    }
    meta.content = description;
  }, [title, description]);
  return null;
}
