import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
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
        className={`rounded-2xl border border-[#E5DDD0] bg-gradient-to-br from-white via-[#FDFBF7] to-[#EFF6F2] shadow-xs ${
          compact ? 'p-4 sm:p-6' : 'p-5 sm:p-7'
        }`}
      >
        <div className="mb-5 flex flex-col justify-between gap-2 border-b border-[#E5DDD0] pb-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-medium tracking-wider text-[#B45309] uppercase">
              Aperçu collectif de nos visites
            </p>
            <h3 className="mt-1 font-serif text-xl font-medium text-[#1A1816] sm:text-2xl">
              En images : 12 écoles et l’orphelinat Le Bon Berger
            </h3>
          </div>
          <p className="text-xs text-[#5C564E]">
            Photos d’ensemble de terrain (cliquez pour agrandir)
          </p>
        </div>

        {/* Landscape row — exact 4:3 framing */}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
          {landscapePhotos.map((photo, idx) => (
            <motion.button
              key={photo.url}
              type="button"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ scale: 1.015 }}
              viewport={{ once: true, margin: '-20px' }}
              transition={{ duration: 0.3, delay: idx * 0.04 }}
              onClick={() => openPhoto(photo.url)}
              aria-label={`Agrandir : ${photo.alt}`}
              className="group relative overflow-hidden rounded-lg border border-[#E5DDD0] bg-[#EFE9DE] aspect-[4/3] w-full focus:outline-none focus:ring-2 focus:ring-[#0F4C29]"
            >
              <img
                src={photo.url}
                alt={photo.alt}
                referrerPolicy="no-referrer"
                className={`h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105 ${
                  photo.position === 'center' ? 'object-center' : 'object-top'
                }`}
              />
            </motion.button>
          ))}
        </div>

        {/* Portrait row — exact 3:4 framing so faces and heads are never cut */}
        <div className="mt-3 grid grid-cols-3 gap-3 sm:mt-4 sm:gap-4">
          {portraitPhotos.map((photo, idx) => (
            <motion.button
              key={photo.url}
              type="button"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ scale: 1.015 }}
              viewport={{ once: true, margin: '-20px' }}
              transition={{ duration: 0.3, delay: 0.1 + idx * 0.05 }}
              onClick={() => openPhoto(photo.url)}
              aria-label={`Agrandir : ${photo.alt}`}
              className="group relative overflow-hidden rounded-lg border border-[#E5DDD0] bg-[#EFE9DE] aspect-[3/4] w-full focus:outline-none focus:ring-2 focus:ring-[#0F4C29]"
            >
              <img
                src={photo.url}
                alt={photo.alt}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105"
              />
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
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-xs sm:p-6"
            onClick={() => setActiveIndex(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="relative max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-xl border border-[#E5DDD0] bg-gradient-to-b from-[#FDFBF7] to-[#F7F3EA] p-5 shadow-2xl sm:p-7"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between gap-4 border-b border-[#E5DDD0] pb-4">
                <p className="text-xs font-medium tracking-wider text-[#B45309] uppercase tabular-nums">
                  Aperçu des visites · {activeIndex + 1} / {allPhotos.length}
                </p>
                <button
                  type="button"
                  onClick={() => setActiveIndex(null)}
                  aria-label="Fermer la photo"
                  className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-md border border-[#E5DDD0] bg-white text-[#1A1816] transition-colors hover:border-[#0F4C29]"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <div className="mt-5">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={activePhoto.url}
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    src={activePhoto.url}
                    alt={activePhoto.alt}
                    referrerPolicy="no-referrer"
                    className="mx-auto max-h-[65vh] w-auto rounded-lg object-contain"
                  />
                </AnimatePresence>
                <p className="mt-4 text-center text-sm text-[#5C564E]">
                  {activePhoto.alt}
                </p>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-[#E5DDD0] pt-4">
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex((activeIndex - 1 + allPhotos.length) % allPhotos.length)
                  }
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md border border-[#E5DDD0] bg-white px-4 py-2 text-xs font-medium text-[#1A1816] transition-colors hover:border-[#0F4C29]"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  <span>Précédente</span>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveIndex((activeIndex + 1) % allPhotos.length)}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md border border-[#E5DDD0] bg-white px-4 py-2 text-xs font-medium text-[#1A1816] transition-colors hover:border-[#0F4C29]"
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
