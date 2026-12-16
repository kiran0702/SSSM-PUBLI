import { useEffect, useState } from 'react';

type CoverImageProps = {
  src?: string;
  alt: string;
  className?: string;
};

/**
 * Renders a book cover. If the file is missing, shows a labelled placeholder
 * instead of a broken image or an unrelated cover.
 */
export default function CoverImage({ src, alt, className = '' }: CoverImageProps) {
  const [failed, setFailed] = useState(false);

  useEffect(() => setFailed(false), [src]);

  if (!src || failed) {
    return (
      <div
        role="img"
        aria-label={`${alt} (cover image not yet supplied)`}
        className={`flex aspect-[2/3] items-center justify-center rounded-md border border-dashed border-ink/30 bg-mist p-4 text-center text-sm text-ink/60 ${className}`}
      >
        <span className="italic">Cover to be supplied</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
      className={`h-auto w-full rounded-md object-contain shadow-lg ${className}`}
    />
  );
}
