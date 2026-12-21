import { useState } from 'react';
import { Check, Copy, ExternalLink, FileText, Mail, MapPin } from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';
import { contactInfo, getSiteMeta } from '../data/portfolioData';
import { useLanguage } from '../i18n/LanguageContext';
import { getUi } from '../data/uiStrings';

export default function ContactFooter({ isProjectDetail = false, onNavigate }) {
  const { lang } = useLanguage();
  const ui = getUi(lang);
  const siteMeta = getSiteMeta(lang);
  const [copied, setCopied] = useState(false);

  const handleFooterNav = (event, href) => {
    if (!isProjectDetail || !onNavigate) return;
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) {
      return;
    }
    event.preventDefault();
    onNavigate(href);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contactInfo.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <>
      <section id="contact" className="zigzag-dark on-dark border-b border-[#1F2937]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 space-y-8">
          <div className="space-y-3 max-w-2xl">
            <span className="inline-block px-3 py-1 rounded-md bg-brand-accent text-ink font-mono text-xs font-bold uppercase tracking-wider">
              {ui.contact.kicker}
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight">
              {ui.contact.heading}
            </h2>
            <p className="text-base text-border font-medium leading-relaxed">
              {ui.contact.lead}
            </p>
          </div>

          <div className="industrial-card p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            {/* Primary email block */}
            <div className="lg:col-span-7 space-y-4">
              <div className="space-y-1">
                <p className="font-mono text-xs font-bold uppercase tracking-wider text-brand-primary">
                  {ui.contact.primaryEmail}
                </p>
                <p className="font-mono text-xl sm:text-2xl font-bold text-ink break-all">
                  {contactInfo.email}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className={`inline-flex items-center justify-center gap-2 min-w-[144px] min-h-[44px] px-4 py-2.5 rounded-md border font-mono text-xs font-bold uppercase tracking-wide transition-[transform,background-color,border-color,color] duration-150 ease-out cursor-pointer active:scale-[0.96] ${
                    copied
                      ? 'bg-[#DCFCE7] text-[#14532D] border-[#86EFAC]'
                      : 'bg-brand-accent text-ink border-[#EA580C] hover:bg-[#FB923C]'
                  }`}
                >
                  <span className="relative inline-flex w-4 h-4 shrink-0 items-center justify-center" aria-hidden="true">
                    <Copy
                      strokeWidth={2}
                      className={`w-4 h-4 absolute icon-morph ${copied ? 'icon-morph-out' : 'icon-morph-in'}`}
                    />
                    <Check
                      strokeWidth={2}
                      className={`w-4 h-4 absolute icon-morph ${copied ? 'icon-morph-in' : 'icon-morph-out'}`}
                    />
                  </span>
                  <span>{copied ? ui.contact.copied : ui.contact.copyEmail}</span>
                </button>

                <a
                  href={`mailto:${contactInfo.email}`}
                  className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2.5 rounded-md bg-brand-primary text-white border border-brand-primary font-mono text-xs font-bold uppercase tracking-wide hover:bg-brand-primary-hover hover:border-brand-primary-hover active:scale-[0.96] transition-[transform,background-color,border-color] duration-150 ease-out"
                >
                  <Mail strokeWidth={2} className="w-4 h-4" aria-hidden="true" />
                  {ui.contact.openMail}
                </a>
                <span className="sr-only" aria-live="polite">
                  {copied ? ui.contact.copiedSr : ''}
                </span>
              </div>

              <p className="inline-flex items-center gap-2 text-sm font-medium text-ink-muted pt-1">
                <MapPin strokeWidth={1.75} className="w-4 h-4 text-brand-primary shrink-0" aria-hidden="true" />
                {contactInfo.location[lang] || contactInfo.location.en}
              </p>
            </div>

            {/* Direct links */}
            <div className="lg:col-span-5 space-y-2.5">
              <a
                href={contactInfo.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-3 min-h-[44px] px-4 py-3 rounded-lg bg-light border border-border hover:border-brand-primary hover:bg-white active:scale-[0.96] transition-[transform,background-color,border-color] duration-150 ease-out"
              >
                <span className="inline-flex items-center gap-2.5 font-display font-bold text-ink">
                  <GitHubIcon className="w-4 h-4" />
                  GitHub
                </span>
                <span className="inline-flex items-center gap-1 font-mono text-xs font-bold text-ink-muted group-hover:text-brand-primary">
                  @{contactInfo.githubUsername}
                  <ExternalLink
                    strokeWidth={2}
                    className="w-3.5 h-3.5 arrow-nudge-ne"
                    aria-hidden="true"
                  />
                </span>
              </a>

              <a
                href={contactInfo.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-3 min-h-[44px] px-4 py-3 rounded-lg bg-light border border-border hover:border-brand-primary hover:bg-white active:scale-[0.96] transition-[transform,background-color,border-color] duration-150 ease-out"
              >
                <span className="inline-flex items-center gap-2.5 font-display font-bold text-ink">
                  <LinkedInIcon className="w-4 h-4" />
                  LinkedIn
                </span>
                <span className="inline-flex items-center gap-1 font-mono text-xs font-bold text-ink-muted group-hover:text-brand-primary">
                  visal-pov
                  <ExternalLink
                    strokeWidth={2}
                    className="w-3.5 h-3.5 arrow-nudge-ne"
                    aria-hidden="true"
                  />
                </span>
              </a>

              <a
                href={contactInfo.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-3 min-h-[44px] px-4 py-3 rounded-lg bg-light border border-border hover:border-brand-primary hover:bg-white active:scale-[0.96] transition-[transform,background-color,border-color] duration-150 ease-out"
              >
                <span className="inline-flex items-center gap-2.5 font-display font-bold text-ink">
                  <FileText strokeWidth={2} className="w-4 h-4 text-brand-primary" aria-hidden="true" />
                  {ui.contact.resumePdf}
                </span>
                <span className="inline-flex items-center gap-1 font-mono text-xs font-bold text-ink-muted group-hover:text-brand-primary">
                  /resume.pdf
                  <ExternalLink
                    strokeWidth={2}
                    className="w-3.5 h-3.5 arrow-nudge-ne"
                    aria-hidden="true"
                  />
                </span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-[#0B1120] text-light border-t border-[#1F2937]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <p className="font-display text-base font-bold text-white">
              {siteMeta.name}
            </p>
            <p className="font-mono text-xs text-[#9CA3AF]">
              {ui.contact.copyright}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 font-mono text-xs font-semibold">
            <a
              href={isProjectDetail ? '/#systems' : '#systems'}
              onClick={(e) => handleFooterNav(e, '/#systems')}
              className="text-border hover:text-brand-accent transition-colors"
            >
              {ui.nav.systems}
            </a>
            <a
              href={isProjectDetail ? '/#stack' : '#stack'}
              onClick={(e) => handleFooterNav(e, '/#stack')}
              className="text-border hover:text-brand-accent transition-colors"
            >
              {ui.nav.stack}
            </a>
            <a
              href={isProjectDetail ? '/#about' : '#about'}
              onClick={(e) => handleFooterNav(e, '/#about')}
              className="text-border hover:text-brand-accent transition-colors"
            >
              {ui.nav.about}
            </a>
            <a
              href={isProjectDetail ? '/#experience' : '#experience'}
              onClick={(e) => handleFooterNav(e, '/#experience')}
              className="text-border hover:text-brand-accent transition-colors"
            >
              {ui.nav.experience}
            </a>
            <a
              href={isProjectDetail ? '/' : '#top'}
              onClick={(e) => handleFooterNav(e, '/')}
              className="text-brand-accent hover:text-white transition-colors"
            >
              {ui.contact.top}
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
