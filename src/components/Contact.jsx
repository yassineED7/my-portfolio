import SectionHeading from './SectionHeading.jsx';
import SocialLinks from './SocialLinks.jsx';
import { CopyIcon, MailIcon } from './Icons.jsx';
import { useToast } from './Toast.jsx';
import { useReveal } from '../hooks/useReveal.js';
import { EMAIL } from '../data/site.js';
import { useLang } from '../i18n/LanguageProvider.jsx';

function fallbackCopy(text) {
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.setAttribute('readonly', '');
  ta.style.position = 'fixed';
  ta.style.opacity = '0';
  document.body.appendChild(ta);
  ta.select();
  document.execCommand('copy');
  document.body.removeChild(ta);
}

export default function Contact() {
  const [ref, visible] = useReveal();
  const showToast = useToast();
  const { t } = useLang();

  const copyEmail = async () => {
    try {
      if (navigator.clipboard?.writeText) await navigator.clipboard.writeText(EMAIL);
      else fallbackCopy(EMAIL);
      showToast(`${t.contact.copied} ${EMAIL}`);
    } catch {
      try { fallbackCopy(EMAIL); showToast(`${t.contact.copied} ${EMAIL}`); } catch { showToast(EMAIL); }
    }
  };

  return (
    <section ref={ref} id="contact" className={`safe-reveal ${visible ? 'is-visible' : ''} pt-16`}>
      <SectionHeading number="07" title={t.contact.title} className="mb-5" />

      <h3 className="text-2xl sm:text-[32px] font-semibold tracking-tight leading-[1.25] text-primary-body mb-4">
        {t.contact.line1}<br />
        <span className="text-[#6B71E3]">{t.contact.line2}</span>
      </h3>

      <p className="text-[16px] text-secondary-body leading-[1.75] mb-7">
        {t.contact.text}
      </p>

      <div className="flex flex-wrap items-center gap-3.5 text-sm font-medium mb-7">
        <a href={`mailto:${EMAIL}?subject=${encodeURIComponent(t.contact.subject)}`} className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md btn-accent">
          <MailIcon />
          <span>{EMAIL}</span>
        </a>
        <button type="button" onClick={copyEmail} className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-md btn-subtle cursor-pointer">
          <CopyIcon />
          <span>{t.contact.copy}</span>
        </button>
      </div>

      <SocialLinks className="text-[14px] font-mono-meta text-secondary-body" />
    </section>
  );
}
