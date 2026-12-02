import SectionHeading from './SectionHeading.jsx';
import TimelineItem from './TimelineItem.jsx';
import { useReveal } from '../hooks/useReveal.js';
import { useLang } from '../i18n/LanguageProvider.jsx';

export default function Experience() {
  const [ref, visible] = useReveal();
  const { t } = useLang();

  return (
    <section ref={ref} id="experience" className={`safe-reveal ${visible ? 'is-visible' : ''} py-16 border-b border-hairline`}>
      <SectionHeading number="04" title={t.experience.title} />

      <div className="timeline-rail space-y-8">
        {t.experience.items.map(({ role, org, description, period, place }) => (
          <TimelineItem
            key={`${org}-${period}`}
            title={<>{role} <span className="text-secondary-body font-normal">· {org}</span></>}
            description={description}
            aside={
              <div className="text-[12.5px] font-mono-meta text-secondary-body sm:text-end shrink-0">
                <div>{period}</div>
                <div>{place}</div>
              </div>
            }
          />
        ))}
      </div>
    </section>
  );
}
