import { useState } from 'react';
import ImagePlaceholder from '../ImagePlaceholder.jsx';
import Arrow from '../Arrow.jsx';
import { GithubIcon } from '../Icons.jsx';
import { useLang } from '../../i18n/LanguageProvider.jsx';

// Screenshot of the project; shows a placeholder until the file exists in /public.
function ProjectImage({ image, name }) {
  const [missing, setMissing] = useState(false);
  const { t } = useLang();

  return (
    <div className="relative w-full aspect-[16/9] rounded-md overflow-hidden border border-hairline bg-surface">
      {missing ? (
        <ImagePlaceholder compact path={`public${image.src}`} label={image.label} />
      ) : (
        <img
          src={image.src}
          alt={`${name} — ${t.work.screenshot}`}
          onError={() => setMissing(true)}
          className="w-full h-full object-cover object-top"
        />
      )}
    </div>
  );
}

function RepoButton({ href, text, ariaLabel, compact }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={ariaLabel}
      dir="ltr"
      className={`inline-flex items-center gap-2 rounded-md btn-accent font-medium shrink-0 ${
        compact ? 'px-3 py-2 text-[13px]' : 'px-4 py-2.5 text-sm'
      }`}
    >
      <GithubIcon />
      <span>{text}</span>
      <Arrow>↗</Arrow>
    </a>
  );
}

function RepoButtons({ repos, name }) {
  return (
    <>
      {repos.map(({ label, href }) => (
        <RepoButton
          key={href}
          href={href}
          text={label}
          ariaLabel={`${name} — GitHub (${label})`}
          compact={repos.length > 1}
        />
      ))}
    </>
  );
}

export default function ProjectCard({ project, active, onToggle }) {
  const { name, dot, stack, Diagram, image, repos = [], demo, compactTitle, tags } = project;
  const { t } = useLang();
  const { label, summary, side, description } = t.work.projects[project.id];

  const handleClick = (e) => {
    if (e.target.closest('a')) return;
    onToggle();
  };

  return (
    <article
      tabIndex={0}
      aria-label={`${name} — ${t.work.cardLabel}`}
      onClick={handleClick}
      className={`project-card rounded-lg cursor-pointer group ${active ? 'is-active' : ''}`}
    >
      {/* Default face: screenshot (or architecture diagram) */}
      <div className="project-visual h-full p-4 sm:p-5 flex flex-col justify-between gap-3">
        <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-hairline">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full" style={{ backgroundColor: dot }} />
            <span className="text-[13.5px] font-semibold text-primary-body">{name}</span>
          </div>
          <span className="text-[10.5px] font-mono-meta text-secondary-body">{label}</span>
        </div>

        <div className="my-auto py-1">
          {image ? <ProjectImage image={image} name={name} /> : <Diagram />}
        </div>

        <p className="text-[13px] text-secondary-body leading-[1.55] line-clamp-2">{summary}</p>

        <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono-meta text-secondary-body pt-1">
          <span dir="ltr">{stack}</span>
          {repos.length ? (
            <div className="flex flex-wrap items-center gap-2">
              <RepoButtons repos={repos} name={name} />
            </div>
          ) : (
            <span className="text-[#6B71E3]">
              {t.work.details} <Arrow>→</Arrow>
            </span>
          )}
        </div>
      </div>

      {/* Hover / tap overlay */}
      <div className="project-overlay absolute inset-0 p-5 sm:p-6 flex flex-col justify-between">
        <div>
          <div className="flex items-start justify-between gap-2 mb-3">
            <h3 className={`font-semibold text-primary-body ${compactTitle ? 'text-[16.5px] leading-snug' : 'text-[17px]'}`}>
              {name}
            </h3>
            {side && <span className="text-[11px] font-mono-meta text-secondary-body shrink-0">{side}</span>}
          </div>
          <p className="text-[13.5px] text-secondary-body leading-[1.62]">{description}</p>
        </div>

        <div className="pt-3 space-y-3">
          {(repos.length > 0 || demo) && (
            <div className="flex flex-wrap items-center gap-2">
              <RepoButtons repos={repos} name={name} />
              {demo && (
                <a
                  href={demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md btn-subtle text-sm font-medium shrink-0"
                >
                  <span>{t.work.demo}</span>
                  <Arrow>↗</Arrow>
                </a>
              )}
            </div>
          )}
          <div className="flex flex-wrap gap-1.5" dir="ltr">
            {tags.map((tag) => (
              <span key={tag} className="meta-tag px-2 py-0.5 rounded text-[10.5px] font-mono-meta">{tag}</span>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}
