import { useEffect } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  FolderGit2,
  Layers,
  Scale,
  ShieldCheck,
} from 'lucide-react';
import { getDevopsProjects, getProjectBySlug } from '../data/projectsData';
import { ProjectDiagram } from './ProjectDiagrams';
import { GitHubIcon } from './BrandIcons';
import { useLanguage } from '../i18n/LanguageContext';
import { getUi } from '../data/uiStrings';

function isModifiedClick(event) {
  return event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0;
}

export default function ProjectDetailPage({ slug, onNavigate }) {
  const { lang } = useLanguage();
  const ui = getUi(lang);
  const projects = getDevopsProjects(lang);
  const project = getProjectBySlug(slug, lang);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [slug]);

  useEffect(() => {
    const previousTitle = document.title;
    if (project) {
      document.title = `${project.shortTitle} — Pov Visal`;
    } else {
      document.title = `${ui.projectDetail.notFoundTitle} — Pov Visal`;
    }
    return () => {
      document.title = previousTitle;
    };
  }, [project, ui.projectDetail.notFoundTitle]);

  const handleLinkClick = (event, targetPath) => {
    if (isModifiedClick(event)) return;
    event.preventDefault();
    onNavigate(targetPath);
  };

  if (!project) {
    return (
      <section className="zigzag-light py-20 sm:py-28">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-5">
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-ink tracking-tight">
            {ui.projectDetail.notFoundTitle}
          </h1>
          <p className="text-base text-ink-muted">{ui.projectDetail.notFoundBody}</p>
          <div className="pt-2">
            <a
              href="/#systems"
              onClick={(e) => handleLinkClick(e, '/#systems')}
              className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-md bg-dark text-white border border-dark font-mono text-xs font-bold uppercase tracking-wide hover:bg-brand-primary hover:border-brand-primary active:scale-[0.97] transition-[transform,background-color,border-color] duration-150 ease-[var(--ease-out)]"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              {ui.projectDetail.returnHome}
            </a>
          </div>
        </div>
      </section>
    );
  }

  const currentIdx = projects.findIndex((p) => p.slug === project.slug);
  const prevProject = currentIdx > 0 ? projects[currentIdx - 1] : null;
  const nextProject = currentIdx >= 0 && currentIdx < projects.length - 1 ? projects[currentIdx + 1] : null;

  return (
    <article>
      {/* Hero header on dark zigzag surface */}
      <section className="zigzag-dark on-dark border-b border-[#1F2937]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-6">
          <div>
            <a
              href="/#systems"
              onClick={(e) => handleLinkClick(e, '/#systems')}
              className="group inline-flex items-center gap-2 min-h-[40px] px-3 -ml-3 rounded-md font-mono text-xs font-bold uppercase tracking-wider text-brand-accent hover:text-white transition-colors"
            >
              <ArrowLeft
                strokeWidth={2}
                className="w-4 h-4 transition-transform duration-150 ease-[var(--ease-out)] group-hover:-translate-x-0.5"
                aria-hidden="true"
              />
              {ui.projectDetail.backToProjects}
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center justify-center px-2.5 py-1 rounded-md bg-brand-accent text-ink font-mono text-xs font-bold tabular-nums">
              {project.index}
            </span>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#DCFCE7] text-[#14532D] border border-[#86EFAC] font-mono text-xs font-bold uppercase tracking-wide">
              <FolderGit2 className="w-3.5 h-3.5" aria-hidden="true" />
              {project.status}
            </span>
            {project.categories.map((category) => (
              <span
                key={category}
                className="px-2.5 py-1 rounded-md bg-white/10 text-white border border-white/20 font-mono text-xs font-semibold uppercase tracking-wide"
              >
                {category}
              </span>
            ))}
          </div>

          <div className="space-y-3 max-w-3xl">
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight leading-tight">
              {project.title}
            </h1>
            <p className="text-base sm:text-lg text-border leading-relaxed">
              {project.summary}
            </p>
          </div>

          {/* Primary CTAs */}
          <div className="flex flex-wrap items-center gap-3 pt-1">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-md bg-brand-accent text-ink border border-[#EA580C] font-mono text-xs font-bold uppercase tracking-wide hover:bg-[#FB923C] active:scale-[0.97] transition-[transform,background-color,border-color] duration-150 ease-[var(--ease-out)]"
              >
                <span>{ui.projectDetail.openLiveDemo}</span>
                <ExternalLink
                  strokeWidth={2}
                  className="w-4 h-4 arrow-nudge-ne"
                  aria-hidden="true"
                />
              </a>
            )}
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-md bg-white text-ink border border-white font-mono text-xs font-bold uppercase tracking-wide hover:bg-light active:scale-[0.97] transition-[transform,background-color,border-color] duration-150 ease-[var(--ease-out)]"
              >
                <GitHubIcon className="w-4 h-4" />
                <span>{ui.projectDetail.viewOnGithub}</span>
                <ExternalLink
                  strokeWidth={2}
                  className="w-3.5 h-3.5 arrow-nudge-ne"
                  aria-hidden="true"
                />
              </a>
            )}
          </div>

          {/* Full Tech Stack */}
          <div className="pt-4 border-t border-white/15 space-y-2.5">
            <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#9CA3AF]">
              {ui.projectDetail.fullStack}
            </p>
            <div className="flex flex-wrap items-center gap-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-2.5 py-1 rounded-md bg-white/10 border border-white/20 font-mono text-xs font-semibold text-white"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Main continuous technical deep-dive */}
      <div className="zigzag-subtle">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-14">
          {/* 01 / Architecture */}
          <section aria-labelledby="detail-architecture" className="space-y-6">
            <div className="space-y-1.5">
              <p className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-brand-primary">
                <Layers className="w-4 h-4" aria-hidden="true" />
                {ui.projectDetail.architectureKicker}
              </p>
              <h2
                id="detail-architecture"
                className="font-display text-2xl sm:text-3xl font-bold text-ink tracking-tight"
              >
                {ui.projectDetail.architectureHeading}
              </h2>
            </div>

            <div className="industrial-card p-3 sm:p-4 overflow-x-auto bg-light">
              <ProjectDiagram diagramId={project.diagramId} />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
              <div className="lg:col-span-5 industrial-card p-5">
                <p className="font-mono text-xs font-bold uppercase tracking-wider text-brand-primary mb-2">
                  {ui.systems.howItRuns}
                </p>
                <p className="text-sm sm:text-base text-ink leading-relaxed">
                  {project.architecture.overview}
                </p>
              </div>

              <ol className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {project.architecture.steps.map((step) => (
                  <li key={step.code} className="industrial-card p-4">
                    <div className="font-mono text-xs font-bold uppercase text-brand-primary mb-1.5 tabular-nums">
                      {step.code} · {step.label}
                    </div>
                    <p className="text-sm text-ink-muted leading-relaxed">{step.detail}</p>
                  </li>
                ))}
              </ol>
            </div>
          </section>

          {/* 02 / Security & Reliability Controls */}
          <section aria-labelledby="detail-controls" className="space-y-6">
            <div className="space-y-1.5">
              <p className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-brand-primary">
                <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                {ui.projectDetail.controlsKicker}
              </p>
              <h2
                id="detail-controls"
                className="font-display text-2xl sm:text-3xl font-bold text-ink tracking-tight"
              >
                {ui.projectDetail.controlsHeading}
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {project.controls.map((control) => (
                <div key={control.title} className="industrial-card p-5 space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs font-bold uppercase text-ink-subtle">
                      {control.scope}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-md bg-light border border-border font-mono text-[11px] font-bold text-ink">
                      {control.enforcement}
                    </span>
                  </div>
                  <h3 className="font-display text-lg font-bold text-ink">
                    {control.title}
                  </h3>
                  <p className="text-sm text-ink-muted leading-relaxed">{control.detail}</p>
                </div>
              ))}
            </div>
          </section>

          {/* 03 / Engineering Tradeoffs (ADRs) */}
          <section aria-labelledby="detail-tradeoffs" className="space-y-6">
            <div className="space-y-1.5">
              <p className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-brand-primary">
                <Scale className="w-4 h-4" aria-hidden="true" />
                {ui.projectDetail.tradeoffsKicker}
              </p>
              <h2
                id="detail-tradeoffs"
                className="font-display text-2xl sm:text-3xl font-bold text-ink tracking-tight"
              >
                {ui.projectDetail.tradeoffsHeading}
              </h2>
            </div>

            <div className="space-y-4">
              {project.tradeoffs.map((adr) => (
                <div key={adr.id} className="industrial-card p-5 sm:p-6 space-y-3">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="px-2.5 py-0.5 rounded-md bg-dark text-white font-mono text-xs font-bold tabular-nums">
                      {adr.id}
                    </span>
                    <h3 className="font-display text-lg sm:text-xl font-bold text-ink">
                      {adr.decision}
                    </h3>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-1">
                    <div>
                      <p className="font-mono text-xs font-bold uppercase text-[#14532D] mb-1">
                        {ui.systems.reason}
                      </p>
                      <p className="text-sm text-ink-muted leading-relaxed">{adr.why}</p>
                    </div>
                    <div>
                      <p className="font-mono text-xs font-bold uppercase text-brand-primary mb-1">
                        {ui.systems.tradeoff}
                      </p>
                      <p className="text-sm text-ink-muted leading-relaxed">{adr.tradeoff}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Prev / Next Project Footer Navigation */}
          <nav
            aria-label="Project navigation"
            className="pt-8 border-t border-border grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            {prevProject ? (
              <a
                href={`/projects/${prevProject.slug}`}
                onClick={(e) => handleLinkClick(e, `/projects/${prevProject.slug}`)}
                className="group industrial-card p-4 flex flex-col gap-1 hover:border-brand-primary transition-colors"
              >
                <span className="inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase text-ink-subtle group-hover:text-brand-primary">
                  <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                  {ui.projectDetail.prevProject}
                </span>
                <span className="font-display text-base font-bold text-ink">
                  {prevProject.shortTitle}
                </span>
              </a>
            ) : (
              <div className="hidden sm:block" />
            )}

            {nextProject && (
              <a
                href={`/projects/${nextProject.slug}`}
                onClick={(e) => handleLinkClick(e, `/projects/${nextProject.slug}`)}
                className="group industrial-card p-4 flex flex-col sm:items-end gap-1 hover:border-brand-primary transition-colors"
              >
                <span className="inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase text-ink-subtle group-hover:text-brand-primary">
                  {ui.projectDetail.nextProject}
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
                <span className="font-display text-base font-bold text-ink">
                  {nextProject.shortTitle}
                </span>
              </a>
            )}
          </nav>
        </div>
      </div>
    </article>
  );
}
