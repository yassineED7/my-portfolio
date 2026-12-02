# Yassine Ed-Daadoua — Portfolio (React + Vite + Tailwind)

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build -> dist/
```

## Images / files to add (in `public/`)

| File | Where it shows | Notes |
|------|----------------|-------|
| `public/profile.jpg` | About section portrait | 4:5 ratio (e.g. 800×1000). Until it exists, a placeholder is shown. |
| `public/projects/deployhub.png` | DeployHub card (Selected Work) | 16:9 screenshot (e.g. 1280×720). Placeholder until added. |
| `public/og-image.png` / `favicon.svg` | Link preview (LinkedIn…) and tab icon | Already generated (1200×630). Replace with your own if you like. |
| `public/cv/Yassine-Ed-Daadoua-CV-EN.pdf` | "Download CV" button (EN and AR visitors) | Exact file name, or change `CV_FILES` in `src/data/site.js`. |
| `public/cv/Yassine-Ed-Daadoua-CV-FR.pdf` | "Download CV" button (FR visitors) | Same. |

## Structure

```
src/
  App.jsx                  # assembles the page
  components/
    Header.jsx  Hero.jsx  Hero3D.jsx  About.jsx  Experience.jsx
    Publication.jsx  Education.jsx  Contact.jsx  Footer.jsx
    work/ Work.jsx  ProjectCard.jsx  diagrams/*.jsx   # one SVG diagram per project
    ImagePlaceholder.jsx   # reusable "add image here" box
    Toast.jsx  ScrollProgress.jsx  SectionHeading.jsx  SocialLinks.jsx  TimelineItem.jsx  Icons.jsx
  data/        site.js  projects.js  experience.js     # edit your content here
  hooks/       useTheme  useActiveSection  useReveal  useSmoothScroll
```

## Languages

EN / FR / AR (Arabic switches the whole page to right-to-left). Texts live in `src/i18n/en.js`, `fr.js`, `ar.js`.
The opening animation plays once per browser tab session (open a new tab, or clear `sessionStorage`, to see it again).

## Deploy on Vercel

1. Push the project to GitHub. Make sure `public/profile.jpg`, `public/projects/deployhub.png` and the CV PDF are committed.
2. Vercel → **Add New → Project** → import the repo. Framework preset: **Vite** (build `npm run build`, output `dist`).
3. **Settings → Environment Variables**: add `VITE_SITE_URL` = your final URL (e.g. `https://yassine.dev`) for *Production*, then redeploy.
   The value is baked in at build time, so changing it requires a new deployment.
4. Add your custom domain in **Settings → Domains** and update `VITE_SITE_URL` to match.
5. **Analytics** (optional): in the Vercel project open the **Analytics** tab and click **Enable**. `<Analytics />` is already in `src/App.jsx`; it only reports on Vercel, not locally.
6. `robots.txt` and `sitemap.xml` are generated at build time from `VITE_SITE_URL` (see `vite.config.js`). Submit the sitemap in Google Search Console.
7. Check the share preview with the LinkedIn Post Inspector and run Lighthouse on the live URL.
