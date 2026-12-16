import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { GalleryCategory, GalleryItem, PageId } from '../types/greenland';
import { GALLERY_SLOTS } from '../data/greenlandContent';
import { MediaFrame } from '../components/MediaFrame';

interface GalleryPageProps {
  onNavigate: (page: PageId) => void;
}

const GALLERY_FILTERS: { id: 'all' | GalleryCategory; label: string }[] = [
  { id: 'all', label: `Tout voir (${GALLERY_SLOTS.length})` },
  { id: 'distributions', label: 'Distributions & Joie' },
  { id: 'ecoles', label: 'Écoles & Foyers' },
  { id: 'equipe', label: 'Solidarité & Équipe' },
  { id: 'video', label: 'Vidéos terrain' },
];

export function GalleryPage({ onNavigate }: GalleryPageProps) {
  const [filter, setFilter] = useState<'all' | GalleryCategory>('all');
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const items =
    filter === 'all'
      ? GALLERY_SLOTS
      : GALLERY_SLOTS.filter((slot) => slot.category === filter);

  const activeItem: GalleryItem | null =
    activeIndex !== null && items[activeIndex] ? items[activeIndex] : null;

  useEffect(() => {
    if (activeIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveIndex(null);
      if (e.key === 'ArrowRight') setActiveIndex((i) => (i !== null ? (i + 1) % items.length : null));
      if (e.key === 'ArrowLeft')
        setActiveIndex((i) => (i !== null ? (i - 1 + items.length) % items.length : null));
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activeIndex, items.length]);

  return (
    <div className="mx-auto max-w-6xl px-6 py-12 lg:py-16">
      <nav aria-label="Fil d'Ariane" className="mb-8 flex items-center gap-2 text-xs text-[#5C564E]">
        <button
          type="button"
          onClick={() => onNavigate('accueil')}
          className="underline-offset-4 hover:text-[#0F4C29] hover:underline"
        >
          Accueil
        </button>
        <span aria-hidden="true">/</span>
        <span className="text-[#1A1816]">Galerie</span>
      </nav>

      <header className="max-w-3xl space-y-4 border-b border-[#E5DDD0] pb-8">
        <p className="text-xs font-medium tracking-wider text-[#B45309] uppercase">
          Souvenirs &amp; Émotions sur le terrain
        </p>
        <h1 className="font-serif text-4xl font-medium tracking-tight text-[#1A1816] sm:text-5xl">
          Galerie photo &amp; vidéo
        </h1>
        <p className="text-base leading-relaxed text-[#5C564E] sm:text-lg">
          Parcourez l’ensemble des photographies et de la vidéo des visites de GREENLAND. Cliquez sur n’importe quel souvenir pour l’ouvrir en grand format.
        </p>
      </header>

      {/* Filter tabs */}
      <div className="mt-8 flex flex-wrap items-center gap-2 border-b border-[#E5DDD0] pb-6">
        {GALLERY_FILTERS.map((tab) => {
          const isActive = filter === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                setFilter(tab.id);
                setActiveIndex(null);
              }}
              aria-pressed={isActive}
              className={`min-h-[40px] rounded-md px-3.5 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                isActive
                  ? 'bg-[#0F4C29] text-[#FDFBF7]'
                  : 'border border-[#E5DDD0] bg-white text-[#5C564E] hover:border-[#0F4C29] hover:text-[#1A1816]'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Sequential Large Gallery Feed */}
      <div className="mx-auto mt-10 max-w-5xl space-y-12">
        {items.map((item, idx) => {
          const isPortrait = item.aspectRatio === '9:16' || item.aspectRatio === '3:4';
          return (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, delay: Math.min(idx * 0.03, 0.2) }}
              className="rounded-xl border border-[#E5DDD0] bg-white p-5 shadow-xs transition-shadow duration-200 hover:shadow-md sm:p-7"
            >
              {isPortrait ? (
                <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
                  <div className="lg:col-span-6">
                    <MediaFrame
                      src={item.mediaType === 'video' ? item.posterUrl || '' : item.mediaUrl}
                      alt={item.title}
                      aspectRatio={item.aspectRatio}
                      imagePosition={item.imagePosition}
                      isVideoThumb={item.mediaType === 'video'}
                      onClick={() => setActiveIndex(idx)}
                    />
                  </div>
                  <div className="space-y-4 lg:col-span-6">
                    <div className="flex items-center gap-2 text-xs text-[#5C564E]">
                      <span className="font-medium text-[#B45309] tabular-nums">
                        {item.figureNumber}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{item.categoryLabel}</span>
                    </div>
                    <h2 className="font-serif text-3xl font-medium text-[#1A1816]">
                      {item.title}
                    </h2>
                    <p className="text-base leading-relaxed text-[#5C564E]">
                      {item.caption}
                    </p>
                    <button
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      className="inline-flex min-h-[40px] items-center rounded-lg border border-[#D6CEBE] bg-[#FDFBF7] px-4 py-2 text-xs font-medium text-[#0F4C29] transition-colors hover:border-[#0F4C29]"
                    >
                      {item.mediaType === 'video' ? 'Lire la vidéo' : 'Agrandir la photo'}
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <MediaFrame
                    src={item.mediaType === 'video' ? item.posterUrl || '' : item.mediaUrl}
                    alt={item.title}
                    aspectRatio={item.aspectRatio}
                    imagePosition={item.imagePosition}
                    isVideoThumb={item.mediaType === 'video'}
                    onClick={() => setActiveIndex(idx)}
                  />
                  <div className="mt-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
                    <div className="space-y-1.5">
                      <div className="flex items-center gap-2 text-xs text-[#5C564E]">
                        <span className="font-medium text-[#B45309] tabular-nums">
                          {item.figureNumber}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{item.categoryLabel}</span>
                      </div>
                      <h2 className="font-serif text-2xl font-medium text-[#1A1816] sm:text-3xl">
                        {item.title}
                      </h2>
                      <p className="max-w-2xl text-sm leading-relaxed text-[#5C564E]">
                        {item.caption}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      className="self-start text-xs font-medium text-[#0F4C29] underline underline-offset-4 hover:text-[#166534] whitespace-nowrap shrink-0 sm:self-end"
                    >
                      {item.mediaType === 'video' ? 'Lire la vidéo' : 'Agrandir'}
                    </button>
                  </div>
                </>
              )}
            </motion.article>
          );
        })}
      </div>

      {/* Full Lightbox Modal with Prev/Next and Video support */}
      {activeItem && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="gallery-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 sm:p-6"
          onClick={() => setActiveIndex(null)}
        >
          <div
            className="max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-md border border-[#E5DDD0] bg-[#FDFBF7] p-5 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#E5DDD0] pb-4">
              <div>
                <p className="text-xs font-medium text-[#B45309] tabular-nums">
                  {activeItem.figureNumber} · {activeItem.categoryLabel} · {activeIndex + 1} / {items.length}
                </p>
                <h2
                  id="gallery-modal-title"
                  className="mt-1 font-serif text-2xl font-medium text-[#1A1816] sm:text-3xl"
                >
                  {activeItem.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                aria-label="Fermer l'aperçu"
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-md border border-[#E5DDD0] bg-white text-[#1A1816] hover:border-[#0F4C29]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-6">
              {activeItem.mediaType === 'video' ? (
                <div className="mx-auto max-w-[320px] overflow-hidden rounded-md bg-black">
                  <video
                    controls
                    autoPlay
                    playsInline
                    poster={activeItem.posterUrl}
                    className="aspect-[9/16] w-full object-cover"
                  >
                    <source src={activeItem.mediaUrl} type="video/mp4" />
                  </video>
                </div>
              ) : (
                <img
                  src={activeItem.mediaUrl}
                  alt={activeItem.title}
                  referrerPolicy="no-referrer"
                  className="mx-auto max-h-[60vh] w-auto rounded-sm object-contain"
                />
              )}

              <p className="mt-4 text-center text-sm leading-relaxed text-[#5C564E]">
                {activeItem.caption}
              </p>
            </div>

            {items.length > 1 && (
              <div className="mt-6 flex items-center justify-between border-t border-[#E5DDD0] pt-4">
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex((activeIndex - 1 + items.length) % items.length)
                  }
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md border border-[#E5DDD0] bg-white px-4 py-2 text-xs font-medium text-[#1A1816] hover:border-[#0F4C29]"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  <span>Précédent</span>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveIndex((activeIndex + 1) % items.length)}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md border border-[#E5DDD0] bg-white px-4 py-2 text-xs font-medium text-[#1A1816] hover:border-[#0F4C29]"
                >
                  <span>Suivant</span>
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
