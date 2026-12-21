import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react';
import NavBar from './components/NavBar';
import Hero from './components/Hero';
import Projects from './components/Projects';
import TechStack from './components/TechStack';
import About from './components/About';
import Experience from './components/Experience';
import ContactFooter from './components/ContactFooter';
import ProjectDetailPage from './components/ProjectDetailPage';
import { useLanguage } from './i18n/LanguageContext';
import { getUi } from './data/uiStrings';

const CamboLinkModal = lazy(() => import('./components/CamboLinkModal'));

function parseProjectSlug(pathname) {
  const match = pathname.match(/^\/projects\/([^/]+)\/?$/);
  return match ? decodeURIComponent(match[1]) : null;
}

export default function App() {
  const { lang } = useLanguage();
  const ui = getUi(lang);
  const [pathname, setPathname] = useState(() => window.location.pathname);
  const pendingHashRef = useRef('');
  const [camboLinkOpen, setCamboLinkOpen] = useState(false);
  const [hasOpenedModal, setHasOpenedModal] = useState(false);

  const projectSlug = parseProjectSlug(pathname);

  useEffect(() => {
    const onPopState = () => {
      pendingHashRef.current = window.location.hash || '';
      setPathname(window.location.pathname);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    if (projectSlug || !pendingHashRef.current) return;
    const id = pendingHashRef.current.replace(/^#/, '');
    pendingHashRef.current = '';
    if (id === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  }, [projectSlug, pathname]);

  const handleNavigate = useCallback((to) => {
    const url = new URL(to, window.location.origin);
    const nextPathname = url.pathname;
    const nextHash = url.hash;
    const nextFull = `${nextPathname}${nextHash}`;
    const samePath = window.location.pathname === nextPathname;

    if (`${window.location.pathname}${window.location.hash}` !== nextFull) {
      window.history.pushState({}, '', nextFull);
    }

    if (nextHash) {
      if (samePath && !parseProjectSlug(nextPathname)) {
        const id = nextHash.replace(/^#/, '');
        if (id === 'top') {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        } else {
          document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
        }
      } else {
        pendingHashRef.current = nextHash;
      }
    } else {
      pendingHashRef.current = '';
      window.scrollTo({ top: 0, behavior: 'auto' });
    }

    setPathname(nextPathname);
  }, []);

  const handleOpenCamboLink = () => {
    setHasOpenedModal(true);
    setCamboLinkOpen(true);
  };

  return (
    <div className="min-h-dvh flex flex-col">
      <a href="#main-content" className="skip-link">
        {ui.skipToMain}
      </a>

      <NavBar isProjectDetail={Boolean(projectSlug)} onNavigate={handleNavigate} />

      <main id="main-content" className="flex-1">
        {projectSlug ? (
          <ProjectDetailPage slug={projectSlug} onNavigate={handleNavigate} />
        ) : (
          <>
            <Hero />
            <Projects onOpenCamboLink={handleOpenCamboLink} onNavigate={handleNavigate} />
            <TechStack />
            <About />
            <Experience />
          </>
        )}
        <ContactFooter isProjectDetail={Boolean(projectSlug)} onNavigate={handleNavigate} />
      </main>

      {hasOpenedModal && (
        <Suspense fallback={null}>
          <CamboLinkModal open={camboLinkOpen} onClose={() => setCamboLinkOpen(false)} />
        </Suspense>
      )}
    </div>
  );
}
