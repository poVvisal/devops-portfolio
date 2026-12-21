import { ArrowRight, ArrowUpRight, ExternalLink } from 'lucide-react';
import { getDevopsProjects, getSubSystems } from '../data/projectsData';
import { getCamboLinkCaseStudy } from '../data/cambolink';
import { ProjectThumbnail } from './ProjectDiagrams';
import { FigmaIcon, GitHubIcon, TelegramIcon } from './BrandIcons';
import { useLanguage } from '../i18n/LanguageContext';
import { getUi } from '../data/uiStrings';

function isModifiedClick(event) {
  return event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0;
}

function ProjectGridCard({ project, onNavigate }) {
  const { lang } = useLanguage();
  const ui = getUi(lang);
  const detailHref = `/projects/${project.slug}`;

  const handleOpenDetail = (event) => {
    if (isModifiedClick(event)) return;
    event.preventDefault();
    onNavigate(detailHref);
  };

  return (
    <article className="industrial-card overflow-hidden flex flex-col transition-[border-color,box-shadow] duration-200 ease-[var(--ease-out)] hover:border-brand-accent/70">
      {/* Top 16:10 visual thumbnail + overlaid category tags */}
      <a
        href={detailHref}
        onClick={handleOpenDetail}
        aria-label={`${project.shortTitle} — ${ui.systems.viewDetails}`}
        className="group relative block aspect-[16/10] w-full bg-light border-b border-border overflow-hidden focus-visible:outline-offset-[-2px]"
      >
        <div className="w-full h-full transition-transform duration-300 ease-[var(--ease-out)] group-hover:scale-[1.02]">
          <ProjectThumbnail diagramId={project.diagramId} />
        </div>
        <div className="absolute top-3 left-3 flex flex-wrap items-center gap-1.5 pointer-events-none">
          {project.categories.map((category) => (
            <span
              key={category}
              className="px-2 py-0.5 rounded-md bg-white/95 text-ink border border-border shadow-xs font-mono text-[11px] font-bold uppercase tracking-wide"
            >
              {category}
            </span>
          ))}
        </div>
      </a>

      {/* Card body */}
      <div className="p-5 flex-1 flex flex-col">
        <h3 className="font-display text-xl font-bold text-ink tracking-tight leading-snug">
          <a
            href={detailHref}
            onClick={handleOpenDetail}
            className="hover:text-brand-primary transition-colors"
          >
            {project.shortTitle}
          </a>
        </h3>

        <ul className="mt-3 space-y-2 text-sm text-ink-muted leading-snug">
          {project.cardBullets.map((bullet) => (
            <li key={bullet} className="flex items-start gap-2">
              <span
                className="mt-1.5 w-1.5 h-1.5 rounded-full bg-brand-primary shrink-0"
                aria-hidden="true"
              />
              <span>{bullet}</span>
            </li>
          ))}
        </ul>

        {/* Top 4 tech badges max */}
        <div className="mt-4 pt-3 border-t border-border/70 flex flex-wrap items-center gap-1.5">
          {project.cardTags.map((tag) => (
            <span
              key={tag}
              className="px-2 py-0.5 rounded-md bg-light border border-border font-mono text-[11px] font-semibold text-ink-muted"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Uniform action footer */}
        <div className="mt-auto pt-4 flex items-center gap-2">
          <a
            href={detailHref}
            onClick={handleOpenDetail}
            className="group flex-1 inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2 rounded-md bg-dark text-white border border-dark font-mono text-xs font-bold uppercase tracking-wide hover:bg-brand-primary hover:border-brand-primary active:scale-[0.97] transition-[transform,background-color,border-color] duration-150 ease-[var(--ease-out)]"
          >
            <span>{ui.systems.viewDetails}</span>
            <ArrowRight
              strokeWidth={2}
              className="w-4 h-4 transition-transform duration-150 ease-[var(--ease-out)] group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </a>

          {project.repoUrl && (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.shortTitle} ${ui.systems.githubAriaSuffix}`}
              title={ui.systems.githubTitle}
              className="inline-flex items-center justify-center w-11 h-11 rounded-md bg-light text-ink border border-border hover:border-dark hover:bg-white active:scale-[0.96] transition-[transform,background-color,border-color] duration-150 ease-[var(--ease-out)] shrink-0"
            >
              <GitHubIcon className="w-5 h-5" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export default function Projects({ onOpenCamboLink, onNavigate }) {
  const { lang } = useLanguage();
  const ui = getUi(lang);
  const projects = getDevopsProjects(lang);
  const subSystems = getSubSystems(lang);
  const camboLinkCaseStudy = getCamboLinkCaseStudy(lang);

  return (
    <section id="systems" className="zigzag-dark on-dark border-b border-[#1F2937]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 space-y-10">
        <div className="space-y-3 max-w-2xl">
          <span className="inline-block px-3 py-1 rounded-md bg-brand-accent text-ink font-mono text-xs font-bold uppercase tracking-wider">
            {ui.systems.kicker}
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight">
            {ui.systems.heading}
          </h2>
          <p className="text-base text-border font-medium leading-relaxed">
            {ui.systems.lead}
          </p>
        </div>

        {/* 3-column desktop project grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <ProjectGridCard
              key={project.id}
              project={project}
              onNavigate={onNavigate}
            />
          ))}
        </div>

        {/* Compact 2-column Other Work row */}
        <div className="space-y-4 pt-2">
          <div className="flex items-center gap-3">
            <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-brand-accent">
              {ui.systems.otherWorkHeading}
            </h3>
            <span className="h-px flex-1 bg-white/15" aria-hidden="true" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* CamboLink UX Case Study */}
            <article className="industrial-card p-5 flex flex-col justify-between gap-4">
              <div className="space-y-3">
                <div className="flex items-start gap-3.5">
                  <span className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-white border border-border shadow-xs p-1.5 shrink-0">
                    <img
                      src="https://cambolink21express.com/favicon.ico"
                      alt="CamboLink21 icon"
                      width="36"
                      height="36"
                      loading="lazy"
                      className="w-9 h-9 object-contain"
                    />
                  </span>
                  <div className="min-w-0 space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="px-2 py-0.5 rounded-md bg-[#FFF7ED] text-[#9A3412] border border-[#FDBA74] font-mono text-[11px] font-bold uppercase">
                        {ui.systems.uxBadge}
                      </span>
                      <span className="font-mono text-xs text-ink-subtle">
                        Figma · Mobile UX · WCAG AA
                      </span>
                    </div>
                    <h4 className="font-display text-lg font-bold text-ink leading-snug">
                      {camboLinkCaseStudy.title}
                    </h4>
                  </div>
                </div>
                <p className="text-sm text-ink-muted leading-relaxed">
                  {camboLinkCaseStudy.shortSummary}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={onOpenCamboLink}
                  className="group inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 rounded-md bg-dark text-white border border-dark font-mono text-xs font-bold uppercase hover:bg-brand-primary hover:border-brand-primary active:scale-[0.96] transition-[transform,background-color,border-color] duration-150 ease-[var(--ease-out)] cursor-pointer"
                >
                  {ui.systems.uxOpenCaseStudy}
                  <ArrowUpRight
                    strokeWidth={2}
                    className="w-4 h-4 arrow-nudge-ne"
                    aria-hidden="true"
                  />
                </button>
                <a
                  href={camboLinkCaseStudy.figmaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-md bg-light text-ink border border-border font-mono text-xs font-bold uppercase hover:border-dark hover:bg-white active:scale-[0.96] transition-[transform,background-color,border-color] duration-150 ease-[var(--ease-out)]"
                >
                  <FigmaIcon className="w-3.5 h-4" />
                  Figma
                  <ExternalLink
                    strokeWidth={2}
                    className="w-3.5 h-3.5 arrow-nudge-ne"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </article>

            {/* lemme-grab-dat browser extension */}
            {subSystems.map((sub) => (
              <article
                key={sub.id}
                className="industrial-card p-5 flex flex-col justify-between gap-4"
              >
                <div className="space-y-3">
                  <div className="flex items-start gap-3.5">
                    <span className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-white border border-border shadow-xs p-1 shrink-0">
                      <img
                        src="https://github.com/poVvisal/lemme-grab-dat/blob/main/src/icons/icon128.png?raw=true"
                        alt="lemme-grab-dat extension icon"
                        width="40"
                        height="40"
                        loading="lazy"
                        className="w-10 h-10 object-contain rounded-lg"
                      />
                    </span>
                    <div className="min-w-0 space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-dark text-brand-accent font-mono text-[11px] font-bold uppercase">
                          <TelegramIcon className="w-3.5 h-3.5" />
                          {sub.badge}
                        </span>
                        <span className="font-mono text-xs text-ink-subtle">
                          {sub.meta}
                        </span>
                      </div>
                      <h4 className="font-display text-lg font-bold text-ink leading-snug">
                        {sub.title}
                      </h4>
                    </div>
                  </div>
                  <p className="text-sm text-ink-muted leading-relaxed">
                    {sub.summary}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5 pt-1">
                  <a
                    href={sub.releasesUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 rounded-md bg-dark text-white border border-dark font-mono text-xs font-bold uppercase hover:bg-brand-primary hover:border-brand-primary active:scale-[0.96] transition-[transform,background-color,border-color] duration-150 ease-[var(--ease-out)]"
                  >
                    {ui.systems.releases}
                    <ExternalLink
                      strokeWidth={2}
                      className="w-3.5 h-3.5 arrow-nudge-ne"
                      aria-hidden="true"
                    />
                  </a>
                  <a
                    href={sub.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${sub.title} ${ui.systems.githubAriaSuffix}`}
                    title={ui.systems.githubTitle}
                    className="inline-flex items-center justify-center w-11 h-11 rounded-md bg-light text-ink border border-border hover:border-dark hover:bg-white active:scale-[0.96] transition-[transform,background-color,border-color] duration-150 ease-[var(--ease-out)] shrink-0"
                  >
                    <GitHubIcon className="w-5 h-5" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
