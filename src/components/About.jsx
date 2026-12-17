import { Award, BookOpen, ExternalLink, GraduationCap } from 'lucide-react';
import { getAboutProfile, getAdditionalCoursework, awsAcademyBadges } from '../data/portfolioData';
import { useLanguage } from '../i18n/LanguageContext';
import { getUi } from '../data/uiStrings';
import ImageWithSkeleton from './ImageWithSkeleton';
import { useInViewOnce } from '../hooks/useInViewOnce';

export default function About() {
  const { lang } = useLanguage();
  const ui = getUi(lang);
  const aboutProfile = getAboutProfile(lang);
  const additionalCoursework = getAdditionalCoursework(lang);
  const [gridRef, visible] = useInViewOnce();

  return (
    <section id="about" className="zigzag-dark on-dark border-b border-[#1F2937]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 space-y-8">
        <div className="space-y-3 max-w-2xl">
          <span className="inline-block px-3 py-1 rounded-md bg-brand-accent text-ink font-mono text-xs font-bold uppercase tracking-wider">
            {ui.about.kicker}
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight">
            {ui.about.heading}
          </h2>
          <p className="text-base text-border font-medium leading-relaxed">
            {ui.about.lead}
          </p>
        </div>

        <div ref={gridRef} className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Bio & Education */}
          <div className="lg:col-span-6 space-y-6">
            <div className="industrial-card reveal-card p-6 space-y-4" data-visible={visible}>
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-border">
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-brand-primary">
                  {ui.about.profileLabel}
                </span>
                <span className="px-2.5 py-0.5 rounded-md bg-light border border-border font-mono text-xs font-bold text-ink">
                  {ui.about.classBadge}
                </span>
              </div>
              {aboutProfile.paragraphs.map((paragraph) => (
                <p key={paragraph} className="text-sm sm:text-base text-ink leading-relaxed">
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="industrial-card reveal-card reveal-delay-1 p-6 space-y-4" data-visible={visible}>
              <div className="flex items-start gap-3">
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-dark text-brand-accent shrink-0">
                  <GraduationCap strokeWidth={2} className="w-5 h-5" aria-hidden="true" />
                </span>
                <div className="space-y-1">
                  <p className="font-mono text-xs font-bold uppercase text-ink-subtle">
                    {ui.about.eduLabel} · {aboutProfile.education.graduation}
                  </p>
                  <h3 className="font-display text-xl font-bold text-ink">
                    {aboutProfile.education.institution}
                  </h3>
                  <p className="text-sm font-semibold text-ink-muted">
                    {aboutProfile.education.degree}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 pt-2">
                {aboutProfile.education.coursework.map((course) => (
                  <span
                    key={course}
                    className="px-2.5 py-1 rounded-md bg-light border border-border font-mono text-xs font-semibold text-ink"
                  >
                    {course}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Credly badges & Coursework */}
          <div className="lg:col-span-6 space-y-6">
            <div className="industrial-card reveal-card reveal-delay-2 p-6 space-y-4" data-visible={visible}>
              <div className="flex items-start gap-3">
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-dark text-brand-accent shrink-0">
                  <Award strokeWidth={2} className="w-5 h-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-mono text-xs font-bold uppercase text-brand-primary">
                    {ui.about.credlyLabel}
                  </p>
                  <h3 className="font-display text-xl font-bold text-ink">
                    {ui.about.credlyHeading}
                  </h3>
                  <p className="text-xs sm:text-sm text-ink-muted mt-1">
                    {ui.about.credlySub}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-1">
                {awsAcademyBadges.map((badge) => {
                  const content = (
                    <>
                      <ImageWithSkeleton
                        src={badge.imgSrc}
                        alt={`AWS Academy ${badge.name} badge`}
                        wrapperClassName="w-16 h-16 rounded-md outline outline-1 outline-[oklch(0_0_0/0.1)]"
                        imgClassName="w-16 h-16 object-contain"
                        skeletonTone="light"
                      />
                      <span className="font-display text-sm font-bold text-ink">
                        {badge.name}
                      </span>
                      {badge.url ? (
                        <span className="inline-flex items-center gap-1 font-mono text-xs font-bold text-brand-primary group-hover:text-ink">
                          {ui.about.verify}
                          <ExternalLink
                            strokeWidth={2}
                            className="w-3 h-3 arrow-nudge-ne"
                            aria-hidden="true"
                          />
                        </span>
                      ) : badge.issued ? (
                        <span className="font-mono text-xs font-semibold text-ink-subtle">
                          {badge.issued}
                        </span>
                      ) : null}
                    </>
                  );

                  return badge.url ? (
                    <a
                      key={badge.name}
                      href={badge.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group p-3.5 rounded-lg bg-light border border-border hover:border-brand-primary hover:bg-white active:scale-[0.96] transition-[transform,background-color,border-color] duration-150 ease-[var(--ease-out)] flex flex-col items-center text-center gap-2.5"
                    >
                      {content}
                    </a>
                  ) : (
                    <div
                      key={badge.name}
                      className="p-3.5 rounded-lg bg-light border border-border flex flex-col items-center text-center gap-2.5"
                    >
                      {content}
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="industrial-card reveal-card reveal-delay-3 p-6 space-y-3" data-visible={visible}>
              <div className="flex items-center gap-2">
                <BookOpen strokeWidth={1.75} className="w-4 h-4 text-brand-primary" aria-hidden="true" />
                <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-ink">
                  {ui.about.extraHeading}
                </h3>
              </div>

              <ul className="divide-y divide-border">
                {additionalCoursework.map((item) => (
                  <li key={item.id} className="py-2.5 flex flex-wrap items-center justify-between gap-2">
                    <span className="text-sm font-semibold text-ink">{item.label}</span>
                    <span className="font-mono text-xs font-semibold text-ink-subtle tabular-nums">{item.meta}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
