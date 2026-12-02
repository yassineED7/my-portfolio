import SectionHeading from './SectionHeading.jsx';
import Education from './Education.jsx';
import Arrow from './Arrow.jsx';
import { useReveal } from '../hooks/useReveal.js';
import { useLang } from '../i18n/LanguageProvider.jsx';

export default function Publication() {
  const [ref, visible] = useReveal();
  const { t } = useLang();

  return (
    <section
      ref={ref}
      id="publication"
      className={`safe-reveal ${visible ? 'is-visible' : ''} py-16 border-b border-hairline space-y-14`}
    >
      <div>
        <SectionHeading number="05" title={t.publication.title} className="mb-6" />

        <div className="p-5 sm:p-6 rounded-lg bg-surface border border-hairline">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
            <span className="text-[13px] font-mono-meta text-[#6B71E3] font-medium">{t.publication.venue}</span>
            <a
              href="https://ieeexplore.ieee.org/document/11523225/authors#authors"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[13px] font-mono-meta pb-0.5 editorial-link"
            >
              <span>{t.publication.link}</span>
              <Arrow>↗</Arrow>
            </a>
          </div>
          <h3 dir="auto" className="text-[17px] font-semibold text-primary-body leading-snug mb-2.5">
            {t.publication.paperTitle}
          </h3>
          <p className="text-[15px] text-secondary-body leading-[1.72]">
            {t.publication.text}
          </p>
        </div>
      </div>

      <Education />
    </section>
  );
}
