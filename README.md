# Rugved Gaikwad — Portfolio

Personal portfolio built with **React 18**, **Vite**, **Tailwind CSS** and **Framer Motion**.

## Run it

Requires Node.js 18 or newer.

```bash
npm install
npm run dev       # local dev server at http://localhost:5173
npm run build     # production build in dist/
npm run preview   # serve the production build
```

## Edit content

Everything shown on the page (summary, skills, experience, projects, certifications, achievements, links) lives in
[`src/data/profile.js`](src/data/profile.js). The downloadable resume is `public/Rugved-Gaikwad-Resume.pdf`; replace
that file to update it.

## Before deploying

1. Set `VITE_SITE_URL` in `.env` to the real URL the site will live at (for example your Vercel or Netlify domain).
   It feeds the canonical link, Open Graph and Twitter tags, JSON-LD, `robots.txt` and `sitemap.xml`.
2. `npm run build`, then deploy the `dist/` folder. On Vercel or Netlify, just import the repo: build command
   `npm run build`, output directory `dist`.

## What's included

- Sections: hero, highlights, about + education, skills, experience, projects (filterable), certifications,
  achievements, resume download, contact
- Dark mode with no flash on load; follows the OS setting until the visitor picks one
- Scroll-triggered animations, animated counters, scroll progress bar; all respect `prefers-reduced-motion`
- SEO: meta description, canonical, Open Graph / Twitter cards with a 1200×630 share image, `Person` JSON-LD,
  generated `robots.txt` and `sitemap.xml`, semantic landmarks, skip link
- Contact form opens the visitor's email app (no backend needed). To receive messages directly instead, point the
  form at a service like Formspree.
