import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
  ChevronDown,
  ChevronsDownUp,
  ChevronsUpDown,
  ExternalLink,
  FlaskConical,
  FolderGit2,
  Layers,
  Scale,
  ShieldCheck,
} from 'lucide-react';
import { getDevopsProjects, getSubSystems } from '../data/projectsData';
import { getCamboLinkCaseStudy } from '../data/cambolink';
import { ProjectDiagram } from './ProjectDiagrams';
import { GitHubIcon } from './BrandIcons';
import { useInViewOnce } from '../hooks/useInViewOnce';
import { useLanguage } from '../i18n/LanguageContext';
import { getUi } from '../data/uiStrings';

const TABS = [
  { id: 'architecture', icon: Layers },
  { id: 'controls', icon: ShieldCheck },
  { id: 'tradeoffs', icon: Scale },
];

function StatusBadge({ status, tone }) {
  const styles = {
    success: 'bg-[#DCFCE7] text-[#14532D] border-[#86EFAC]',
    amber: 'bg-[#FFF7ED] text-[#9A3412] border-[#FDBA74]',
    neutral: 'bg-light text-ink-muted border-border',
  };
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border font-mono text-xs font-bold uppercase tracking-wide ${styles[tone] || styles.neutral}`}
    >
      {tone === 'success' ? (
        <FolderGit2 className="w-3.5 h-3.5" aria-hidden="true" />
      ) : (
        <FlaskConical className="w-3.5 h-3.5" aria-hidden="true" />
      )}
      {status}
    </span>
  );
}

function ProjectCard({ project, expanded, onToggle, onExpand }) {
  const { lang } = useLanguage();
  const ui = getUi(lang);
  const [activeTab, setActiveTab] = useState('architecture');
  const [blueprintRef, blueprintInView] = useInViewOnce({
    threshold: 0.05,
    rootMargin: '0px',
  });

  const tabContainerRef = useRef(null);
  const tabRefs = useRef([]);
  const panelRefs = useRef([]);
  const [clipInset, setClipInset] = useState('inset(0 100% 0 0 round 6px)');
  const [stageHeight, setStageHeight] = useState(null);

  const activeIdx = TABS.findIndex((t) => t.id === activeTab);

  const updateClipPath = useCallback(() => {
    const container = tabContainerRef.current;
    const activeEl = tabRefs.current[activeIdx];
    if (!container || !activeEl) return;

    const totalW = container.offsetWidth;
    if (totalW === 0) return;
    const left = activeEl.offsetLeft;
    const right = Math.max(0, totalW - (activeEl.offsetLeft + activeEl.offsetWidth));
    const top = activeEl.offsetTop;
    const bottom = Math.max(
      0,
      container.offsetHeight - (activeEl.offsetTop + activeEl.offsetHeight),
    );
    setClipInset(`inset(${top}px ${right}px ${bottom}px ${left}px round 6px)`);
  }, [activeIdx]);

  useLayoutEffect(() => {
    updateClipPath();
  }, [updateClipPath, expanded, lang]);

  useEffect(() => {
    const container = tabContainerRef.current;
    if (!container || typeof ResizeObserver === 'undefined') return undefined;
    const observer = new ResizeObserver(updateClipPath);
    observer.observe(container);
    return () => observer.disconnect();
  }, [updateClipPath]);

  const measureActivePanel = useCallback(() => {
    const panelEl = panelRefs.current[activeIdx];
    if (!panelEl) return;
    const nextHeight = Math.ceil(panelEl.getBoundingClientRect().height);
    if (nextHeight > 0) {
      setStageHeight(nextHeight);
    }
  }, [activeIdx]);

  useLayoutEffect(() => {
    if (!expanded) return;
    measureActivePanel();
  }, [expanded, measureActivePanel, lang]);

  useEffect(() => {
    if (!expanded || typeof ResizeObserver === 'undefined') return undefined;
    const panelEl = panelRefs.current[activeIdx];
    if (!panelEl) return undefined;
    const observer = new ResizeObserver(measureActivePanel);
    observer.observe(panelEl);
    return () => observer.disconnect();
  }, [expanded, activeIdx, measureActivePanel]);

  const handleTabClick = (tabId) => {
    setActiveTab(tabId);
    if (!expanded) {
      onExpand();
    }
  };

  const handleTabKeyDown = (event, currentIndex) => {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
    event.preventDefault();
    const delta = event.key === 'ArrowRight' ? 1 : -1;
    const nextIndex = (currentIndex + delta + TABS.length) % TABS.length;
    setActiveTab(TABS[nextIndex].id);
    if (!expanded) {
      onExpand();
    }
    tabRefs.current[nextIndex]?.focus();
  };

  const panelId = `${project.id}-details-panel`;
  const blueprintVisible = expanded && blueprintInView;

  return (
    <article className="industrial-card overflow-hidden">
      {/* Header (always visible) */}
      <div className={`p-5 sm:p-6 bg-white ${expanded ? 'border-b border-border' : ''}`}>
        <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center justify-center px-2.5 py-1 rounded-md bg-dark text-white font-mono text-xs font-bold tabular-nums">
              {project.index}
            </span>
            <StatusBadge status={project.status} tone={project.statusTone} />
            <span className="font-mono text-xs font-semibold text-ink-subtle">
              {project.domain}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title} ${ui.systems.liveDemoAriaSuffix}`}
                className="group inline-flex items-center gap-1.5 min-h-[44px] px-3.5 py-2 rounded-md bg-light text-ink border border-border font-mono text-xs font-bold uppercase hover:border-dark hover:bg-white active:scale-[0.96] transition-[transform,background-color,border-color] duration-150 ease-[var(--ease-out)] shrink-0"
              >
                {ui.systems.liveDemo}
                <ExternalLink
                  strokeWidth={2}
                  className="w-3.5 h-3.5 arrow-nudge-ne"
                  aria-hidden="true"
                />
              </a>
            )}
            {project.repoUrl ? (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title} ${ui.systems.githubAriaSuffix}`}
                title={ui.systems.githubTitle}
                className="inline-flex items-center justify-center w-11 h-11 rounded-md bg-dark text-white border border-dark hover:bg-brand-primary hover:border-brand-primary active:scale-[0.96] transition-[transform,background-color,border-color] duration-150 ease-[var(--ease-out)] shrink-0"
              >
                <GitHubIcon className="w-5 h-5" />
              </a>
            ) : (
              <span className="font-mono text-xs font-semibold text-ink-subtle px-2.5 py-1 rounded-md bg-light border border-border">
                {ui.systems.noPublicRepo}
              </span>
            )}
          </div>
        </div>

        <h3 className="font-display text-2xl sm:text-3xl font-bold text-ink tracking-tight">
          {project.title}
        </h3>
        <p className="mt-2 text-sm sm:text-base text-ink-muted max-w-3xl leading-relaxed">
          {project.summary}
        </p>

        {/* Tab strip + explicit Expand / Collapse control */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          <div className="inline-block max-w-full">
            <div
              ref={tabContainerRef}
              className="relative inline-flex flex-wrap gap-1 p-1 rounded-lg bg-light border border-border"
            >
              <div
                role="tablist"
                aria-label={`${project.title} details`}
                className="flex flex-wrap gap-1"
              >
                {TABS.map((tab, idx) => {
                  const Icon = tab.icon;
                  const selected = expanded && activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      ref={(el) => {
                        tabRefs.current[idx] = el;
                      }}
                      type="button"
                      role="tab"
                      id={`${project.id}-tab-${tab.id}`}
                      aria-selected={selected}
                      aria-controls={`${project.id}-panel-${tab.id}`}
                      onClick={() => handleTabClick(tab.id)}
                      onKeyDown={(e) => handleTabKeyDown(e, idx)}
                      className="inline-flex items-center gap-2 min-h-[40px] px-3.5 py-2 rounded-md font-mono text-xs font-bold uppercase tracking-wide text-ink-muted hover:text-ink active:scale-[0.96] transition-[transform,color] duration-150 ease-[var(--ease-out)] cursor-pointer"
                    >
                      <Icon strokeWidth={2} className="w-3.5 h-3.5" aria-hidden="true" />
                      {ui.systems.tabs[tab.id]}
                    </button>
                  );
                })}
              </div>

              {/* Duplicated active layer revealed by animated clip-path when expanded */}
              <div
                aria-hidden="true"
                style={{ clipPath: clipInset }}
                className={`tabs-active-layer pointer-events-none absolute inset-0 p-1 flex flex-wrap gap-1 bg-brand-primary ${
                  expanded ? 'opacity-100' : 'opacity-0'
                }`}
              >
                {TABS.map((tab) => {
                  const Icon = tab.icon;
                  return (
                    <span
                      key={tab.id}
                      className="inline-flex items-center gap-2 min-h-[40px] px-3.5 py-2 rounded-md font-mono text-xs font-bold uppercase tracking-wide text-white"
                    >
                      <Icon strokeWidth={2} className="w-3.5 h-3.5" aria-hidden="true" />
                      {ui.systems.tabs[tab.id]}
                    </span>
                  );
                })}
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={onToggle}
            aria-expanded={expanded}
            aria-controls={panelId}
            aria-label={expanded ? `${ui.systems.collapseAria} ${project.title}` : `${ui.systems.expandAria} ${project.title}`}
            title={expanded ? ui.systems.collapseAria : ui.systems.expandAria}
            className="inline-flex items-center justify-center w-11 h-11 rounded-md bg-light text-ink border border-border hover:border-dark hover:bg-white active:scale-[0.96] transition-[transform,background-color,border-color] duration-150 ease-[var(--ease-out)] cursor-pointer shrink-0"
          >
            <ChevronDown
              strokeWidth={2}
              aria-hidden="true"
              className={`w-4 h-4 transition-transform duration-200 ease-[var(--ease-out)] ${
                expanded ? 'rotate-180' : 'rotate-0'
              }`}
            />
          </button>
        </div>
      </div>

      {/* Collapsible body (grid-template-rows 0fr -> 1fr at 220ms --ease-out) */}
      <div
        id={panelId}
        className="accordion-grid"
        data-expanded={expanded}
        aria-hidden={!expanded}
        inert={!expanded || undefined}
      >
        <div className="accordion-inner">
          <div className="p-5 sm:p-6 bg-light">
            <div
              className="tab-stage"
              style={stageHeight !== null ? { height: `${stageHeight}px` } : undefined}
            >
              {/* Panel 0: Architecture */}
              <div
                ref={(el) => {
                  panelRefs.current[0] = el;
                }}
                role="tabpanel"
                id={`${project.id}-panel-architecture`}
                aria-labelledby={`${project.id}-tab-architecture`}
                aria-hidden={activeIdx !== 0}
                inert={activeIdx !== 0 || undefined}
                className={`space-y-5 ${
                  activeIdx === 0
                    ? 'relative z-10 tab-panel-active'
                    : 'absolute inset-x-0 top-0 z-0 pointer-events-none tab-panel-left'
                }`}
              >
                <div
                  ref={blueprintRef}
                  className="rounded-lg border border-border bg-light overflow-x-auto"
                >
                  <div className="blueprint-reveal" data-visible={blueprintVisible}>
                    <ProjectDiagram diagramId={project.diagramId} />
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
                  <div className="lg:col-span-5 rounded-lg bg-white border border-border p-4">
                    <p className="font-mono text-xs font-bold uppercase tracking-wider text-brand-primary mb-2">
                      {ui.systems.howItRuns}
                    </p>
                    <p className="text-sm text-ink leading-relaxed">
                      {project.architecture.overview}
                    </p>
                  </div>

                  <ol className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {project.architecture.steps.map((step) => (
                      <li key={step.code} className="rounded-lg bg-white border border-border p-3.5">
                        <div className="font-mono text-xs font-bold uppercase text-brand-primary mb-1 tabular-nums">
                          {step.code} · {step.label}
                        </div>
                        <p className="text-sm text-ink-muted leading-snug">{step.detail}</p>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>

              {/* Panel 1: Controls */}
              <div
                ref={(el) => {
                  panelRefs.current[1] = el;
                }}
                role="tabpanel"
                id={`${project.id}-panel-controls`}
                aria-labelledby={`${project.id}-tab-controls`}
                aria-hidden={activeIdx !== 1}
                inert={activeIdx !== 1 || undefined}
                className={`grid grid-cols-1 md:grid-cols-2 gap-4 ${
                  activeIdx === 1
                    ? 'relative z-10 tab-panel-active'
                    : activeIdx > 1
                      ? 'absolute inset-x-0 top-0 z-0 pointer-events-none tab-panel-left'
                      : 'absolute inset-x-0 top-0 z-0 pointer-events-none tab-panel-right'
                }`}
              >
                {project.controls.map((control) => (
                  <div key={control.title} className="rounded-lg bg-white border border-border p-4 space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-xs font-bold uppercase text-ink-subtle">
                        {control.scope}
                      </span>
                      <span className="px-2 py-0.5 rounded-md bg-light border border-border font-mono text-[11px] font-bold text-ink">
                        {control.enforcement}
                      </span>
                    </div>
                    <h4 className="font-display text-lg font-bold text-ink">
                      {control.title}
                    </h4>
                    <p className="text-sm text-ink-muted leading-relaxed">{control.detail}</p>
                  </div>
                ))}
              </div>

              {/* Panel 2: Tradeoffs */}
              <div
                ref={(el) => {
                  panelRefs.current[2] = el;
                }}
                role="tabpanel"
                id={`${project.id}-panel-tradeoffs`}
                aria-labelledby={`${project.id}-tab-tradeoffs`}
                aria-hidden={activeIdx !== 2}
                inert={activeIdx !== 2 || undefined}
                className={`space-y-3 ${
                  activeIdx === 2
                    ? 'relative z-10 tab-panel-active'
                    : 'absolute inset-x-0 top-0 z-0 pointer-events-none tab-panel-right'
                }`}
              >
                {project.tradeoffs.map((adr) => (
                  <div key={adr.id} className="rounded-lg bg-white border border-border p-4 sm:p-5 space-y-3">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="px-2 py-0.5 rounded-md bg-dark text-white font-mono text-xs font-bold tabular-nums">
                        {adr.id}
                      </span>
                      <h4 className="font-display text-lg font-bold text-ink">
                        {adr.decision}
                      </h4>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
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
            </div>
          </div>
        </div>
      </div>

      {/* Footer tag bar */}
      <div className="px-5 sm:px-6 py-3 bg-white border-t border-border flex flex-wrap items-center gap-2">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="px-2.5 py-0.5 rounded-md bg-light border border-border font-mono text-xs font-semibold text-ink-muted"
          >
            {tag}
          </span>
        ))}
      </div>
    </article>
  );
}

export default function Projects({ onOpenCamboLink }) {
  const { lang } = useLanguage();
  const ui = getUi(lang);
  const projects = getDevopsProjects(lang);
  const subSystems = getSubSystems(lang);
  const camboLinkCaseStudy = getCamboLinkCaseStudy(lang);

  const [expandedIds, setExpandedIds] = useState(() => new Set([projects[0].id]));

  const allExpanded = expandedIds.size === projects.length;

  const toggleProject = (id) => {
    setExpandedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const expandProject = (id) => {
    setExpandedIds((prev) => {
      if (prev.has(id)) return prev;
      const next = new Set(prev);
      next.add(id);
      return next;
    });
  };

  const toggleAll = () => {
    if (allExpanded) {
      setExpandedIds(new Set());
    } else {
      setExpandedIds(new Set(projects.map((p) => p.id)));
    }
  };

  return (
    <section
      id="systems"
      className="zigzag-dark on-dark border-b border-[#1F2937]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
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

          <button
            type="button"
            onClick={toggleAll}
            aria-label={allExpanded ? ui.systems.collapseAllAria : ui.systems.expandAllAria}
            title={allExpanded ? ui.systems.collapseAllAria : ui.systems.expandAllAria}
            className="self-start sm:self-end inline-flex items-center justify-center w-11 h-11 rounded-md bg-white/10 text-brand-accent border border-white/25 hover:bg-white/20 hover:border-white/40 active:scale-[0.96] transition-[transform,background-color,border-color] duration-150 ease-[var(--ease-out)] cursor-pointer shrink-0"
          >
            <span className="relative inline-flex w-4 h-4 items-center justify-center" aria-hidden="true">
              <ChevronsUpDown
                strokeWidth={2}
                className={`w-4 h-4 absolute icon-morph ${allExpanded ? 'icon-morph-out' : 'icon-morph-in'}`}
              />
              <ChevronsDownUp
                strokeWidth={2}
                className={`w-4 h-4 absolute icon-morph ${allExpanded ? 'icon-morph-in' : 'icon-morph-out'}`}
              />
            </span>
          </button>
        </div>

        <div className="space-y-5">
          {projects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              expanded={expandedIds.has(project.id)}
              onToggle={() => toggleProject(project.id)}
              onExpand={() => expandProject(project.id)}
            />
          ))}
        </div>

        {/* Demoted compact 1-row UX link + sub-system cards */}
        <div className="space-y-4">
          <div className="industrial-card p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-2 py-0.5 rounded-md bg-[#FFF7ED] text-[#9A3412] border border-[#FDBA74] font-mono text-[11px] font-bold uppercase">
                  {ui.systems.uxBadge}
                </span>
                <span className="font-mono text-xs text-ink-subtle">
                  Figma · Mobile UX · WCAG AA
                </span>
              </div>
              <h3 className="font-display text-xl font-bold text-ink">
                {camboLinkCaseStudy.title}
              </h3>
              <p className="text-sm text-ink-muted max-w-2xl">
                {camboLinkCaseStudy.shortSummary}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={onOpenCamboLink}
                className="group inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2.5 rounded-md bg-dark text-white border border-dark font-mono text-xs font-bold uppercase hover:bg-brand-primary hover:border-brand-primary active:scale-[0.96] transition-[transform,background-color,border-color] duration-150 ease-[var(--ease-out)] cursor-pointer"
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
                className="group inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2.5 rounded-md bg-light text-ink border border-border font-mono text-xs font-bold uppercase hover:border-dark hover:bg-white active:scale-[0.96] transition-[transform,background-color,border-color] duration-150 ease-[var(--ease-out)]"
              >
                Figma
                <ExternalLink
                  strokeWidth={2}
                  className="w-3.5 h-3.5 arrow-nudge-ne"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>

          {subSystems.map((sub) => (
            <div
              key={sub.id}
              className="industrial-card p-5 flex flex-col md:flex-row md:items-center justify-between gap-4"
            >
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-2 py-0.5 rounded-md bg-dark text-brand-accent font-mono text-[11px] font-bold uppercase">
                    {sub.badge}
                  </span>
                  <span className="font-mono text-xs text-ink-subtle">
                    {sub.meta}
                  </span>
                </div>
                <h3 className="font-display text-xl font-bold text-ink">
                  {sub.title}
                </h3>
                <p className="text-sm text-ink-muted max-w-2xl leading-relaxed">
                  {sub.summary}
                </p>
                <div className="flex flex-wrap items-center gap-1.5 pt-1">
                  {sub.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 rounded-md bg-light border border-border font-mono text-[11px] font-semibold text-ink-muted"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                <a
                  href={sub.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${sub.title} ${ui.systems.githubAriaSuffix}`}
                  title={ui.systems.githubTitle}
                  className="inline-flex items-center justify-center w-11 h-11 rounded-md bg-dark text-white border border-dark hover:bg-brand-primary hover:border-brand-primary active:scale-[0.96] transition-[transform,background-color,border-color] duration-150 ease-[var(--ease-out)] shrink-0"
                >
                  <GitHubIcon className="w-5 h-5" />
                </a>
                <a
                  href={sub.releasesUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2.5 rounded-md bg-light text-ink border border-border font-mono text-xs font-bold uppercase hover:border-dark hover:bg-white active:scale-[0.96] transition-[transform,background-color,border-color] duration-150 ease-[var(--ease-out)]"
                >
                  {ui.systems.releases}
                  <ExternalLink
                    strokeWidth={2}
                    className="w-3.5 h-3.5 arrow-nudge-ne"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
