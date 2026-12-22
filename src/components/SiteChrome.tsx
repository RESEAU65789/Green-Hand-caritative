import { ReactNode, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react';
import { Mail, MapPin, Menu, Phone, X } from 'lucide-react';
import { PageId } from '../types/greenland';
import { OFFICIAL_CONTACT, SITE_IDENTITY } from '../data/greenlandContent';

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
  { id: 'a-propos', label: 'À propos de Green Hand Œuvre Caritative' },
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
    <div className="flex min-h-screen flex-col bg-gradient-to-b from-[#FDFBF7] via-[#FDFBF7] to-[#F7F3EA] text-[#1A1816]">
      {/* Strict 3-zone Top Bar Contract */}
      <header className="sticky top-0 z-40 border-b border-[#E5DDD0] bg-[#FDFBF7]/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-6">
          {/* Zone 1: Brand wordmark */}
          <a
            href="#accueil"
            onClick={(e) => {
              e.preventDefault();
              handleSelectPage('accueil');
            }}
            aria-label="Green Hand Œuvre Caritative — Retour à l'accueil"
            className="bg-gradient-to-r from-[#0A361D] via-[#0F4C29] to-[#1D7845] bg-clip-text font-serif text-lg font-semibold tracking-tight text-transparent whitespace-nowrap shrink-0 transition-opacity duration-200 hover:opacity-85 sm:text-2xl"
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
          className="h-[2px] w-full origin-left bg-gradient-to-r from-[#0F4C29] via-[#228B4E] to-[#D97706]"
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

      <main className="flex-1">{children}</main>

      <footer className="border-t border-[#E5DDD0] bg-gradient-to-b from-[#F6F0E6] to-[#EDE5D6]">
        <div className="mx-auto max-w-6xl px-6 py-14">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
            <div className="space-y-3 md:col-span-5">
              <p className="bg-gradient-to-r from-[#0A361D] via-[#0F4C29] to-[#1D7845] bg-clip-text font-serif text-2xl font-semibold text-transparent">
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
              <div className="flex flex-col gap-2">
                {OFFICIAL_CONTACT.addressLabel && (
                  <p className="inline-flex items-center gap-2 text-sm text-[#5C564E]">
                    <MapPin className="h-4 w-4 shrink-0 text-[#0F4C29]" aria-hidden="true" />
                    <span>{OFFICIAL_CONTACT.addressLabel}</span>
                  </p>
                )}
                {OFFICIAL_CONTACT.phone && (
                  <a
                    href={`tel:${OFFICIAL_CONTACT.phone.replace(/\s+/g, '')}`}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#0F4C29] tabular-nums transition-colors hover:text-[#166534]"
                  >
                    <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{OFFICIAL_CONTACT.phone}</span>
                  </a>
                )}
                {OFFICIAL_CONTACT.email && (
                  <a
                    href={`mailto:${OFFICIAL_CONTACT.email}`}
                    className="inline-flex items-center gap-2 break-all text-sm font-medium text-[#0F4C29] transition-colors hover:text-[#166534]"
                  >
                    <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{OFFICIAL_CONTACT.email}</span>
                  </a>
                )}
              </div>
              <div>
                <button
                  type="button"
                  onClick={() => handleSelectPage('contact')}
                  className="inline-flex items-center text-sm font-medium text-[#0F4C29] underline underline-offset-4 transition-colors hover:text-[#166534]"
                >
                  Accéder à la page Contact
                </button>
              </div>
            </div>
          </div>

          <div className="mt-12 flex flex-col gap-2 border-t border-[#D6CEBE] pt-6 text-xs text-[#5C564E] sm:flex-row sm:items-center sm:justify-between">
            <p>© {new Date().getFullYear()} Green Hand Œuvre Caritative — Solidarité et éducation.</p>
            <p>Action sociale de terrain · Soutien aux établissements scolaires.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
