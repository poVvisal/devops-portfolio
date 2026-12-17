import { lazy, Suspense, useState } from 'react';
import NavBar from './components/NavBar';
import Hero from './components/Hero';
import Projects from './components/Projects';
import TechStack from './components/TechStack';
import About from './components/About';
import Experience from './components/Experience';
import ContactFooter from './components/ContactFooter';
import { useLanguage } from './i18n/LanguageContext';
import { getUi } from './data/uiStrings';

const CamboLinkModal = lazy(() => import('./components/CamboLinkModal'));

export default function App() {
  const { lang } = useLanguage();
  const ui = getUi(lang);
  const [camboLinkOpen, setCamboLinkOpen] = useState(false);
  const [hasOpenedModal, setHasOpenedModal] = useState(false);

  const handleOpenCamboLink = () => {
    setHasOpenedModal(true);
    setCamboLinkOpen(true);
  };

  return (
    <div className="min-h-dvh flex flex-col">
      <a href="#main-content" className="skip-link">
        {ui.skipToMain}
      </a>

      <NavBar />

      <main id="main-content" className="flex-1">
        <Hero />
        <Projects onOpenCamboLink={handleOpenCamboLink} />
        <TechStack />
        <About />
        <Experience />
        <ContactFooter />
      </main>

      {hasOpenedModal && (
        <Suspense fallback={null}>
          <CamboLinkModal open={camboLinkOpen} onClose={() => setCamboLinkOpen(false)} />
        </Suspense>
      )}
    </div>
  );
}
