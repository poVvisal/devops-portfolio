import {
  Activity,
  BarChart3,
  Blocks,
  Box,
  Braces,
  CheckCircle2,
  Cloud,
  Code2,
  Cpu,
  Database,
  GitBranch,
  Globe,
  Layers,
  Network,
  Package,
  ScanSearch,
  Server,
  Shield,
  ShieldCheck,
  Terminal,
  Workflow,
} from 'lucide-react';
import { getTechStackDomains } from '../data/portfolioData';
import { useLanguage } from '../i18n/LanguageContext';
import { getUi } from '../data/uiStrings';
import { useInViewOnce } from '../hooks/useInViewOnce';

const ICON_MAP = {
  cloud: Cloud,
  terminal: Terminal,
  server: Server,
  network: Network,
  globe: Globe,
  layers: Layers,
  blocks: Blocks,
  box: Box,
  cpu: Cpu,
  package: Package,
  shield: Shield,
  gitBranch: GitBranch,
  workflow: Workflow,
  shieldCheck: ShieldCheck,
  scanSearch: ScanSearch,
  checkCircle: CheckCircle2,
  activity: Activity,
  barChart: BarChart3,
  code: Code2,
  braces: Braces,
  database: Database,
};

const STAGGER_DELAYS = ['', 'reveal-delay-1', 'reveal-delay-2', 'reveal-delay-3'];

export default function TechStack() {
  const { lang } = useLanguage();
  const ui = getUi(lang);
  const techStackDomains = getTechStackDomains(lang);
  const [gridRef, visible] = useInViewOnce();
  return (
    <section id="stack" className="zigzag-subtle border-b border-border">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 space-y-8">
        <div className="space-y-3 max-w-2xl">
          <span className="inline-block px-3 py-1 rounded-md bg-dark text-brand-accent font-mono text-xs font-bold uppercase tracking-wider">
            {ui.stack.kicker}
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-ink tracking-tight">
            {ui.stack.heading}
          </h2>
          <p className="text-base text-ink-muted font-medium leading-relaxed">
            {ui.stack.lead}
          </p>
        </div>

        <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {techStackDomains.map((domain, idx) => {
            const DomainIcon = ICON_MAP[domain.iconKey] || Layers;
            return (
              <div
                key={domain.id}
                data-visible={visible}
                className={`industrial-card reveal-card ${STAGGER_DELAYS[idx] || ''} p-5 sm:p-6 flex flex-col justify-between gap-5`}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-3">
                    <div className="inline-flex items-center gap-3">
                      <span className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-dark text-brand-accent">
                        <DomainIcon strokeWidth={2} className="w-5 h-5" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="font-mono text-xs font-bold uppercase text-brand-primary">
                          {ui.stack.domainPrefix} {domain.code}
                        </p>
                        <h3 className="font-display text-xl font-bold text-ink">
                          {domain.category}
                        </h3>
                      </div>
                    </div>
                    <span className="px-2.5 py-1 rounded-md bg-light border border-border font-mono text-xs font-bold text-ink-muted tabular-nums">
                      {domain.tools.length} {ui.stack.toolsUnit}
                    </span>
                  </div>
                  <p className="text-sm text-ink-muted leading-relaxed">
                    {domain.summary}
                  </p>
                </div>

                <ul className="flex flex-wrap gap-2 pt-3 border-t border-border">
                  {domain.tools.map((tool) => {
                    const ToolIcon = ICON_MAP[tool.icon] || Code2;
                    return (
                      <li
                        key={tool.name}
                        className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-light border border-border font-mono text-xs font-semibold text-ink"
                      >
                        <ToolIcon strokeWidth={1.75} className="w-3.5 h-3.5 text-brand-primary shrink-0" aria-hidden="true" />
                        <span>{tool.name}</span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
