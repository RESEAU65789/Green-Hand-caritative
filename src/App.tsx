import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { PageId } from './types/greenland';
import { SiteChrome } from './components/SiteChrome';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ActionsPage } from './pages/ActionsPage';
import { SchoolsPage } from './pages/SchoolsPage';
import { RealizationsPage } from './pages/RealizationsPage';
import { GalleryPage } from './pages/GalleryPage';
import { ContactPage } from './pages/ContactPage';

const PAGE_TITLES: Record<PageId, string> = {
  accueil: 'Green Hand Œuvre Caritative – Solidarité et éducation',
  'a-propos': 'À propos de Green Hand Œuvre Caritative – Mission, vision et valeurs',
  actions: 'Nos actions caritatives – Green Hand Œuvre Caritative',
  ecoles: 'Nos écoles – Green Hand Œuvre Caritative',
  realisations: 'Nos réalisations – Green Hand Œuvre Caritative',
  galerie: 'Galerie photographique – Green Hand Œuvre Caritative',
  contact: 'Contact – Green Hand Œuvre Caritative',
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
          {currentPage === 'realisations' && <RealizationsPage onNavigate={handleNavigate} />}
          {currentPage === 'galerie' && <GalleryPage onNavigate={handleNavigate} />}
          {currentPage === 'contact' && <ContactPage onNavigate={handleNavigate} />}
        </motion.div>
      </AnimatePresence>
    </SiteChrome>
  );
}
