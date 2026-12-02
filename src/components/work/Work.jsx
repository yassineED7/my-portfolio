import { useState } from 'react';
import ProjectCard from './ProjectCard.jsx';
import SectionHeading from '../SectionHeading.jsx';
import { PROJECTS } from '../../data/projects.js';
import { useReveal } from '../../hooks/useReveal.js';
import { useLang } from '../../i18n/LanguageProvider.jsx';

export default function Work() {
  const [ref, visible] = useReveal();
  const [activeId, setActiveId] = useState(null); // one card open at a time (tap on touch devices)
  const { t } = useLang();

  return (
    <section ref={ref} id="work" className={`safe-reveal ${visible ? 'is-visible' : ''} py-16 border-b border-hairline`}>
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 mb-7">
        <SectionHeading number="02" title={t.work.title} className="" />
        <span className="text-xs font-mono-meta text-secondary-body">{t.work.hint}</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
        {PROJECTS.map((project) => (
          <ProjectCard
            key={project.id}
            project={project}
            active={activeId === project.id}
            onToggle={() => setActiveId((cur) => (cur === project.id ? null : project.id))}
          />
        ))}
      </div>
    </section>
  );
}
