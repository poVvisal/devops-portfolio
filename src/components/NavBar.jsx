import { useEffect, useState } from 'react';
import { FileText, Menu, X } from 'lucide-react';
import { contactInfo, siteMeta } from '../data/portfolioData';

const NAV_ITEMS = [
  { id: 'systems', label: 'Systems', href: '#systems' },
  { id: 'stack', label: 'Stack', href: '#stack' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'experience', label: 'Experience', href: '#experience' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export default function NavBar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState('');

  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return undefined;
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(Boolean);
    if (sections.length === 0) return undefined;

    const visibleRatios = new Map();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          visibleRatios.set(entry.target.id, entry.isIntersecting ? entry.intersectionRatio : 0);
        }

        let bestId = '';
        let bestRatio = 0;
        for (const item of NAV_ITEMS) {
          const ratio = visibleRatios.get(item.id) || 0;
          if (ratio > bestRatio) {
            bestRatio = ratio;
            bestId = item.id;
          }
        }
        setActiveId(bestId);
      },
      { rootMargin: '-20% 0px -45% 0px', threshold: [0, 0.15, 0.35, 0.6] },
    );

    for (const section of sections) observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-border">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        <a
          href="#top"
          className="inline-flex items-center gap-3 group"
          aria-label="Pov Visal home"
        >
          <span className="inline-flex items-center justify-center px-2.5 py-1 rounded-md bg-brand-primary text-white font-mono text-xs font-bold tracking-wider shadow-xs group-hover:bg-brand-primary-hover group-active:scale-[0.96] transition-[transform,background-color] duration-150 ease-[var(--ease-out)]">
            {siteMeta.brandCode}
          </span>
          <span className="font-mono text-sm font-semibold text-ink tracking-tight">
            pov.visal<span className="text-brand-primary">/devops</span>
          </span>
        </a>

        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-1.5">
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.href}
                href={item.href}
                aria-current={isActive ? 'location' : undefined}
                className={`relative inline-flex items-center min-h-[40px] px-3 rounded-md text-sm font-semibold transition-colors ${
                  isActive
                    ? 'text-brand-primary bg-[#FFF7ED]'
                    : 'text-ink-muted hover:text-ink hover:bg-light'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute left-3 right-3 bottom-1 h-[2px] rounded-full bg-brand-primary transition-[opacity,transform] duration-200 ease-[var(--ease-out)] ${
                    isActive ? 'opacity-100 scale-x-100' : 'opacity-0 scale-x-50'
                  }`}
                />
              </a>
            );
          })}
          <a
            href={contactInfo.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="ml-2 inline-flex items-center gap-2 min-h-[40px] px-4 py-2 rounded-md bg-dark text-white border border-dark font-mono text-xs font-bold uppercase tracking-wider hover:bg-brand-primary hover:border-brand-primary active:scale-[0.96] transition-[transform,background-color,border-color] duration-150 ease-[var(--ease-out)]"
          >
            <FileText strokeWidth={2} className="w-4 h-4" aria-hidden="true" />
            Resume PDF
          </a>
        </nav>

        <div className="flex items-center gap-2 md:hidden">
          <a
            href={contactInfo.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 min-h-[44px] px-3 rounded-md bg-dark text-white font-mono text-xs font-bold uppercase active:scale-[0.96] transition-[transform,background-color] duration-150 ease-[var(--ease-out)]"
          >
            <FileText strokeWidth={2} className="w-3.5 h-3.5" aria-hidden="true" />
            Resume
          </a>
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            className="inline-flex items-center justify-center w-11 h-11 rounded-md bg-light text-ink border border-border hover:border-dark active:scale-[0.96] transition-[transform,background-color,border-color] duration-150 ease-[var(--ease-out)] cursor-pointer"
          >
            <span className="relative inline-flex w-5 h-5 items-center justify-center" aria-hidden="true">
              <Menu
                className={`w-5 h-5 absolute icon-morph ${menuOpen ? 'icon-morph-out' : 'icon-morph-in'}`}
              />
              <X
                className={`w-5 h-5 absolute icon-morph ${menuOpen ? 'icon-morph-in' : 'icon-morph-out'}`}
              />
            </span>
          </button>
        </div>
      </div>

      <div
        id="mobile-nav-drawer"
        aria-hidden={!menuOpen}
        className={`md:hidden grid transition-[grid-template-rows,opacity] duration-200 ease-[var(--ease-out)] ${
          menuOpen ? 'grid-rows-[1fr] opacity-100 border-t border-border' : 'grid-rows-[0fr] opacity-0 pointer-events-none'
        }`}
      >
        <div className="overflow-hidden">
          <nav
            aria-label="Mobile navigation"
            className={`bg-light px-4 py-4 space-y-2 transition-transform duration-200 ease-[var(--ease-out)] ${
              menuOpen ? 'translate-y-0' : '-translate-y-1.5'
            }`}
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? 'location' : undefined}
                  tabIndex={menuOpen ? 0 : -1}
                  onClick={() => setMenuOpen(false)}
                  className={`flex items-center justify-between min-h-[44px] px-3.5 rounded-md text-base font-semibold border active:scale-[0.96] transition-[transform,border-color,color,background-color] duration-150 ease-[var(--ease-out)] ${
                    isActive
                      ? 'bg-[#FFF7ED] text-brand-primary border-[#FDBA74]'
                      : 'bg-white text-ink border-border hover:border-brand-primary hover:text-brand-primary'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span className="w-2 h-2 rounded-full bg-brand-primary" aria-hidden="true" />
                  )}
                </a>
              );
            })}
          </nav>
        </div>
      </div>
    </header>
  );
}
