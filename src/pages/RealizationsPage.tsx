import { motion } from 'motion/react';
import { Calendar, MapPin } from 'lucide-react';
import { PageId } from '../types/greenland';
import { REALIZATIONS_ARCHIVE } from '../data/greenlandContent';
import { MediaFrame } from '../components/MediaFrame';

interface RealizationsPageProps {
  onNavigate: (page: PageId) => void;
}

export function RealizationsPage({ onNavigate }: RealizationsPageProps) {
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
        <span className="text-[#1A1816]">Nos réalisations</span>
      </nav>

      <header className="max-w-3xl space-y-4 border-b border-[#E5DDD0] pb-8">
        <p className="text-xs font-medium tracking-wider text-[#B45309] uppercase">
          Sur le terrain · Actions vécues
        </p>
        <h1 className="font-serif text-4xl font-medium tracking-tight text-[#1A1816] sm:text-5xl">
          Nos réalisations
        </h1>
        <p className="text-base leading-relaxed text-[#5C564E] sm:text-lg">
          Retrouvez en images et en vidéo les temps forts déjà vécus par Green Hand Œuvre Caritative auprès des élèves et des établissements scolaires.
        </p>
      </header>

      <div className="mt-12 space-y-10">
        {REALIZATIONS_ARCHIVE.map((item, idx) => (
          <motion.article
            key={item.id}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ y: -3 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.35, delay: idx * 0.04, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-1 items-start gap-8 rounded-xl border border-[#E5DDD0] bg-gradient-to-br from-white via-[#FDFBF7] to-[#F5F9F6] p-6 shadow-xs transition-all duration-300 hover:border-[#0F4C29]/35 hover:shadow-md sm:p-8 lg:grid-cols-12"
          >
            <div className="space-y-3 lg:col-span-3">
              <p className="text-xs font-medium text-[#B45309] tabular-nums">
                Réalisation {item.index}
              </p>
              <div className="space-y-1.5 text-xs text-[#5C564E]">
                <p className="flex items-center gap-2">
                  <Calendar className="h-3.5 w-3.5 shrink-0 text-[#0F4C29]" aria-hidden="true" />
                  <span>{item.dateLabel}</span>
                </p>
                <p className="flex items-center gap-2">
                  <MapPin className="h-3.5 w-3.5 shrink-0 text-[#0F4C29]" aria-hidden="true" />
                  <span>{item.locationLabel}</span>
                </p>
              </div>
            </div>

            <div className="space-y-4 lg:col-span-5">
              <h2 className="font-serif text-2xl font-medium text-[#1A1816] sm:text-3xl">
                {item.title}
              </h2>
              <p className="text-base leading-relaxed text-[#5C564E]">
                {item.description}
              </p>
              <p className="border-t border-[#E5DDD0] pt-4 font-serif text-lg italic text-[#0F4C29]">
                {item.emotionQuote}
              </p>
            </div>

            <div className="lg:col-span-4">
              {item.videoUrl ? (
                <div className="mx-auto max-w-[260px] overflow-hidden rounded-md border border-[#E5DDD0] bg-black shadow-md">
                  <video
                    controls
                    playsInline
                    preload="metadata"
                    poster={item.imageUrl}
                    className="aspect-[9/16] w-full object-cover"
                  >
                    <source src={item.videoUrl} type="video/mp4" />
                  </video>
                </div>
              ) : (
                <MediaFrame
                  src={item.imageUrl}
                  alt={item.imageAlt}
                  aspectRatio={item.imageAspect}
                  imagePosition={item.imagePosition}
                />
              )}
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  );
}
