import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { PageId } from './types/greenland';
import { SiteChrome } from './components/SiteChrome';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ActionsPage } from './pages/ActionsPage';
import { SchoolsPage } from './pages/SchoolsPage';
import { GalleryPage } from './pages/GalleryPage';
import { ContactPage } from './pages/ContactPage';

const PAGE_TITLES: Record<PageId, string> = {
  accueil: 'Fondation Green Hand coop CA – Solidarité et éducation',
  'a-propos': 'À propos de Fondation Green Hand coop CA – Mission, vision et valeurs',
  actions: 'Nos actions caritatives – Fondation Green Hand coop CA',
  ecoles: 'Écoles et orphelinat – Fondation Green Hand coop CA',
  galerie: 'Galerie photographique – Fondation Green Hand coop CA',
  contact: 'Contact – Fondation Green Hand coop CA',
};

function parseHashToPage(hash: string): PageId {
  const cleaned = hash.replace(/^#\/?/, '').trim() as PageId;
  if (cleaned in PAGE_TITLES) {
    return cleaned;
  }
  return 'accueil';
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageId>(() =>
    parseHashToPage(window.location.hash)
  );

  useEffect(() => {
    const handleHashChange = () => {
      setCurrentPage(parseHashToPage(window.location.hash));
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useEffect(() => {
    document.title = PAGE_TITLES[currentPage];
  }, [currentPage]);

  const handleNavigate = (page: PageId) => {
    setCurrentPage(page);
    window.location.hash = page === 'accueil' ? '#accueil' : `#${page}`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <SiteChrome currentPage={currentPage} onNavigate={handleNavigate}>
      <AnimatePresence mode="wait">
        <motion.div
          key={currentPage}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
        >
          {currentPage === 'accueil' && <HomePage onNavigate={handleNavigate} />}
          {currentPage === 'a-propos' && <AboutPage onNavigate={handleNavigate} />}
          {currentPage === 'actions' && <ActionsPage onNavigate={handleNavigate} />}
          {currentPage === 'ecoles' && <SchoolsPage onNavigate={handleNavigate} />}
          {currentPage === 'galerie' && <GalleryPage onNavigate={handleNavigate} />}
          {currentPage === 'contact' && <ContactPage onNavigate={handleNavigate} />}
        </motion.div>
      </AnimatePresence>
    </SiteChrome>
  );
}
