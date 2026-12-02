import { useEffect, useState } from 'react';
import { NAV_IDS } from '../data/site.js';
import { useTheme } from '../hooks/useTheme.js';
import { useActiveSection } from '../hooks/useActiveSection.js';
import { LANGS, useLang } from '../i18n/LanguageProvider.jsx';
import { CloseIcon, MenuIcon, MoonIcon, SunIcon } from './Icons.jsx';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const active = useActiveSection(NAV_IDS);
  const { toggleTheme } = useTheme();
  const { t, lang, setLang } = useLang();

  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKey = (e) => e.key === 'Escape' && setMenuOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  return (
    <header className="site-header sticky top-0 z-40 w-full">
      <a href="#about" className="skip-link">{t.header.skip}</a>

      <div className="max-w-[840px] mx-auto px-5 sm:px-6 h-14 flex items-center justify-between">
        <a href="#top" dir="ltr" className="font-semibold text-base tracking-tight text-primary-body">
          Y<span className="text-[#EB3D35]">.</span>ED
        </a>

        <div className="flex items-center gap-3 sm:gap-4">
          <nav aria-label={t.header.primaryNav} className="hidden md:flex items-center gap-5 text-[14px] me-1">
            {NAV_IDS.map((id) => (
              <a key={id} href={`#${id}`} className={`nav-item ${active === id ? 'is-active' : ''}`}>
                {t.nav[id]}
              </a>
            ))}
          </nav>

          <div
            role="group"
            aria-label={t.header.switchLang}
            dir="ltr"
            className="flex overflow-hidden rounded-md btn-subtle text-[12px] font-mono-meta"
          >
            {LANGS.map((code) => (
              <button
                key={code}
                type="button"
                lang={code}
                onClick={() => setLang(code)}
                aria-pressed={lang === code}
                className={`px-2 py-1.5 cursor-pointer transition-colors ${
                  lang === code
                    ? 'text-primary-body font-medium bg-[var(--color-border)]'
                    : 'text-secondary-body hover:text-primary-body'
                }`}
              >
                {code.toUpperCase()}
              </button>
            ))}
          </div>

          <button
            id="theme-toggle"
            type="button"
            onClick={toggleTheme}
            aria-label={t.header.toggleTheme}
            title={t.header.themeTitle}
            className="rounded-md btn-subtle text-secondary-body hover:text-primary-body cursor-pointer"
          >
            <SunIcon />
            <MoonIcon />
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? t.header.closeMenu : t.header.openMenu}
            className="md:hidden p-2 rounded-md btn-subtle text-secondary-body hover:text-primary-body cursor-pointer"
          >
            {menuOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div
          id="mobile-menu"
          className="md:hidden border-t border-hairline px-5 py-4"
          style={{ backgroundColor: 'var(--color-background)' }}
        >
          <nav aria-label={t.header.mobileNav} className="flex flex-col gap-3 text-[15px]">
            {NAV_IDS.map((id) => (
              <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)} className="nav-item py-1">
                {t.nav[id]}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
