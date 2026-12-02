import { ArrowUpIcon } from './Icons.jsx';
import { scrollToTop } from '../hooks/useSmoothScroll.js';
import { useLang } from '../i18n/LanguageProvider.jsx';

export default function Footer() {
  const { t } = useLang();

  return (
    <footer className="border-t border-hairline py-9">
      <div className="max-w-[840px] mx-auto px-5 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-[13px] font-mono-meta text-secondary-body">
        <span>&copy; 2026 Yassine Ed-Daadoua</span>
        <button
          type="button"
          onClick={scrollToTop}
          className="inline-flex items-center gap-1.5 text-primary-body hover:text-[#6B71E3] transition-colors cursor-pointer"
        >
          <span>{t.footer.top}</span>
          <ArrowUpIcon />
        </button>
      </div>
    </footer>
  );
}
