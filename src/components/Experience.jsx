import { Briefcase, Calendar, Compass, GraduationCap } from 'lucide-react';
import { getExperience } from '../data/portfolioData';
import { useInViewOnce } from '../hooks/useInViewOnce';
import { useLanguage } from '../i18n/LanguageContext';
import { getUi } from '../data/uiStrings';

const SECONDARY_ICONS = {
  compass: Compass,
  teaching: GraduationCap,
};

export default function Experience() {
  const { lang } = useLanguage();
  const ui = getUi(lang);
  const { primary: primaryExperience, earlier: secondaryRoles } = getExperience(lang);
  const [listRef, visible] = useInViewOnce();

  return (
    <section id="experience" className="zigzag-subtle border-b border-border">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 space-y-8">
        <div className="space-y-3 max-w-2xl">
          <span className="inline-block px-3 py-1 rounded-md bg-dark text-brand-accent font-mono text-xs font-bold uppercase tracking-wider">
            {ui.experience.kicker}
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-ink tracking-tight">
            {ui.experience.heading}
          </h2>
          <p className="text-base text-ink-muted font-medium leading-relaxed">
            {ui.experience.lead}
          </p>
        </div>

        {/* Prominent full-width technical internship */}
        <article
          ref={listRef}
          data-visible={visible}
          className="industrial-card reveal-card p-6 sm:p-7 space-y-5"
        >
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="flex items-start gap-3.5">
              <span className="inline-flex items-center justify-center w-11 h-11 rounded-lg bg-dark text-brand-accent shrink-0">
                <Briefcase strokeWidth={2} className="w-5 h-5" aria-hidden="true" />
              </span>
              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <h3 className="font-display text-2xl font-bold text-ink">
                    {primaryExperience.role}
                  </h3>
                  <span className="px-2.5 py-0.5 rounded-md bg-[#DCFCE7] text-[#14532D] border border-[#86EFAC] font-mono text-xs font-bold uppercase">
                    {primaryExperience.badge}
                  </span>
                </div>
                <p className="font-display text-base font-bold text-brand-primary mt-0.5">
                  {primaryExperience.organization}
                </p>
              </div>
            </div>

            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-light border border-border font-mono text-xs font-bold text-ink tabular-nums">
              <Calendar strokeWidth={1.75} className="w-3.5 h-3.5 text-brand-primary" aria-hidden="true" />
              {primaryExperience.period}
            </span>
          </div>

          <ul className="space-y-2 text-sm sm:text-base text-ink leading-relaxed max-w-3xl">
            {primaryExperience.bullets.map((bullet) => (
              <li key={bullet} className="flex items-start gap-2.5">
                <span
                  className="mt-2 w-1.5 h-1.5 rounded-full bg-brand-primary shrink-0"
                  aria-hidden="true"
                />
                <span>{bullet}</span>
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap gap-2 pt-1 border-t border-border/70">
            {primaryExperience.highlights.map((item) => (
              <span
                key={item}
                className="px-3 py-1 rounded-md bg-light border border-border font-mono text-xs font-semibold text-ink-muted"
              >
                {item}
              </span>
            ))}
          </div>
        </article>

        {/* Secondary roles: compact 2-column grid */}
        <div
          data-visible={visible}
          className="reveal-card reveal-delay-1 space-y-4 pt-1"
        >
          <div className="flex items-center gap-3">
            <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-ink-subtle">
              {ui.experience.earlierHeading}
            </h3>
            <span className="h-px flex-1 bg-border" aria-hidden="true" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {secondaryRoles.map((item) => {
              const RoleIcon = SECONDARY_ICONS[item.icon] || Briefcase;
              return (
                <article
                  key={item.id}
                  className="industrial-card-flat p-5 flex flex-col justify-between gap-3"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-3">
                      <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-light border border-border text-brand-primary shrink-0">
                        <RoleIcon strokeWidth={1.75} className="w-4 h-4" aria-hidden="true" />
                      </span>
                      <div>
                        <h4 className="font-display text-base font-bold text-ink leading-snug">
                          {item.role}
                        </h4>
                        <p className="text-sm font-semibold text-brand-primary">
                          {item.organization}
                        </p>
                      </div>
                    </div>

                    <span className="px-2.5 py-1 rounded-md bg-light border border-border font-mono text-[11px] font-bold text-ink-subtle shrink-0 tabular-nums">
                      {item.period}
                    </span>
                  </div>

                  <p className="text-sm text-ink-muted leading-relaxed">
                    {item.summary}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
