import { useEffect, useState } from 'react';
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
  accueil: 'GREENLAND – Œuvres caritatives, solidarité et éducation',
  'a-propos': 'À propos de GREENLAND – Mission, vision et valeurs',
  actions: 'Nos actions caritatives – GREENLAND',
  ecoles: 'Nos écoles – GREENLAND',
  realisations: 'Nos réalisations – GREENLAND',
  galerie: 'Galerie photographique – GREENLAND',
  contact: 'Contact – GREENLAND',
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
      {currentPage === 'accueil' && <HomePage onNavigate={handleNavigate} />}
      {currentPage === 'a-propos' && <AboutPage onNavigate={handleNavigate} />}
      {currentPage === 'actions' && <ActionsPage onNavigate={handleNavigate} />}
      {currentPage === 'ecoles' && <SchoolsPage onNavigate={handleNavigate} />}
      {currentPage === 'realisations' && <RealizationsPage onNavigate={handleNavigate} />}
      {currentPage === 'galerie' && <GalleryPage onNavigate={handleNavigate} />}
      {currentPage === 'contact' && <ContactPage onNavigate={handleNavigate} />}
    </SiteChrome>
  );
}
