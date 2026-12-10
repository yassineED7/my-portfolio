# Yassine Ed-Daadoua — Portfolio

React, Vite, and Tailwind CSS portfolio with English, French, and Arabic support.

Live site: [yassineed-daadoua.vercel.app](https://yassineed-daadoua.vercel.app/)

## Local development

```bash
npm install
npm run dev
```

## Production build

Set the public site URL before building so canonical links, social previews, `robots.txt`, and `sitemap.xml` point to the right domain:

```bash
VITE_SITE_URL=https://yassineed-daadoua.vercel.app npm run build
```

For repeated builds, add `VITE_SITE_URL=https://yassineed-daadoua.vercel.app` to your local `.env.local` file. Vite loads `VITE_` variables from that file.
