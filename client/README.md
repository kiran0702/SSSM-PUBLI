# SSSM Publications – Website (Phase 1)

Frontend for the SSSM Publications site: React, Vite, TypeScript, Tailwind CSS, React Router, Framer Motion, Lucide icons, Axios, EmailJS, React Hook Form and Zod.

Phase 1 is the complete public site with placeholders. Enquiries use EmailJS from the contact form; the backend API (Phase 2) and admin dashboard (Phase 3) are not included yet.

## Run locally

```bash
npm install
cp .env.example .env   # configure the EmailJS values before sending enquiries
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Pages

Home, About Us, Books, Book Details (`/books/before-space-had-a-name`), Authors, Author Profile (`/authors/pascal-victor-rudolf`), Upcoming Publications, Contact Us, and a 404 page.

## Assets

The 12 cover files are in `public/assets/` and are mapped by book and language in `src/data/covers.ts`. If a mapped file is missing, the page shows a labelled placeholder.

## Content

All text lives in `src/data/content.ts`. Entries marked `PLACEHOLDER` need the reference PDF content:

- Author biography (Pascal Victor Rudolf)
- Descriptions for the three Additional Ideas

## Enquiries

Set `VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID`, and `VITE_EMAILJS_PUBLIC_KEY` in `.env` and in the deployment environment. The EmailJS template should use `{{from_name}}`, `{{reply_to}}`, `{{phone}}`, `{{subject}}`, `{{enquiry_type}}`, `{{edition}}`, `{{message}}`, and `{{sent_at}}`; set the recipient to `sssmpublications@gmail.com` and Reply To to `{{reply_to}}`. Restrict EmailJS to the production domain and localhost. The contact form validates on the client, includes a honeypot, and enforces a 60-second browser cooldown after successful sends. The Axios instance remains available for the Phase 2 backend.

## Before launch

1. Replace `https://your-domain.example` in `public/sitemap.xml` and `public/robots.txt`.
2. Replace the placeholder biography and the three idea descriptions using the reference PDF.
3. Configure EmailJS as described above and test delivery from the production domain.
4. Confirm whether The Dimming will have a Tamil edition before adding one.

## Deploy on Vercel

1. Push the repository to GitHub.
2. Import the project in Vercel. Build command: `npm run build`. Output directory: `dist`.
3. Set the three EmailJS environment variables in Vercel. Set `VITE_API_URL` only when the Phase 2 backend is live.
4. `vercel.json` already rewrites all routes to `index.html`, so deep links work.

No secrets are stored in this repository.
