import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import { SCHOOL_OVERVIEW_PHOTOS } from '../data/greenlandContent';

interface SchoolsCollageFrameProps {
  compact?: boolean;
}

export function SchoolsCollageFrame({ compact = false }: SchoolsCollageFrameProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const landscapePhotos = SCHOOL_OVERVIEW_PHOTOS.filter(
    (p) => p.orientation === 'landscape'
  );
  const portraitPhotos = SCHOOL_OVERVIEW_PHOTOS.filter(
    (p) => p.orientation === 'portrait'
  );
  const allPhotos = [...landscapePhotos, ...portraitPhotos];
  const activePhoto = activeIndex !== null ? allPhotos[activeIndex] : null;

  useEffect(() => {
    if (activeIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveIndex(null);
      if (e.key === 'ArrowRight') {
        setActiveIndex((prev) =>
          prev !== null ? (prev + 1) % allPhotos.length : null
        );
      }
      if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          prev !== null ? (prev - 1 + allPhotos.length) % allPhotos.length : null
        );
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeIndex, allPhotos.length]);

  const openPhoto = (url: string) => {
    const idx = allPhotos.findIndex((p) => p.url === url);
    if (idx !== -1) setActiveIndex(idx);
  };

  return (
    <>
      <div
        className={`relative overflow-hidden rounded-2xl border border-[#CFE0D4] bg-gradient-to-br from-white via-[#F5FAF6] to-[#FBF5E6] shadow-[0_14px_38px_-20px_rgba(11,58,32,0.22)] ${
          compact ? 'p-4 sm:p-6' : 'p-5 sm:p-7'
        }`}
      >
        <div aria-hidden="true" className="gh-accent-line absolute inset-x-0 top-0 h-[3px]" />

        <div className="mb-5 flex flex-col justify-between gap-2 border-b border-[#D5E1D8] pb-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold tracking-wider text-[#B45309] uppercase">
              Aperçu collectif de nos visites
            </p>
            <h3 className="mt-1 font-serif text-xl font-medium text-[#141C16] sm:text-2xl">
              En images : 12 écoles et l’orphelinat Le Bon Berger
            </h3>
          </div>
          <p className="text-xs text-[#4B5A4F]">
            Photos d’ensemble de terrain (cliquez pour agrandir)
          </p>
        </div>

        {/* Landscape row — exact 4:3 framing with spotlight hover & diagonal sheen */}
        <div className="group/grid grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
          {landscapePhotos.map((photo, idx) => (
            <motion.button
              key={photo.url}
              type="button"
              initial={{ opacity: 0, y: 16, scale: 0.96 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              whileHover={{ y: -3 }}
              viewport={{ once: true, margin: '-20px' }}
              transition={{
                duration: 0.5,
                delay: idx * 0.055,
                ease: [0.22, 1, 0.36, 1],
              }}
              onClick={() => openPhoto(photo.url)}
              aria-label={`Agrandir : ${photo.alt}`}
              className="gh-photo-sheen group relative aspect-[4/3] w-full overflow-hidden rounded-lg border border-[#D5E1D8] bg-[#E5EFE8] shadow-xs transition-[opacity,border-color,box-shadow] duration-400 group-hover/grid:opacity-85 hover:!opacity-100 hover:border-[#1B7A43]/70 hover:shadow-[0_14px_26px_-12px_rgba(11,58,32,0.38)] focus:outline-none focus:ring-2 focus:ring-[#1B7A43]"
            >
              <img
                src={photo.url}
                alt={photo.alt}
                referrerPolicy="no-referrer"
                className={`h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.07] ${
                  photo.position === 'center' ? 'object-center' : 'object-top'
                }`}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#062112]/42 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-2.5 right-2.5 flex h-8 w-8 translate-y-1 items-center justify-center rounded-full bg-[#062112]/72 text-[#F6D57A] opacity-0 backdrop-blur-xs transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100"
              >
                <Maximize2 className="h-3.5 w-3.5" />
              </div>
            </motion.button>
          ))}
        </div>

        {/* Portrait row — exact 3:4 framing so faces and heads are never cut */}
        <div className="group/grid mt-3 grid grid-cols-3 gap-3 sm:mt-4 sm:gap-4">
          {portraitPhotos.map((photo, idx) => (
            <motion.button
              key={photo.url}
              type="button"
              initial={{ opacity: 0, y: 16, scale: 0.96 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              whileHover={{ y: -3 }}
              viewport={{ once: true, margin: '-20px' }}
              transition={{
                duration: 0.55,
                delay: 0.14 + idx * 0.07,
                ease: [0.22, 1, 0.36, 1],
              }}
              onClick={() => openPhoto(photo.url)}
              aria-label={`Agrandir : ${photo.alt}`}
              className="gh-photo-sheen group relative aspect-[3/4] w-full overflow-hidden rounded-lg border border-[#D5E1D8] bg-[#E5EFE8] shadow-xs transition-[opacity,border-color,box-shadow] duration-400 group-hover/grid:opacity-85 hover:!opacity-100 hover:border-[#1B7A43]/70 hover:shadow-[0_14px_26px_-12px_rgba(11,58,32,0.38)] focus:outline-none focus:ring-2 focus:ring-[#1B7A43]"
            >
              <img
                src={photo.url}
                alt={photo.alt}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.07]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#062112]/42 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-2.5 right-2.5 flex h-8 w-8 translate-y-1 items-center justify-center rounded-full bg-[#062112]/72 text-[#F6D57A] opacity-0 backdrop-blur-xs transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100"
              >
                <Maximize2 className="h-3.5 w-3.5" />
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {activePhoto && activeIndex !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={activePhoto.alt}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#062012]/88 p-4 backdrop-blur-md sm:p-6"
            onClick={() => setActiveIndex(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
              className="relative max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-[#CFE0D4] bg-gradient-to-b from-white via-[#FCFDF9] to-[#EFF6F1] p-5 shadow-2xl sm:p-7"
              onClick={(e) => e.stopPropagation()}
            >
              <div aria-hidden="true" className="gh-accent-line absolute inset-x-0 top-0 h-[3px]" />

              <div className="flex items-center justify-between gap-4 border-b border-[#D5E1D8] pb-4 pt-1">
                <p className="text-xs font-semibold tracking-wider text-[#B45309] uppercase tabular-nums">
                  Aperçu des visites · {activeIndex + 1} / {allPhotos.length}
                </p>
                <button
                  type="button"
                  onClick={() => setActiveIndex(null)}
                  aria-label="Fermer la photo"
                  className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-md border border-[#D5E1D8] bg-white text-[#141C16] transition-colors hover:border-[#1B7A43] hover:text-[#0F4C29]"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <div className="mt-5">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={activePhoto.url}
                    initial={{ opacity: 0, scale: 0.97, y: 6 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                    src={activePhoto.url}
                    alt={activePhoto.alt}
                    referrerPolicy="no-referrer"
                    className="mx-auto max-h-[65vh] w-auto rounded-lg object-contain shadow-md"
                  />
                </AnimatePresence>
                <p className="mt-4 text-center text-sm text-[#4B5A4F]">
                  {activePhoto.alt}
                </p>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-[#D5E1D8] pt-4">
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex((activeIndex - 1 + allPhotos.length) % allPhotos.length)
                  }
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md border border-[#D5E1D8] bg-white px-4 py-2 text-xs font-medium text-[#141C16] transition-colors hover:border-[#1B7A43] hover:text-[#0F4C29]"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  <span>Précédente</span>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveIndex((activeIndex + 1) % allPhotos.length)}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md border border-[#D5E1D8] bg-white px-4 py-2 text-xs font-medium text-[#141C16] transition-colors hover:border-[#1B7A43] hover:text-[#0F4C29]"
                >
                  <span>Suivante</span>
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
