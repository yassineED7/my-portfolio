import SectionHeading from './SectionHeading.jsx';
import TimelineItem from './TimelineItem.jsx';
import { useLang } from '../i18n/LanguageProvider.jsx';

export default function Education() {
  const { t } = useLang();

  return (
    <div>
      <SectionHeading number="06" title={t.education.title} />
      <div className="timeline-rail space-y-7">
        {t.education.items.map(({ title, school, date }) => (
          <TimelineItem
            key={school + title}
            title={title}
            description={school}
            aside={<span className="text-[12.5px] font-mono-meta text-secondary-body shrink-0">{date}</span>}
          />
        ))}
      </div>
    </div>
  );
}
