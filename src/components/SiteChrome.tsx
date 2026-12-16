import { ReactNode, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { PageId } from '../types/greenland';
import { SITE_IDENTITY } from '../data/greenlandContent';

interface SiteChromeProps {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
  children: ReactNode;
}

const HEADER_LINKS: { id: PageId; label: string }[] = [
  { id: 'a-propos', label: 'À propos' },
  { id: 'actions', label: 'Actions' },
  { id: 'ecoles', label: 'Écoles' },
  { id: 'realisations', label: 'Réalisations' },
  { id: 'galerie', label: 'Galerie' },
];

const FULL_NAV_LINKS: { id: PageId; label: string }[] = [
  { id: 'accueil', label: 'Accueil' },
  { id: 'a-propos', label: 'À propos de GREENLAND' },
  { id: 'actions', label: 'Nos actions caritatives' },
  { id: 'ecoles', label: 'Nos écoles' },
  { id: 'realisations', label: 'Nos réalisations' },
  { id: 'galerie', label: 'Galerie' },
  { id: 'contact', label: 'Contact' },
];

export function SiteChrome({ currentPage, onNavigate, children }: SiteChromeProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleSelectPage = (page: PageId) => {
    setMobileMenuOpen(false);
    onNavigate(page);
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#FDFBF7] text-[#1A1816]">
      {/* Strict 3-zone Top Bar Contract */}
      <header className="sticky top-0 z-40 border-b border-[#E5DDD0] bg-[#FDFBF7]/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-6">
          {/* Zone 1: Brand wordmark */}
          <a
            href="#accueil"
            onClick={(e) => {
              e.preventDefault();
              handleSelectPage('accueil');
            }}
            aria-label="GREENLAND — Retour à l'accueil"
            className="font-serif text-2xl font-semibold tracking-tight text-[#0F4C29] whitespace-nowrap shrink-0 transition-colors hover:text-[#166534]"
          >
            {SITE_IDENTITY.brandName}
          </a>

          {/* Zone 2: 5 concise single-line nav links */}
          <nav
            aria-label="Navigation principale"
            className="hidden lg:flex items-center gap-6"
          >
            {HEADER_LINKS.map((link) => {
              const isActive = currentPage === link.id;
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleSelectPage(link.id);
                  }}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                    isActive
                      ? 'text-[#0F4C29]'
                      : 'text-[#5C564E] hover:text-[#1A1816]'
                  }`}
                >
                  {link.label}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 -bottom-0.5 h-[2px] bg-[#0F4C29] transition-opacity duration-150 ${
                      isActive ? 'opacity-100' : 'opacity-0'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Zone 3: 1 primary action + mobile menu toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => handleSelectPage('contact')}
              className={`hidden lg:inline-flex items-center justify-center rounded-md px-4 py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                currentPage === 'contact'
                  ? 'bg-[#1A1816] text-[#FDFBF7]'
                  : 'bg-[#0F4C29] text-[#FDFBF7] hover:bg-[#166534]'
              }`}
            >
              Contact
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation"
              aria-label={mobileMenuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-md border border-[#E5DDD0] bg-[#FDFBF7] text-[#1A1816] lg:hidden"
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <nav
            id="mobile-navigation"
            aria-label="Menu mobile"
            className="border-t border-[#E5DDD0] bg-[#FDFBF7] px-6 py-4 lg:hidden"
          >
            <ul className="flex flex-col divide-y divide-[#E5DDD0]">
              {FULL_NAV_LINKS.map((item) => {
                const isActive = currentPage === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        handleSelectPage(item.id);
                      }}
                      aria-current={isActive ? 'page' : undefined}
                      className={`flex min-h-[44px] items-center justify-between py-2 text-base font-medium transition-colors ${
                        isActive ? 'text-[#0F4C29]' : 'text-[#1A1816]'
                      }`}
                    >
                      <span>{item.label}</span>
                      {isActive && (
                        <span className="text-xs font-normal text-[#0F4C29]">Actif</span>
                      )}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>
        )}
      </header>

      <main className="flex-1">{children}</main>

      <footer className="border-t border-[#E5DDD0] bg-[#F6F0E6]">
        <div className="mx-auto max-w-6xl px-6 py-14">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
            <div className="space-y-3 md:col-span-5">
              <p className="font-serif text-2xl font-semibold text-[#0F4C29]">
                {SITE_IDENTITY.brandName}
              </p>
              <p className="max-w-sm text-sm leading-relaxed text-[#5C564E]">
                {SITE_IDENTITY.independenceNote}
              </p>
            </div>

            <div className="space-y-3 md:col-span-4">
              <p className="text-xs font-medium tracking-wider text-[#5C564E] uppercase">
                Rubriques du site
              </p>
              <ul className="grid grid-cols-1 gap-2 text-sm sm:grid-cols-2">
                {FULL_NAV_LINKS.map((item) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        handleSelectPage(item.id);
                      }}
                      className="text-[#1A1816] transition-colors hover:text-[#0F4C29]"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-3 md:col-span-3">
              <p className="text-xs font-medium tracking-wider text-[#5C564E] uppercase">
                Prise de contact
              </p>
              <p className="text-sm leading-relaxed text-[#5C564E]">
                Échangez avec notre équipe pour soutenir une école ou en savoir plus sur nos visites.
              </p>
              <button
                type="button"
                onClick={() => handleSelectPage('contact')}
                className="inline-flex items-center text-sm font-medium text-[#0F4C29] underline underline-offset-4 hover:text-[#166534]"
              >
                Accéder à la page Contact
              </button>
            </div>
          </div>

          <div className="mt-12 flex flex-col gap-2 border-t border-[#E5DDD0] pt-6 text-xs text-[#5C564E] sm:flex-row sm:items-center sm:justify-between">
            <p>© {new Date().getFullYear()} GREENLAND — Œuvres caritatives, solidarité et éducation.</p>
            <p>Action sociale de terrain · Soutien aux établissements scolaires.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
