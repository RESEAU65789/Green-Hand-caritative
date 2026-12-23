import { ReactNode, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react';
import { Mail, MapPin, Menu, Phone, X } from 'lucide-react';
import { PageId } from '../types/greenland';
import { OFFICIAL_CONTACT, SITE_IDENTITY } from '../data/greenlandContent';
import { SiteBackgroundMotifs, DarkSectionMotifs } from './SiteBackgroundMotifs';

interface SiteChromeProps {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
  children: ReactNode;
}

const HEADER_LINKS: { id: PageId; label: string }[] = [
  { id: 'a-propos', label: 'À propos' },
  { id: 'actions', label: 'Actions' },
  { id: 'ecoles', label: 'Écoles & orphelinat' },
  { id: 'galerie', label: 'Galerie' },
];

const FULL_NAV_LINKS: { id: PageId; label: string }[] = [
  { id: 'accueil', label: 'Accueil' },
  { id: 'a-propos', label: 'À propos de Fondation Green Hand coop CA' },
  { id: 'actions', label: 'Nos actions caritatives' },
  { id: 'ecoles', label: 'Écoles et orphelinat' },
  { id: 'galerie', label: 'Galerie' },
  { id: 'contact', label: 'Contact' },
];

export function SiteChrome({ currentPage, onNavigate, children }: SiteChromeProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 30,
    restDelta: 0.001,
  });

  const handleSelectPage = (page: PageId) => {
    setMobileMenuOpen(false);
    onNavigate(page);
  };

  return (
    <div className="relative flex min-h-screen flex-col text-[#141C16]">
      <SiteBackgroundMotifs />
      {/* Strict 3-zone Top Bar Contract */}
      <header className="sticky top-0 z-40 border-b border-[#D5E1D8]/80 bg-[#FCFBF7]/88 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-6">
          {/* Zone 1: Brand wordmark */}
          <a
            href="#accueil"
            onClick={(e) => {
              e.preventDefault();
              handleSelectPage('accueil');
            }}
            aria-label="Fondation Green Hand coop CA — Retour à l'accueil"
            className="gh-text-gradient font-serif text-lg font-semibold tracking-tight whitespace-nowrap shrink-0 transition-opacity duration-200 hover:opacity-85 sm:text-2xl"
          >
            {SITE_IDENTITY.brandName}
          </a>

          {/* Zone 2: 5 concise single-line nav links with gliding layoutId underline */}
          <nav
            aria-label="Navigation principale"
            className="hidden lg:flex items-center gap-5 xl:gap-6"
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
                  className={`relative py-1.5 text-[13px] font-medium whitespace-nowrap shrink-0 transition-colors duration-200 xl:text-sm ${
                    isActive
                      ? 'text-[#0F4C29]'
                      : 'text-[#5C564E] hover:text-[#0F4C29]'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-underline"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      aria-hidden="true"
                      className="absolute inset-x-0 -bottom-0.5 h-[2px] rounded-full bg-gradient-to-r from-[#0F4C29] via-[#1D7845] to-[#D97706]"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: 1 primary action + mobile menu toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <motion.button
              type="button"
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => handleSelectPage('contact')}
              className={`hidden lg:inline-flex items-center justify-center rounded-md px-4 py-2 text-sm font-medium whitespace-nowrap shrink-0 shadow-xs transition-all duration-200 ${
                currentPage === 'contact'
                  ? 'bg-gradient-to-r from-[#1A1816] to-[#2F2B27] text-[#FDFBF7]'
                  : 'bg-gradient-to-r from-[#0F4C29] to-[#1A6B3C] text-[#FDFBF7] hover:from-[#145C32] hover:to-[#22854B] hover:shadow-sm'
              }`}
            >
              Contact
            </motion.button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation"
              aria-label={mobileMenuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-md border border-[#E5DDD0] bg-[#FDFBF7] text-[#1A1816] transition-colors hover:border-[#0F4C29] lg:hidden"
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Scroll depth progress bar */}
        <motion.div
          aria-hidden="true"
          style={{ scaleX }}
          className="gh-accent-line h-[3px] w-full origin-left"
        />

        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.nav
              id="mobile-navigation"
              aria-label="Menu mobile"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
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
            </motion.nav>
          )}
        </AnimatePresence>
      </header>

      <main className="relative z-10 flex-1">{children}</main>

      <footer className="relative z-10 overflow-hidden bg-gradient-to-br from-[#051D10] via-[#0B3A20] to-[#135E34] text-[#FCFBF7]">
        <div aria-hidden="true" className="gh-accent-line h-[3px] w-full" />
        <DarkSectionMotifs />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-0 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(246,213,122,0.14),transparent_68%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 left-0 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(40,150,82,0.22),transparent_68%)]"
        />

        <div className="relative mx-auto max-w-6xl px-6 py-14">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
            <div className="space-y-3 md:col-span-5">
              <p className="bg-gradient-to-r from-[#FCFBF7] via-[#E8F5EC] to-[#F6D57A] bg-clip-text font-serif text-2xl font-semibold text-transparent">
                {SITE_IDENTITY.brandName}
              </p>
              <p className="max-w-sm text-sm leading-relaxed text-[#E3EFE6]/82">
                {SITE_IDENTITY.independenceNote}
              </p>
            </div>

            <div className="space-y-3 md:col-span-4">
              <p className="text-xs font-semibold tracking-wider text-[#F6D57A] uppercase">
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
                      className="text-[#FCFBF7]/88 transition-colors hover:text-[#F6D57A]"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-3 md:col-span-3">
              <p className="text-xs font-semibold tracking-wider text-[#F6D57A] uppercase">
                Prise de contact
              </p>
              <p className="text-sm leading-relaxed text-[#E3EFE6]/82">
                Échangez avec notre équipe pour soutenir une école ou en savoir plus sur nos visites.
              </p>
              <div className="flex flex-col gap-2">
                {OFFICIAL_CONTACT.addressLabel && (
                  <p className="inline-flex items-center gap-2 text-sm text-[#E3EFE6]/88">
                    <MapPin className="h-4 w-4 shrink-0 text-[#F6D57A]" aria-hidden="true" />
                    <span>{OFFICIAL_CONTACT.addressLabel}</span>
                  </p>
                )}
                {OFFICIAL_CONTACT.phone && (
                  <a
                    href={`tel:${OFFICIAL_CONTACT.phone.replace(/\s+/g, '')}`}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#FCFBF7] tabular-nums transition-colors hover:text-[#F6D57A]"
                  >
                    <Phone className="h-4 w-4 shrink-0 text-[#F6D57A]" aria-hidden="true" />
                    <span>{OFFICIAL_CONTACT.phone}</span>
                  </a>
                )}
                {OFFICIAL_CONTACT.secondaryPhone && (
                  <a
                    href={`tel:${OFFICIAL_CONTACT.secondaryPhone.replace(/\s+/g, '')}`}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#FCFBF7] tabular-nums transition-colors hover:text-[#F6D57A]"
                  >
                    <Phone className="h-4 w-4 shrink-0 text-[#F6D57A]" aria-hidden="true" />
                    <span>{OFFICIAL_CONTACT.secondaryPhone}</span>
                  </a>
                )}
                {OFFICIAL_CONTACT.email && (
                  <a
                    href={`mailto:${OFFICIAL_CONTACT.email}`}
                    className="inline-flex items-center gap-2 break-all text-sm font-medium text-[#FCFBF7] transition-colors hover:text-[#F6D57A]"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-[#F6D57A]" aria-hidden="true" />
                    <span>{OFFICIAL_CONTACT.email}</span>
                  </a>
                )}
              </div>
              <div className="pt-1">
                <button
                  type="button"
                  onClick={() => handleSelectPage('contact')}
                  className="inline-flex items-center text-sm font-medium text-[#F6D57A] underline underline-offset-4 transition-colors hover:text-white"
                >
                  Accéder à la page Contact
                </button>
              </div>
            </div>
          </div>

          <div className="mt-12 flex flex-col gap-2 border-t border-white/15 pt-6 text-xs text-[#D6E6DA]/78 sm:flex-row sm:items-center sm:justify-between">
            <p>© {new Date().getFullYear()} Fondation Green Hand coop CA — Solidarité et éducation.</p>
            <p>Action sociale de terrain · 14 écoles et orphelinat Le Bon Berger.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
