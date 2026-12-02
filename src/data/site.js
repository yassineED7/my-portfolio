export const EMAIL = 'yassine.eddaadoua37@gmail.com';

// CV files go in /public/cv (served from the site root). Arabic visitors get the English CV.
export const CV_FILES = {
  en: '/cv/Yassine-Ed-Daadoua-CV-EN.pdf',
  fr: '/cv/Yassine-Ed-Daadoua-CV-FR.pdf',
};
export const cvFor = (lang) => CV_FILES[lang] ?? CV_FILES.en;

// Labels live in src/i18n/*.js (t.nav[id])
export const NAV_IDS = ['about', 'work', 'skills', 'experience', 'publication', 'contact'];

export const SOCIALS = [
  { label: 'GitHub', href: 'https://github.com/yassineED7' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/yassine-ed-daadoua' },
];

