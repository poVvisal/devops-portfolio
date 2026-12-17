import { ArrowDownRight, ExternalLink, FileText, Mail } from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';
import { contactInfo, getSiteMeta } from '../data/portfolioData';
import { useLanguage } from '../i18n/LanguageContext';
import { getUi } from '../data/uiStrings';

export default function Hero() {
  const { lang } = useLanguage();
  const ui = getUi(lang);
  const siteMeta = getSiteMeta(lang);
  return (
    <section id="top" className="zigzag-light border-b border-border">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Headline block */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-2.5">
              <h1 className="font-display text-5xl sm:text-6xl lg:text-[68px] font-bold tracking-tight leading-[0.98] text-ink uppercase">
                {siteMeta.name}
              </h1>
              <p className="font-display text-xl sm:text-2xl font-bold text-brand-primary tracking-tight">
                {siteMeta.role}
              </p>
            </div>

            <p className="text-base sm:text-lg text-ink-muted max-w-xl leading-relaxed font-medium">
              {siteMeta.heroLead}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#systems"
                className="group inline-flex items-center gap-2 min-h-[44px] px-5 py-3 rounded-md bg-brand-primary text-white border border-brand-primary shadow-sm font-mono text-sm font-bold uppercase tracking-wide hover:bg-brand-primary-hover hover:border-brand-primary-hover active:scale-[0.96] transition-[transform,background-color,border-color,box-shadow] duration-150 ease-out"
              >
                {ui.hero.ctaSystems}
                <ArrowDownRight
                  strokeWidth={2}
                  className="w-4 h-4 arrow-nudge-se"
                  aria-hidden="true"
                />
              </a>
              <a
                href={contactInfo.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 min-h-[44px] px-5 py-3 rounded-md bg-white text-ink border border-border shadow-xs font-mono text-sm font-bold uppercase tracking-wide hover:border-dark hover:bg-light active:scale-[0.96] transition-[transform,background-color,border-color] duration-150 ease-out"
              >
                <FileText strokeWidth={2} className="w-4 h-4" aria-hidden="true" />
                {ui.hero.ctaResume}
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 pt-2">
              <a
                href={contactInfo.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 min-h-[40px] px-3.5 py-2 rounded-md bg-light text-ink border border-border font-mono text-xs font-semibold hover:border-dark hover:bg-white active:scale-[0.96] transition-[transform,background-color,border-color] duration-150 ease-out"
              >
                <GitHubIcon className="w-3.5 h-3.5" />
                GitHub
              </a>
              <a
                href={contactInfo.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 min-h-[40px] px-3.5 py-2 rounded-md bg-light text-ink border border-border font-mono text-xs font-semibold hover:border-dark hover:bg-white active:scale-[0.96] transition-[transform,background-color,border-color] duration-150 ease-out"
              >
                <LinkedInIcon className="w-3.5 h-3.5" />
                LinkedIn
              </a>
              <a
                href={`mailto:${contactInfo.email}`}
                className="inline-flex items-center gap-2 min-h-[40px] px-3.5 py-2 rounded-md bg-light text-ink border border-border font-mono text-xs font-semibold hover:border-dark hover:bg-white active:scale-[0.96] transition-[transform,background-color,border-color] duration-150 ease-out"
              >
                <Mail strokeWidth={1.75} className="w-3.5 h-3.5 text-brand-primary" aria-hidden="true" />
                {contactInfo.email}
              </a>
            </div>
          </div>

          {/* Factual spec sheet */}
          <aside
            aria-label="Engineer summary"
            className="lg:col-span-5 industrial-card overflow-hidden"
          >
            <div className="px-5 py-3 bg-dark border-b border-dark flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-light">
                <span className="w-2 h-2 rounded-full bg-brand-accent" aria-hidden="true" />
                {ui.hero.specHeader}
              </span>
              <span className="font-mono text-xs font-bold text-brand-accent tabular-nums">
                2026 / 2027
              </span>
            </div>

            <dl className="divide-y divide-border">
              {siteMeta.specs.map((row) => (
                <div key={row.label} className="px-5 py-4 flex flex-col gap-1">
                  <dt className="font-mono text-xs font-bold uppercase tracking-wider text-ink-subtle">
                    {row.label}
                  </dt>
                  <dd className="text-sm font-semibold text-ink break-words">
                    {row.links ? (
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
                        {row.links.map((item) => (
                          <a
                            key={item.href}
                            href={item.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group inline-flex items-center gap-1.5 text-brand-primary underline decoration-brand-primary/50 decoration-2 underline-offset-2 hover:text-ink hover:decoration-ink"
                          >
                            {item.label}
                            <ExternalLink
                              strokeWidth={2}
                              className="w-3.5 h-3.5 shrink-0 arrow-nudge-ne"
                              aria-hidden="true"
                            />
                          </a>
                        ))}
                      </div>
                    ) : row.href ? (
                      <a
                        href={row.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-brand-primary underline decoration-2 underline-offset-2 hover:text-ink"
                      >
                        {row.value}
                        <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      </a>
                    ) : (
                      row.value
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>
      </div>
    </section>
  );
}
