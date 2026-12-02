import { useState } from 'react';
import SectionHeading from './SectionHeading.jsx';
import ImagePlaceholder from './ImagePlaceholder.jsx';
import { UserIcon } from './Icons.jsx';
import { useReveal } from '../hooks/useReveal.js';
import { useLang } from '../i18n/LanguageProvider.jsx';

// Shows /public/profile.jpg; if the file isn't there yet, shows the placeholder.
function ProfilePhoto() {
  const [missing, setMissing] = useState(false);
  const { t } = useLang();

  return (
    <div className="group relative w-full aspect-[4/5] rounded-lg overflow-hidden bg-surface border border-hairline transition-colors duration-300 hover:border-[#6B71E3]">
      {missing ? (
        <ImagePlaceholder path="public/profile.jpg" label="Add portrait photo (4:5)">
          <div className="relative flex flex-col items-center justify-center -mt-4">
            <div className="w-16 h-16 rounded-full border border-[#6B71E3]/50 bg-surface/90 flex items-center justify-center mb-3 shadow-sm">
              <UserIcon />
            </div>
            <span className="font-semibold text-base tracking-tight text-primary-body">
              Y<span className="text-[#EB3D35]">.</span>ED
            </span>
            <span className="text-[10.5px] font-mono-meta text-secondary-body mt-0.5">SWE &amp; AI</span>
          </div>
        </ImagePlaceholder>
      ) : (
        <img
          src="/profile.jpg"
          alt={t.about.photoAlt}
          onError={() => setMissing(true)}
          className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
        />
      )}

      <div
        className="absolute inset-x-0 bottom-0 px-3 py-2 flex items-center justify-between text-[11px] font-mono-meta border-t border-hairline"
        style={{ backgroundColor: 'var(--color-nav-bg)', backdropFilter: 'blur(8px)', WebkitBackdropFilter: 'blur(8px)' }}
      >
        <span className="text-primary-body font-medium">{t.about.photoPlace}</span>
        <span className="w-1.5 h-1.5 rounded-full bg-[#EB3D35]" aria-hidden="true" />
      </div>
    </div>
  );
}

export default function About() {
  const [ref, visible] = useReveal();
  const { t } = useLang();

  return (
    <section ref={ref} id="about" className={`safe-reveal ${visible ? 'is-visible' : ''} py-16 border-b border-hairline`}>
      <SectionHeading number="01" title={t.about.title} />

      <div className="flex flex-col sm:flex-row items-center sm:items-start gap-8 sm:gap-10">
        <div className="flex-1 min-w-0 space-y-4 text-[16px] text-secondary-body leading-[1.78]">
          <p>{t.about.p1}</p>
          <p>{t.about.p2}</p>
          <div className="pt-2 flex flex-wrap gap-2">
            {t.about.tags.map((tag) => (
              <span key={tag} className="meta-tag px-2.5 py-1 rounded text-[11.5px] font-mono-meta">{tag}</span>
            ))}
          </div>
        </div>

        <div className="order-first sm:order-last w-[220px] sm:w-[230px] shrink-0">
          <ProfilePhoto />
        </div>
      </div>
    </section>
  );
}
