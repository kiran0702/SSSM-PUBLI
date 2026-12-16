// All factual content comes from the project spec and the reference PDF.
// Items marked PLACEHOLDER must be replaced with supplied content before launch.
// No prices, stock status, purchase links or edition-specific ISBNs are defined here.

import { COVERS } from './covers';

export const PLACEHOLDER = 'PLACEHOLDER: to be supplied from the reference PDF.';

export const COMPANY = {
  name: 'SSSM Publications',
  email: 'sssmpublications@gmail.com',
  addressLines: ['SSSM Publications', 'Ennore', 'Chennai – 600 057', 'Tamil Nadu, India'],
};

export type Language = { slug: string; name: string };

const LANGUAGE_NAMES = [
  'Assamese', 'Bengali', 'English', 'Gujarati', 'Hindi', 'Japanese',
  'Kannada', 'Malayalam', 'Marathi', 'Odia', 'Tamil', 'Telugu',
];

export const LANGUAGES: Language[] = LANGUAGE_NAMES.map((name) => {
  const slug = name.toLowerCase();
  return { slug, name };
});

export type Stage = { number: number; title: string };
export type Part = { title: string; summary: string };
export type Idea = { title: string; summary: string };

export type Book = {
  slug: string;
  title: string;
  subtitle: string;
  author: string;
  authorSlug: string;
  publisher: string;
  format: string;
  dimensions: string;
  isbn: string;
  languageCount: number;
  covers: Record<string, string>;
  description: string;
  parts: Part[];
  stages: Stage[];
  ideas: Idea[];
};

export const BOOK: Book = {
  slug: 'before-space-had-a-name',
  title: 'Before Space Had a Name',
  subtitle: 'A Speculative Universe',
  author: 'Pascal Victor Rudolf',
  authorSlug: 'pascal-victor-rudolf',
  publisher: 'SSSM Publications',
  format: 'Paperback',
  dimensions: '6 × 9 inches',
  isbn: '978-81-16243-39-9',
  languageCount: 12,
  covers: COVERS['before-space-had-a-name'],
  description:
    'On clear nights, a boy and his father lay on an old rope cot and named the stars. Many years later a vision forms. A watcher from another dimension shows him a universe far older and larger than the one we measure: the first trembling that wakes E₀, an age of clouds that thunder and sing before any star is lit, the Great Swirling that gives birth to galaxies, and eight stages reaching out to the edge, where the last star waits.',
  parts: [
    {
      title: 'PART I – The Dark Majesty',
      summary:
        'Before time and form: a primordial sphere, the first trembling at its centre, and E₀, the eldest energy, from which particles, space and time unfold.',
    },
    {
      title: 'PART II – The Age of Clouds',
      summary:
        'Energy takes the shape of vast clouds that collide, thunder and sing. Antimatter, energy shells, gravity, hydrogen and water emerge, then the first star fields.',
    },
    {
      title: 'PART III – The Great Swirling',
      summary:
        'A great central attractor sets matter turning. Galaxies are born, discs form, and the motion that began then has never stopped.',
    },
    {
      title: 'PART IV – A View of the Whole',
      summary:
        'A layered universe, far older and larger than the one we observe, laid out in eight stages from its neutron heart to the frontier of pure vacuum.',
    },
  ],
  stages: [
    { number: 1, title: 'The Neutron Heart' },
    { number: 2, title: 'The Sponge and the Great Clouds' },
    { number: 3, title: 'First Stars and Galactic Bubbles' },
    { number: 4, title: 'Our Observable Universe' },
    { number: 5, title: 'First Signs of Cosmic Ageing' },
    { number: 6, title: 'A Slowly Darkening Galactic Realm' },
    { number: 7, title: 'The Long Evening of Galaxies' },
    { number: 8, title: 'The Frontier of Pure Vacuum' },
  ],
  ideas: [
    { title: 'A Speculative Unification', summary: PLACEHOLDER },
    { title: 'Emergent Energetic Time', summary: PLACEHOLDER },
    { title: 'Light Through an Energetic Medium', summary: PLACEHOLDER },
  ],
};

export const BOOKS: Book[] = [BOOK];

export type Author = {
  slug: string;
  name: string;
  profession: string[];
  fieldOfStudy: string;
  biography: string;
  booksSlugs: string[];
  upcoming: string[];
  speaking: string;
};

export const AUTHORS: Author[] = [
  {
    slug: 'pascal-victor-rudolf',
    name: 'Pascal Victor Rudolf',
    profession: ['Educator', 'Independent student of astrophysics and cosmology'],
    fieldOfStudy: 'Astrophysics and cosmology.',
    biography: 'Biography to be supplied from the reference PDF.',
    booksSlugs: [BOOK.slug],
    upcoming: ['The Invisible Worlds and Their Whispers', 'The Dimming'],
    speaking:
      'Speaking and teaching enquiries are handled by the publisher. Use the contact page and choose Author Enquiry.',
  },
];

export type UpcomingBook = {
  title: string;
  status: string;
  description: string;
  kind: 'Non-fiction' | 'Fiction';
};

export const UPCOMING: UpcomingBook[] = [
  {
    title: 'The Invisible Worlds and Their Whispers',
    status: 'In Preparation',
    description: 'The second volume of the cosmology series.',
    kind: 'Non-fiction',
  },
  {
    title: 'The Dimming',
    status: 'Coming Soon – Fiction',
    description:
      'The first volume of a three-part suspense series about a powerful family, a string of unexplained deaths no one can explain, and a stranger called Wyatt Cole.',
    kind: 'Fiction',
  },
];
