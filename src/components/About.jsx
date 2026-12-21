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

        <div ref={gridRef} className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left column: Profile, Education, and Additional Coursework */}
          <div className="lg:col-span-6 flex flex-col gap-5">
            <div className="industrial-card reveal-card p-6 space-y-3" data-visible={visible}>
              <p className="font-mono text-xs font-bold uppercase tracking-wider text-brand-primary pb-2.5 border-b border-border/80">
                {ui.about.profileLabel}
              </p>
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

              <div className="flex flex-wrap gap-2 pt-1">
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

            <div className="industrial-card reveal-card reveal-delay-2 p-6 space-y-3 flex-1" data-visible={visible}>
              <div className="flex items-center gap-2">
                <BookOpen strokeWidth={1.75} className="w-4 h-4 text-brand-primary" aria-hidden="true" />
                <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-ink">
                  {ui.about.extraHeading}
                </h3>
              </div>

              <ul className="divide-y divide-border/80">
                {additionalCoursework.map((item) => (
                  <li key={item.id} className="py-2.5 first:pt-1 last:pb-0 flex flex-wrap items-center justify-between gap-2">
                    <span className="text-sm font-semibold text-ink">{item.label}</span>
                    <span className="font-mono text-xs font-semibold text-ink-subtle tabular-nums">{item.meta}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right column: AWS Academy lab badges (2x3 grid stretching cleanly to match left column) */}
          <div className="lg:col-span-6 flex">
            <div
              className="industrial-card reveal-card reveal-delay-2 p-6 flex flex-col gap-5 w-full"
              data-visible={visible}
            >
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
                  <p className="text-xs sm:text-sm text-ink-muted mt-0.5">
                    {ui.about.credlySub}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3.5 flex-1 content-between">
                {awsAcademyBadges.map((badge) => (
                  <a
                    key={badge.name}
                    href={badge.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${badge.name} — ${ui.about.verify} on Credly`}
                    className="group relative p-4 rounded-xl bg-light/75 border border-border/60 hover:bg-white hover:border-brand-primary/60 hover:shadow-xs active:scale-[0.97] transition-[transform,background-color,border-color,box-shadow] duration-150 ease-[var(--ease-out)] flex flex-col items-center justify-center text-center gap-2.5"
                  >
                    <ExternalLink
                      strokeWidth={2}
                      className="w-3.5 h-3.5 absolute top-3 right-3 text-ink-subtle/45 group-hover:text-brand-primary arrow-nudge-ne transition-colors"
                      aria-hidden="true"
                    />
                    <ImageWithSkeleton
                      src={badge.imgSrc}
                      alt={`AWS Academy ${badge.name} badge`}
                      wrapperClassName="w-[84px] h-[84px]"
                      imgClassName="w-[84px] h-[84px] object-contain transition-transform duration-200 ease-[var(--ease-out)] group-hover:scale-[1.04]"
                      skeletonTone="light"
                    />
                    <span className="font-display text-sm font-bold text-ink group-hover:text-brand-primary transition-colors leading-snug">
                      {badge.name}
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
