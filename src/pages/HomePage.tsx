import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, ChevronLeft, ChevronRight, Heart, MapPin, Play, Users, X } from 'lucide-react';
import { GalleryItem, PageId } from '../types/greenland';
import {
  ABOUT_CONTENT,
  FIELD_MEDIA,
  GALLERY_SLOTS,
  SCHOOLS_DIRECTORY,
  SITE_IDENTITY,
} from '../data/greenlandContent';
import { MediaFrame } from '../components/MediaFrame';

interface HomePageProps {
  onNavigate: (page: PageId) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const photoGalleryItems = GALLERY_SLOTS.filter((item) => item.mediaType === 'image');
  const featuredHomePhotos = photoGalleryItems.slice(0, 6);
  const identifiedReachSchools = SCHOOLS_DIRECTORY.slice(0, 7);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const activeLightboxItem: GalleryItem | null =
    lightboxIndex !== null ? photoGalleryItems[lightboxIndex] : null;

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div>
      {/* Section 1: Full-Bleed Emerald Green Hero with Children & Green Hand Staff Background */}
      <section className="relative flex min-h-[540px] items-center overflow-hidden bg-gradient-to-br from-[#072413] via-[#0F4C29] to-[#1A6B3C] text-[#FDFBF7] lg:min-h-[620px]">
        <div className="absolute inset-0">
          <img
            src={FIELD_MEDIA.classroomVolunteerSmile}
            alt="Enfants souriants en salle de classe aux côtés d’un membre de l’équipe Green Hand"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover object-[75%_top] sm:object-top"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#072413]/95 via-[#0F4C29]/75 to-[#166534]/20"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(253,230,138,0.16),transparent_55%)]"
          />
        </div>

        <div className="relative mx-auto w-full max-w-6xl px-6 py-20 lg:py-28">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-2xl space-y-6"
          >
            <p className="text-xs font-medium tracking-wider text-[#FDE68A] uppercase">
              Green Hand Œuvre Caritative · Solidarité &amp; Éducation
            </p>

            <h1 className="font-serif text-4xl leading-[1.08] font-semibold tracking-tight text-[#FDFBF7] sm:text-5xl lg:text-[3.75rem]">
              {SITE_IDENTITY.heroHeadline}
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-[#FDFBF7]/92 sm:text-lg">
              {SITE_IDENTITY.heroLead}
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <motion.button
                type="button"
                whileHover={{ y: -2, scale: 1.01 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                onClick={() => scrollToSection('portee-actions')}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-lg bg-gradient-to-r from-[#FDFBF7] to-[#FEF3C7] px-5 py-2.5 text-sm font-semibold text-[#0F4C29] shadow-md transition-shadow hover:shadow-lg whitespace-nowrap shrink-0"
              >
                <span>Découvrir nos actions</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </motion.button>

              <motion.button
                type="button"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                onClick={() => scrollToSection('video-terrain')}
                className="inline-flex min-h-[46px] items-center gap-2.5 rounded-lg border border-[#FDFBF7]/45 bg-gradient-to-r from-[#0A2E19]/60 to-[#14532D]/45 px-5 py-2.5 text-sm font-medium text-[#FDFBF7] backdrop-blur-xs transition-colors hover:border-[#FDE68A] whitespace-nowrap shrink-0"
              >
                <Play className="h-4 w-4 fill-current text-[#FDE68A]" aria-hidden="true" />
                <span>Voir les vidéos terrain</span>
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Section 2: Core Charitable Pillars */}
      <section className="border-b border-[#E5DDD0] bg-gradient-to-r from-[#F6F0E6] via-[#FBF8F1] to-[#EEF5F0]">
        <div className="mx-auto grid max-w-6xl grid-cols-1 divide-y divide-[#E5DDD0] px-6 md:grid-cols-3 md:divide-x md:divide-y-0">
          <motion.div
            whileHover={{ y: -2 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="py-8 md:pr-8"
          >
            <p className="text-xs font-medium text-[#B45309] uppercase">Engagement humain</p>
            <p className="mt-2 bg-gradient-to-r from-[#0B3B20] to-[#1D7845] bg-clip-text font-serif text-3xl font-semibold text-transparent">
              Proximité &amp; Écoute
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-[#5C564E]">
              Des rencontres directes et chaleureuses auprès des enfants, des enseignants et des équipes éducatives.
            </p>
          </motion.div>
          <motion.div
            whileHover={{ y: -2 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="py-8 md:px-8"
          >
            <p className="text-xs font-medium text-[#B45309] uppercase">Actions éducatives</p>
            <p className="mt-2 bg-gradient-to-r from-[#1A1816] to-[#0F4C29] bg-clip-text font-serif text-3xl font-semibold text-transparent">
              Soutien aux écoles
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-[#5C564E]">
              Accompagner les établissements scolaires et encourager chaque élève dans son parcours.
            </p>
          </motion.div>
          <motion.div
            whileHover={{ y: -2 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="py-8 md:pl-8"
          >
            <p className="text-xs font-medium text-[#B45309] uppercase">Solidarité sociale</p>
            <p className="mt-2 bg-gradient-to-r from-[#1A1816] to-[#92400E] bg-clip-text font-serif text-3xl font-semibold text-transparent">
              Joie &amp; Partage
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-[#5C564E]">
              Offrir une attention bienveillante et des instants de fraternité aux plus jeunes.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Section 3: Identified Establishments & Exact Reach Numbers (Without Images) */}
      <section id="portee-actions" className="mx-auto max-w-6xl px-6 py-16 lg:py-20">
        <div className="flex flex-col justify-between gap-4 border-b border-[#E5DDD0] pb-6 md:flex-row md:items-end">
          <div className="space-y-2">
            <p className="text-xs font-medium tracking-wider text-[#0F4C29] uppercase">
              Portée de nos actions
            </p>
            <h2 className="font-serif text-3xl font-medium text-[#1A1816] sm:text-4xl">
              Établissements et effectifs touchés
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#5C564E]">
            Aperçu des établissements scolaires et structures d’accueil accompagnés, et du nombre d’enfants et d’élèves touchés.
          </p>
        </div>

        <div className="mt-8 divide-y divide-[#E5DDD0] overflow-hidden rounded-xl border border-[#E5DDD0] bg-gradient-to-b from-white to-[#FCFBF8] shadow-xs">
          {identifiedReachSchools.map((school) => (
            <div
              key={school.id}
              className="flex flex-col justify-between gap-4 px-6 py-6 transition-all duration-200 hover:bg-gradient-to-r hover:from-[#EFF6F2] hover:to-transparent sm:flex-row sm:items-center sm:px-8"
            >
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#5C564E]">
                  <span className="font-medium text-[#B45309] tabular-nums">
                    {school.index}.
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{school.typeLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1 text-[#0F4C29]">
                    <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{school.location}</span>
                  </span>
                </div>
                <h3 className="font-serif text-2xl font-medium text-[#1A1816] sm:text-3xl">
                  {school.name}
                </h3>
              </div>

              <div className="sm:text-right">
                {school.reachedCount !== undefined ? (
                  <div className="space-y-0.5">
                    <p className="inline-flex items-center gap-2 font-serif text-2xl font-semibold text-[#0F4C29] tabular-nums sm:text-3xl">
                      <Users className="h-4 w-4 shrink-0 sm:hidden" aria-hidden="true" />
                      <span>
                        {school.reachedCount} {school.reachedUnit}
                      </span>
                    </p>
                    {school.boysCount !== undefined && school.girlsCount !== undefined && (
                      <p className="text-sm text-[#5C564E] tabular-nums">
                        {school.boysCount} garçons · {school.girlsCount} filles
                      </p>
                    )}
                  </div>
                ) : (
                  <p className="text-sm font-medium text-[#5C564E]">
                    Établissement visité à {school.location}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 flex justify-end">
          <motion.button
            type="button"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => onNavigate('ecoles')}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-gradient-to-r from-[#0F4C29] to-[#1A6B3C] px-5 py-2.5 text-sm font-medium text-[#FDFBF7] shadow-xs transition-all hover:from-[#145C32] hover:to-[#22854B] hover:shadow-md"
          >
            <span>Consulter la rubrique Nos écoles</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </motion.button>
        </div>
      </section>

      {/* Section 4: Deep Forest Dual Video Story */}
      <section
        id="video-terrain"
        className="bg-gradient-to-br from-[#082916] via-[#0F4C29] to-[#17683A] py-16 text-[#FDFBF7] lg:py-24"
      >
        <div className="mx-auto max-w-6xl px-6">
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 text-xs font-medium tracking-wider text-[#FDE68A] uppercase">
              <Heart className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Paroles et émotions sur le terrain</span>
            </div>
            <h2 className="font-serif text-3xl leading-tight font-medium text-[#FDFBF7] sm:text-4xl lg:text-5xl">
              Écouter la voix des élèves et partager leur joie
            </h2>
            <p className="text-base leading-relaxed text-[#FDFBF7]/85 sm:text-lg">
              Deux instants filmés au cœur de nos visites : l’accueil solennel et vibrant des élèves dans la cour d’école, et la remise joyeuse en salle de classe.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2">
            {/* Video 1: Welcome Speech */}
            <div className="flex flex-col gap-6 rounded-xl border border-white/15 bg-white/5 p-6 sm:flex-row sm:items-center">
              <div className="mx-auto w-full max-w-[230px] shrink-0 overflow-hidden rounded-lg border border-white/20 bg-black shadow-xl">
                <video
                  controls
                  playsInline
                  preload="metadata"
                  poster={FIELD_MEDIA.volunteerFacingStudents}
                  className="aspect-[9/16] w-full object-cover"
                >
                  <source src={FIELD_MEDIA.welcomeSpeechVideo} type="video/mp4" />
                  Votre navigateur ne prend pas en charge la lecture vidéo.
                </video>
              </div>
              <div className="space-y-3">
                <p className="text-xs font-medium text-[#FDE68A] uppercase">
                  Vidéo 01 · Cour d’école
                </p>
                <h3 className="font-serif text-2xl font-medium text-[#FDFBF7]">
                  Le discours de bienvenue des élèves
                </h3>
                <p className="text-sm leading-relaxed text-[#FDFBF7]/85">
                  Réunis sous le soleil du matin, les élèves prennent la parole à l’unisson pour saluer notre présence auprès d’eux et témoigner leur joie.
                </p>
                <blockquote className="border-t border-white/15 pt-3 font-serif text-lg italic text-[#FDE68A]">
                  « {ABOUT_CONTENT.editorialQuote} »
                </blockquote>
              </div>
            </div>

            {/* Video 2: Classroom Distribution */}
            <div className="flex flex-col gap-6 rounded-xl border border-white/15 bg-white/5 p-6 sm:flex-row sm:items-center">
              <div className="mx-auto w-full max-w-[230px] shrink-0 overflow-hidden rounded-lg border border-white/20 bg-black shadow-xl">
                <video
                  controls
                  playsInline
                  preload="metadata"
                  poster={FIELD_MEDIA.classroomVolunteerSmile}
                  className="aspect-[9/16] w-full object-cover"
                >
                  <source src={FIELD_MEDIA.classroomDistributionVideo} type="video/mp4" />
                  Votre navigateur ne prend pas en charge la lecture vidéo.
                </video>
              </div>
              <div className="space-y-3">
                <p className="text-xs font-medium text-[#FDE68A] uppercase">
                  Vidéo 02 · Salle de classe
                </p>
                <h3 className="font-serif text-2xl font-medium text-[#FDFBF7]">
                  La remise joyeuse en salle de classe
                </h3>
                <p className="text-sm leading-relaxed text-[#FDFBF7]/85">
                  Les plus jeunes élèves reçoivent chacun leur présent avec sérieux et émerveillement, avant de brandir leurs sachets dans un grand merci collectif.
                </p>
                <button
                  type="button"
                  onClick={() => onNavigate('realisations')}
                  className="inline-flex items-center gap-2 pt-2 text-sm font-medium text-[#FDE68A] underline underline-offset-4 hover:text-white"
                >
                  <span>Découvrir nos réalisations</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 5: Curated Visual Mosaic */}
      <section className="mx-auto max-w-6xl px-6 py-16 lg:py-20">
        <div className="flex flex-col justify-between gap-4 border-b border-[#E5DDD0] pb-6 md:flex-row md:items-end">
          <div className="space-y-2">
            <p className="text-xs font-medium tracking-wider text-[#0F4C29] uppercase">
              Instants vécus sur le terrain
            </p>
            <h2 className="font-serif text-3xl font-medium text-[#1A1816] sm:text-4xl">
              Visages, sourires et rencontres en images
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('galerie')}
            className="inline-flex items-center gap-2 self-start text-sm font-medium text-[#0F4C29] underline underline-offset-4 hover:text-[#166534] md:self-auto"
          >
            <span>Voir les 16 photos et vidéos dans la galerie</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mx-auto mt-10 max-w-5xl space-y-12">
          {featuredHomePhotos.map((item, idx) => {
            const isPortrait = item.aspectRatio === '9:16' || item.aspectRatio === '3:4';
            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -3 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="overflow-hidden rounded-xl border border-[#E5DDD0] bg-gradient-to-br from-white via-[#FDFBF7] to-[#F5F9F6] p-5 shadow-xs transition-all duration-300 hover:border-[#0F4C29]/35 hover:shadow-md sm:p-7"
              >
                {isPortrait ? (
                  <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
                    <div className="lg:col-span-6">
                      <MediaFrame
                        src={item.mediaUrl}
                        alt={item.title}
                        aspectRatio={item.aspectRatio}
                        imagePosition={item.imagePosition}
                        onClick={() => setLightboxIndex(idx)}
                      />
                    </div>
                    <div className="space-y-4 lg:col-span-6">
                      <p className="text-xs font-medium text-[#B45309]">
                        {item.figureNumber} · {item.categoryLabel}
                      </p>
                      <h3 className="font-serif text-3xl font-medium text-[#1A1816]">
                        {item.title}
                      </h3>
                      <p className="text-base leading-relaxed text-[#5C564E]">
                        {item.caption}
                      </p>
                      <button
                        type="button"
                        onClick={() => setLightboxIndex(idx)}
                        className="inline-flex min-h-[40px] items-center rounded-lg border border-[#D6CEBE] bg-[#FDFBF7] px-4 py-2 text-xs font-medium text-[#0F4C29] transition-colors hover:border-[#0F4C29]"
                      >
                        Agrandir la photo
                      </button>
                    </div>
                  </div>
                ) : (
                  <>
                    <MediaFrame
                      src={item.mediaUrl}
                      alt={item.title}
                      aspectRatio={item.aspectRatio}
                      imagePosition={item.imagePosition}
                      onClick={() => setLightboxIndex(idx)}
                    />
                    <div className="mt-5 flex flex-col justify-between gap-3 px-1 sm:flex-row sm:items-end">
                      <div className="space-y-1">
                        <p className="text-xs font-medium text-[#B45309]">
                          {item.figureNumber} · {item.categoryLabel}
                        </p>
                        <h3 className="font-serif text-2xl font-medium text-[#1A1816] sm:text-3xl">
                          {item.title}
                        </h3>
                        <p className="max-w-2xl text-sm leading-relaxed text-[#5C564E]">
                          {item.caption}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setLightboxIndex(idx)}
                        className="self-start text-xs font-medium text-[#0F4C29] underline underline-offset-4 hover:text-[#166534] whitespace-nowrap shrink-0 sm:self-end"
                      >
                        Agrandir la photo
                      </button>
                    </div>
                  </>
                )}
              </motion.article>
            );
          })}
        </div>
      </section>

      {/* Section 6: Closing Invitation */}
      <section className="border-t border-[#E5DDD0] bg-gradient-to-r from-[#F6F0E6] via-[#FBF8F1] to-[#ECF4EF] py-16">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <p className="text-xs font-medium tracking-wider text-[#B45309] uppercase">
            Poursuivre l’élan solidaire
          </p>
          <h2 className="mt-3 font-serif text-3xl font-medium text-[#1A1816] sm:text-4xl">
            Échanger avec l’équipe Green Hand Œuvre Caritative
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[#5C564E]">
            {SITE_IDENTITY.missionStatement}
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <motion.button
              type="button"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => onNavigate('contact')}
              className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-gradient-to-r from-[#0F4C29] to-[#1A6B3C] px-6 py-2.5 text-sm font-medium text-[#FDFBF7] shadow-xs transition-all hover:from-[#145C32] hover:to-[#22854B] hover:shadow-md"
            >
              Prendre contact
            </motion.button>
            <motion.button
              type="button"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => onNavigate('a-propos')}
              className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-[#D6CEBE] bg-white px-6 py-2.5 text-sm font-medium text-[#1A1816] transition-colors hover:border-[#0F4C29] hover:text-[#0F4C29]"
            >
              À propos de Green Hand Œuvre Caritative
            </motion.button>
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activeLightboxItem && lightboxIndex !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="home-lightbox-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-xs sm:p-6"
            onClick={() => setLightboxIndex(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="relative max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-xl border border-[#E5DDD0] bg-gradient-to-b from-[#FDFBF7] to-[#F7F3EA] p-5 shadow-2xl sm:p-8"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-4 border-b border-[#E5DDD0] pb-4">
                <div>
                  <p className="text-xs font-medium text-[#B45309]">
                    {activeLightboxItem.categoryLabel} · {lightboxIndex + 1} / {photoGalleryItems.length}
                  </p>
                  <h2
                    id="home-lightbox-title"
                    className="mt-1 font-serif text-2xl font-medium text-[#1A1816] sm:text-3xl"
                  >
                    {activeLightboxItem.title}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setLightboxIndex(null)}
                  aria-label="Fermer l'image"
                  className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-[#E5DDD0] bg-white text-[#1A1816] transition-colors hover:border-[#0F4C29]"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <div className="mt-5">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={activeLightboxItem.id}
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    src={activeLightboxItem.mediaUrl}
                    alt={activeLightboxItem.title}
                    referrerPolicy="no-referrer"
                    className="mx-auto max-h-[60vh] w-auto rounded-lg object-contain"
                  />
                </AnimatePresence>
                <p className="mt-4 text-center text-sm leading-relaxed text-[#5C564E]">
                  {activeLightboxItem.caption}
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-[#E5DDD0] pt-4">
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.97 }}
                  onClick={() =>
                    setLightboxIndex(
                      (lightboxIndex - 1 + photoGalleryItems.length) % photoGalleryItems.length
                    )
                  }
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[#E5DDD0] bg-white px-4 py-2 text-xs font-medium text-[#1A1816] transition-colors hover:border-[#0F4C29]"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  <span>Précédente</span>
                </motion.button>
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.97 }}
                  onClick={() =>
                    setLightboxIndex((lightboxIndex + 1) % photoGalleryItems.length)
                  }
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[#E5DDD0] bg-white px-4 py-2 text-xs font-medium text-[#1A1816] transition-colors hover:border-[#0F4C29]"
                >
                  <span>Suivante</span>
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
