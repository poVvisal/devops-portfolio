import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, ExternalLink, X } from 'lucide-react';
import { getCamboLinkCaseStudy } from '../data/cambolink';
import ImageWithSkeleton from './ImageWithSkeleton';
import { useLanguage } from '../i18n/LanguageContext';
import { getUi } from '../data/uiStrings';

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])';

export default function CamboLinkModal({ open, onClose }) {
  const { lang } = useLanguage();
  const ui = getUi(lang);
  const camboLinkCaseStudy = getCamboLinkCaseStudy(lang);
  const [screenIndex, setScreenIndex] = useState(0);
  const dialogRef = useRef(null);
  const closeButtonRef = useRef(null);
  const previousFocusRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;

    previousFocusRef.current = document.activeElement;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusRaf = window.requestAnimationFrame(() => {
      closeButtonRef.current?.focus();
    });

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
        return;
      }

      if (event.key === 'Tab' && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll(FOCUSABLE_SELECTOR);
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.cancelAnimationFrame(focusRaf);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
      const opener = previousFocusRef.current;
      if (opener && typeof opener.focus === 'function') {
        opener.focus();
      }
    };
  }, [open, onClose]);

  const screens = camboLinkCaseStudy.screens;
  const activeScreen = screens[screenIndex];

  const prevScreen = () => setScreenIndex((idx) => (idx - 1 + screens.length) % screens.length);
  const nextScreen = () => setScreenIndex((idx) => (idx + 1) % screens.length);

  return (
    <div
      aria-hidden={!open}
      inert={!open || undefined}
      className={`fixed inset-0 z-50 bg-dark/75 backdrop-blur-[2px] p-3 sm:p-6 overflow-y-auto flex items-start justify-center transition-[opacity,visibility] duration-250 ease-[var(--ease-out)] ${
        open ? 'opacity-100 visible' : 'opacity-0 invisible pointer-events-none'
      }`}
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal={open ? 'true' : undefined}
        aria-labelledby="cambolink-modal-title"
        className={`w-full max-w-4xl rounded-xl bg-light border border-border shadow-2xl my-4 overflow-hidden transition-[transform,opacity] ease-[var(--ease-out)] ${
          open
            ? 'duration-250 opacity-100 translate-y-0 scale-100'
            : 'duration-180 opacity-0 translate-y-2 scale-[0.96]'
        }`}
      >
        {/* Header */}
        <div className="p-4 sm:p-6 bg-white border-b border-border flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1">
            <span className="inline-block px-2 py-0.5 rounded-md bg-[#FFF7ED] text-[#9A3412] border border-[#FDBA74] font-mono text-xs font-bold uppercase">
              {ui.modal.badge}
            </span>
            <h2
              id="cambolink-modal-title"
              className="font-display text-2xl sm:text-3xl font-bold text-ink"
            >
              {camboLinkCaseStudy.title}
            </h2>
            <p className="text-sm text-ink-muted max-w-2xl">
              {camboLinkCaseStudy.shortSummary}
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <a
              href={camboLinkCaseStudy.figmaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1.5 min-h-[44px] px-3.5 py-2 rounded-md bg-light text-ink border border-border font-mono text-xs font-bold uppercase hover:border-dark hover:bg-white active:scale-[0.96] transition-[transform,background-color,border-color] duration-150 ease-out"
            >
              Figma
              <ExternalLink
                strokeWidth={2}
                className="w-3.5 h-3.5 arrow-nudge-ne"
                aria-hidden="true"
              />
            </a>
            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label={ui.modal.closeAria}
              className="inline-flex items-center gap-1 min-h-[44px] px-3.5 py-2 rounded-md bg-dark text-white border border-dark font-mono text-xs font-bold uppercase hover:bg-brand-primary hover:border-brand-primary active:scale-[0.96] transition-[transform,background-color,border-color] duration-150 ease-out cursor-pointer"
            >
              <X strokeWidth={2} className="w-4 h-4" aria-hidden="true" />
              ESC
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="p-4 sm:p-6 space-y-6">
          {/* Metrics */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            {camboLinkCaseStudy.metrics.map((metric) => (
              <div key={metric.label} className="rounded-lg bg-white border border-border p-3">
                <p className="font-mono text-[11px] font-bold uppercase text-ink-subtle">
                  {metric.label}
                </p>
                <p className="mt-1 font-display text-base font-bold text-ink">
                  {metric.value}
                </p>
              </div>
            ))}
          </div>

          {/* Screen gallery */}
          <div className="rounded-lg bg-white border border-border p-4 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="font-mono text-xs font-bold uppercase text-brand-primary tabular-nums">
                {ui.modal.screensHeading} ({String(screenIndex + 1).padStart(2, '0')} / {String(screens.length).padStart(2, '0')})
              </p>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={prevScreen}
                  aria-label={ui.modal.prevScreen}
                  className="inline-flex items-center justify-center w-11 h-11 rounded-md bg-light border border-border hover:border-dark hover:bg-white active:scale-[0.96] transition-[transform,background-color,border-color] duration-150 ease-out cursor-pointer"
                >
                  <ChevronLeft strokeWidth={2} className="w-4 h-4 -translate-x-[0.5px]" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={nextScreen}
                  aria-label={ui.modal.nextScreen}
                  className="inline-flex items-center justify-center w-11 h-11 rounded-md bg-light border border-border hover:border-dark hover:bg-white active:scale-[0.96] transition-[transform,background-color,border-color] duration-150 ease-out cursor-pointer"
                >
                  <ChevronRight strokeWidth={2} className="w-4 h-4 translate-x-[0.5px]" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="rounded-lg bg-dark p-4 flex items-center justify-center min-h-[320px] sm:min-h-[452px]">
              <ImageWithSkeleton
                src={activeScreen.src}
                alt={activeScreen.title}
                skeletonTone="dark"
                wrapperClassName="w-full max-w-[340px] h-[420px] rounded-md flex items-center justify-center"
                imgClassName="max-h-[420px] w-auto object-contain rounded-sm outline outline-1 outline-[oklch(1_0_0/0.12)]"
              />
            </div>

            <div className="space-y-1">
              <p className="font-display text-base font-bold text-ink">
                {activeScreen.title}
              </p>
              <p className="text-sm text-ink-muted">{activeScreen.caption}</p>
            </div>

            <div className="flex flex-wrap gap-2">
              {screens.map((scr, idx) => (
                <button
                  key={scr.id}
                  type="button"
                  onClick={() => setScreenIndex(idx)}
                  className={`min-h-[40px] px-3 py-1.5 rounded-md border font-mono text-xs font-bold tabular-nums active:scale-[0.96] transition-[transform,background-color,border-color,color] duration-150 ease-out cursor-pointer ${
                    idx === screenIndex
                      ? 'bg-brand-primary text-white border-brand-primary'
                      : 'bg-light text-ink border-border hover:border-dark hover:bg-white'
                  }`}
                >
                  {String(idx + 1).padStart(2, '0')} · {scr.title}
                </button>
              ))}
            </div>
          </div>

          {/* Walkthrough sections */}
          <div className="space-y-4">
            {camboLinkCaseStudy.sections.map((section) => (
              <div key={section.step} className="rounded-lg bg-white border border-border p-4 sm:p-5 space-y-2.5">
                <div className="flex items-center gap-2.5">
                  <span className="px-2 py-0.5 rounded-md bg-dark text-white font-mono text-xs font-bold tabular-nums">
                    {section.step}
                  </span>
                  <h3 className="font-display text-lg font-bold text-ink">
                    {section.heading}
                  </h3>
                </div>
                <p className="text-sm text-ink-muted leading-relaxed">{section.body}</p>
                <ul className="list-disc pl-5 space-y-1.5 text-sm text-ink">
                  {section.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
