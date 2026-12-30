# Rugved Gaikwad: Portfolio

Built with React 18, Vite, Tailwind CSS and Framer Motion.

## Run it

Requires Node.js 18 or newer.

```bash
npm install
npm run dev
npm run build
```

## Edit content

All text lives in `src/data/profile.js`. The resume is `public/Rugved-Gaikwad-Resume.pdf`.

## The challenge

Questions are in `src/data/challenge.js`. To remove the game, delete `<Challenge />` from `src/App.jsx` and its link in
`src/components/Hero.jsx`.

## Links for each kind of role

These open on the matching side of the portfolio:

- `/?role=software`
- `/?role=data`
- `/?role=marketing`

## Adding images

Put screenshots in `public/` and set `image: '/file.png'` on a project in `profile.js`.
For your photo in the hero, set `photo: '/me.jpg'` on `profile`.

## Deploying

Set `VITE_SITE_URL` in `.env` to the live URL, then deploy. On Vercel or Netlify the build command is
`npm run build` and the output folder is `dist`.
