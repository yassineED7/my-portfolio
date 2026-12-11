import { useState } from 'react';
import ProjectCard from './ProjectCard.jsx';
import SectionHeading from '../SectionHeading.jsx';
import { PROJECTS } from '../../data/projects.js';
import { useReveal } from '../../hooks/useReveal.js';
import { useLang } from '../../i18n/LanguageProvider.jsx';

export default function Work() {
  const [ref, visible] = useReveal();
  const [activeId, setActiveId] = useState(null); // one card open at a time (tap on touch devices)
  const [showAll, setShowAll] = useState(false);
  const { t } = useLang();
  const hasMore = PROJECTS.length > 3;
  const projectsToShow = showAll ? PROJECTS : PROJECTS.slice(0, 3);

  return (
    <section ref={ref} id="work" className={`safe-reveal ${visible ? 'is-visible' : ''} py-16 border-b border-hairline`}>
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 mb-7">
        <SectionHeading number="02" title={t.work.title} className="" />
        <span className="text-xs font-mono-meta text-secondary-body">{t.work.hint}</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
        {projectsToShow.map((project) => (
          project.id === 'deployhub' ? (
            <ProjectCard
              key={project.id}
              project={project}
              active={activeId === project.id}
              onToggle={() => setActiveId((cur) => (cur === project.id ? null : project.id))}
            />
          ) : (
            <div key={project.id} aria-hidden="true" className="project-card rounded-lg" />
          )
        ))}
      </div>

      {hasMore && (
        <div className="mt-5 flex justify-center">
          <button
            type="button"
            onClick={() => setShowAll((current) => !current)}
            aria-expanded={showAll}
            className="px-4 py-2 rounded-md btn-subtle text-sm font-medium cursor-pointer"
          >
            {showAll ? t.work.showLess : t.work.showMore}
          </button>
        </div>
      )}
    </section>
  );
}
