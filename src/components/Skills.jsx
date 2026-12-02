import SectionHeading from './SectionHeading.jsx';
import SkillIcon from './SkillIcon.jsx';
import { SKILLS } from '../data/skills.js';
import { useReveal } from '../hooks/useReveal.js';
import { useLang } from '../i18n/LanguageProvider.jsx';

export default function Skills() {
  const [ref, visible] = useReveal();
  const { t, lang } = useLang();

  return (
    <section ref={ref} id="skills" className={`safe-reveal ${visible ? 'is-visible' : ''} py-16 border-b border-hairline`}>
      <SectionHeading number="03" title={t.skills.title} />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {SKILLS.map(({ id, items }) => (
          <div key={id} className="p-4 sm:p-5 rounded-lg bg-surface border border-hairline">
            <h3 className="text-[13px] font-mono-meta text-primary-body mb-3">{t.skills.groupNames[id]}</h3>
            <div className="flex flex-wrap gap-2">
              {items.map((item) => (
                <span
                  key={item.id}
                  className={`meta-tag inline-flex items-center gap-1.5 px-2.5 py-1 rounded text-[11.5px] font-mono-meta ${item.core ? 'is-core' : ''}`}
                >
                  <SkillIcon id={item.id} />
                  <span dir="auto">{item.names?.[lang] ?? item.name}</span>
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-4 flex items-center gap-2 text-[12px] font-mono-meta text-secondary-body">
        <span className="meta-tag is-core px-2 py-0.5 rounded text-[10.5px]">{t.skills.coreLabel}</span>
        <span>{t.skills.legend}</span>
      </div>
    </section>
  );
}
