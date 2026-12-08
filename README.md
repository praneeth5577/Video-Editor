# PRANEETH KUMAR — Video Editor & Visual Storyteller

Editorial dark-and-crimson portfolio website built with **React**, **Vite**, **Tailwind CSS**, **Framer Motion**, and **Lucide React**.

## Project Structure

```text
praneeth-portfolio/
│
├── public/
│   ├── videos/
│   │   ├── luxury-car.mp4
│   │   ├── motivational-reel.mp4
│   │   └── travel-film.mp4
│   │
│   ├── images/
│   │   ├── profile.jpg
│   │   ├── car-thumbnail.jpg
│   │   ├── reel-thumbnail.jpg
│   │   └── travel-thumbnail.jpg
│   │
│   └── favicon.png
│
├── src/
│   ├── components/
│   │   ├── ContactSection.jsx
│   │   ├── Footer.jsx
│   │   ├── Hero.jsx
│   │   ├── Navbar.jsx
│   │   ├── ProjectCard.jsx
│   │   ├── SkillsProcessSection.jsx
│   │   └── VideoModal.jsx
│   ├── config/
│   │   └── siteConfig.js
│   ├── data/
│   │   └── projects.js
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
│
├── index.html
├── package.json
├── tailwind.config.js
└── README.md
```

## Customizing Content & Media

1. **Contact & Social Links**: Edit `src/config/siteConfig.js` to customize Instagram, YouTube, LinkedIn URLs, or optionally add a `formEndpoint` (e.g. Formspree or Web3Forms) for server-backed contact form delivery.
2. **Videos & Images**: Replace the local files in `public/videos/` and `public/images/` with your final exports using the same filenames:
   - `public/videos/luxury-car.mp4` & `public/images/car-thumbnail.jpg`
   - `public/videos/motivational-reel.mp4` & `public/images/reel-thumbnail.jpg`
   - `public/videos/travel-film.mp4` & `public/images/travel-thumbnail.jpg`
   - `public/images/profile.jpg`
   - `public/favicon.png`

## Run Locally

```bash
npm install
npm run dev
```

## Build & Preview Production

```bash
npm run build
npm run preview
```

## Deploy

The production build outputs static assets into `dist/`:

- **Vercel**: Import project (or run `npx vercel --prod`), Framework Preset `Vite`, Output Directory `dist`.
- **Netlify**: Build Command `npm run build`, Publish Directory `dist`.
- **Cloudflare Pages**: Build Command `npm run build`, Build Output Directory `dist`.
