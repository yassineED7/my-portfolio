import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import Hero3D from './Hero3D.jsx';
import Arrow from './Arrow.jsx';
import SocialLinks from './SocialLinks.jsx';
import { DownloadIcon } from './Icons.jsx';
import { cvFor } from '../data/site.js';
import { onIntroDone } from '../lib/intro.js';
import { useLang } from '../i18n/LanguageProvider.jsx';

export default function Hero() {
  const rootRef = useRef(null);
  const { t, lang } = useLang();
  const cvHref = cvFor(lang);

  useEffect(() => {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return undefined;
    let ctx;
    // Start once the opening "Y.ED" animation hands over to the page
    const off = onIntroDone(() => {
      ctx = gsap.context(() => {
        gsap.from('.hero-item', {
          y: 16,
          opacity: 0,
          duration: 0.65,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        });
      }, rootRef);
    });
    return () => {
      off();
      ctx?.revert();
    };
  }, []);

  return (
    <section ref={rootRef} className="pb-14 border-b border-hairline">
      <div className="relative flex flex-col md:flex-row md:items-center justify-between gap-8 md:gap-0">
        <div className="relative z-10 flex-1 min-w-0 md:pe-4">
          <div className="hero-item flex flex-wrap items-center gap-2 text-[13px] font-mono-meta text-secondary-body mb-5">
            <span className="text-primary-body font-medium">Yassine Ed-Daadoua</span>
            <span>—</span>
            <span>{t.hero.role}</span>
            <span>—</span>
            <span>{t.hero.location}</span>
          </div>

          <h1 className="hero-item text-3xl sm:text-[38px] font-semibold tracking-tight leading-[1.2] text-primary-body mb-6 md:-me-14">
            {t.hero.title1}<br />
            <span className="text-secondary-body font-normal">{t.hero.title2}</span>
          </h1>

          <p className="hero-item text-[16px] sm:text-[17px] text-secondary-body leading-[1.75] mb-5 md:-me-12">
            {t.hero.text}
          </p>

          <div className="hero-item mb-5">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md btn-subtle text-sm font-medium"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#6B71E3] animate-pulse" aria-hidden="true" />
              <span>{t.hero.available}</span>
              <Arrow>→</Arrow>
            </a>
          </div>

          <div className="hero-item flex flex-wrap items-center gap-6 text-sm">
            <a
              href={cvHref}
              download={cvHref.split('/').pop()}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md btn-accent font-medium"
            >
              <DownloadIcon />
              <span>{t.hero.cv}</span>
            </a>
            <SocialLinks className="font-mono-meta text-[14px]" />
          </div>
        </div>

        <div className="hero-item relative z-0 shrink-0 self-center md:self-auto md:-ms-10">
          <Hero3D />
        </div>
      </div>
    </section>
  );
}
