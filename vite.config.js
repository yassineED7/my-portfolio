import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

// Emits robots.txt and sitemap.xml at build time using VITE_SITE_URL
function seoFiles(siteUrl) {
  const base = siteUrl.replace(/\/+$/, '');
  return {
    name: 'seo-files',
    generateBundle() {
      if (base.includes('your-domain.com')) {
        this.warn('VITE_SITE_URL is still the placeholder. Set it before deploying (sitemap, canonical, og:image).');
      }
      this.emitFile({
        type: 'asset',
        fileName: 'robots.txt',
        source: `User-agent: *\nAllow: /\n\nSitemap: ${base}/sitemap.xml\n`,
      });
      this.emitFile({
        type: 'asset',
        fileName: 'sitemap.xml',
        source:
          '<?xml version="1.0" encoding="UTF-8"?>\n' +
          '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
          `  <url>\n    <loc>${base}/</loc>\n    <lastmod>${new Date().toISOString().slice(0, 10)}</lastmod>\n  </url>\n` +
          '</urlset>\n',
      });
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'VITE_');
  return { plugins: [react(), seoFiles(env.VITE_SITE_URL || 'https://your-domain.com')] };
});
