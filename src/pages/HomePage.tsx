import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, ChevronLeft, ChevronRight, Heart, MapPin, Pause, Play, Users, X } from 'lucide-react';
import { GalleryItem, PageId } from '../types/greenland';
import {
  ABOUT_CONTENT,
  FIELD_MEDIA,
  GALLERY_SLOTS,
  SCHOOLS_DIRECTORY,
  SITE_IDENTITY,
} from '../data/greenlandContent';
import { MediaFrame } from '../components/MediaFrame';
import { SchoolsCollageFrame } from '../components/SchoolsCollageFrame';
import { DarkSectionMotifs } from '../components/SiteBackgroundMotifs';

interface HomePageProps {
  onNavigate: (page: PageId) => void;
}

const HERO_VIDEOS = [
  {
    id: 'hero-vid-1',
    src: FIELD_MEDIA.welcomeSpeechVideo,
    poster: FIELD_MEDIA.volunteerFacingStudents,
    label: 'Discours de bienvenue des élèves dans la cour',
  },
  {
    id: 'hero-vid-2',
    src: FIELD_MEDIA.classroomDistributionVideo,
    poster: FIELD_MEDIA.classroomVolunteerSmile,
    label: 'Remise joyeuse en salle de classe',
  },
  {
    id: 'hero-vid-3',
    src: FIELD_MEDIA.preschoolMerciVideo,
    poster: FIELD_MEDIA.preschoolPinkBagsClassroom,
    label: 'Remise attentionnée auprès des tout-petits en classe',
  },
] as const;

export function HomePage({ onNavigate }: HomePageProps) {
  const photoGalleryItems = GALLERY_SLOTS.filter((item) => item.mediaType === 'image');
  const featuredIds = [
    'gal-maternelle-sachets-roses',
    'gal-equipe-eleves-jaunes',
    'gal-equipe-inclusion',
    'gal-arbres-joie',
    'gal-cour-groupe',
    'gal-selfie-equipe',
    'gal-plein-air-mains',
  ];
  const featuredHomePhotos = featuredIds
    .map((id) => photoGalleryItems.find((item) => item.id === id))
    .filter((item): item is GalleryItem => Boolean(item));
  const identifiedReachSchools = SCHOOLS_DIRECTORY;
  const totalIdentifiedReach = identifiedReachSchools.reduce(
    (sum, school) => sum + (school.reachedCount ?? 0),
    0
  );
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [heroPlaying, setHeroPlaying] = useState(true);
  const heroVideoRefs = useRef<(HTMLVideoElement | null)[]>([]);

  useEffect(() => {
    heroVideoRefs.current.forEach((video) => {
      if (!video) return;
      video.muted = true;
      if (heroPlaying) {
        video.play().catch(() => {});
      } else {
        video.pause();
      }
    });
  }, [heroPlaying]);

  const activeLightboxItem: GalleryItem | null =
    lightboxIndex !== null ? photoGalleryItems[lightboxIndex] : null;

  const openLightboxById = (id: string) => {
    const idx = photoGalleryItems.findIndex((item) => item.id === id);
    if (idx !== -1) setLightboxIndex(idx);
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div>
      {/* Section 1: Full-Bleed Rectangular 3-Video Split Hero */}
      <section className="relative flex min-h-[520px] items-center overflow-hidden bg-[#072413] text-[#FDFBF7] sm:min-h-[580px] lg:min-h-[650px]">
        {/* 3 aligned rectangular videos playing simultaneously */}
        <div
          aria-hidden="true"
          className="absolute inset-0 grid grid-cols-3 divide-x divide-white/25"
        >
          {HERO_VIDEOS.map((vid, idx) => (
            <div key={vid.id} className="relative h-full w-full overflow-hidden bg-[#0A2E19]">
              <video
                ref={(el) => {
                  heroVideoRefs.current[idx] = el;
                }}
                src={vid.src}
                poster={vid.poster}
                autoPlay
                loop
                muted
                playsInline
                preload="auto"
                className="h-full w-full object-cover object-top"
              />
            </div>
          ))}
        </div>

        {/* Balanced emerald readability scrims keeping all 3 panels visible */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#072413]/72 via-[#0F4C29]/45 to-[#072413]/82"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#072413]/85 via-[#072413]/42 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(253,230,138,0.14),transparent_55%)]"
        />

        <div className="relative mx-auto w-full max-w-6xl px-6 py-20 lg:py-28">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-2xl space-y-6"
          >
            <p className="text-xs font-medium tracking-wider text-[#FDE68A] uppercase drop-shadow-xs">
              Fondation Green Hand coop CA · Solidarité &amp; Éducation
            </p>

            <h1 className="font-serif text-4xl leading-[1.08] font-semibold tracking-tight text-[#FDFBF7] drop-shadow-sm sm:text-5xl lg:text-[3.75rem]">
              {SITE_IDENTITY.heroHeadline}
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-[#FDFBF7]/95 drop-shadow-xs sm:text-lg">
              {SITE_IDENTITY.heroLead}
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <motion.button
                type="button"
                whileHover={{ y: -2, scale: 1.01 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                onClick={() => scrollToSection('recit-humain')}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-lg bg-gradient-to-r from-[#FDFBF7] to-[#FEF3C7] px-5 py-2.5 text-sm font-semibold text-[#0F4C29] shadow-md transition-shadow hover:shadow-lg whitespace-nowrap shrink-0"
              >
                <span>Découvrir nos rencontres</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </motion.button>

              <motion.button
                type="button"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                onClick={() => scrollToSection('video-terrain')}
                className="inline-flex min-h-[46px] items-center gap-2.5 rounded-lg border border-[#FDFBF7]/45 bg-[#0A2E19]/65 px-5 py-2.5 text-sm font-medium text-[#FDFBF7] backdrop-blur-xs transition-colors hover:border-[#FDE68A] whitespace-nowrap shrink-0"
              >
                <Play className="h-4 w-4 fill-current text-[#FDE68A]" aria-hidden="true" />
                <span>Écouter les voix du terrain</span>
              </motion.button>
            </div>
          </motion.div>
        </div>

        {/* Subtle playback toggle for the 3 background videos */}
        <button
          type="button"
          onClick={() => setHeroPlaying((prev) => !prev)}
          aria-label={
            heroPlaying
              ? 'Mettre en pause les vidéos d’arrière-plan'
              : 'Lire les vidéos d’arrière-plan'
          }
          className="absolute bottom-4 right-4 z-10 inline-flex min-h-[40px] items-center gap-2 rounded-md border border-white/25 bg-[#072413]/70 px-3 py-1.5 text-xs font-medium text-[#FDFBF7] backdrop-blur-xs transition-colors hover:border-[#FDE68A] hover:text-[#FDE68A] sm:bottom-6 sm:right-6"
        >
          {heroPlaying ? (
            <>
              <Pause className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Pause</span>
            </>
          ) : (
            <>
              <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
              <span className="hidden sm:inline">Lecture</span>
            </>
          )}
        </button>
      </section>
      <div aria-hidden="true" className="gh-accent-line h-[3px] w-full" />

      {/* Section 2: Intimate Human Story Right Below the Hero */}
      <section
        id="recit-humain"
        className="relative overflow-hidden border-b border-[#D5E1D8] bg-gradient-to-br from-[#FBF9F2]/35 via-transparent to-[#E6F2EA]/35 py-16 lg:py-24"
      >
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-6 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <MediaFrame
              src={FIELD_MEDIA.orphanageChildrenGroup}
              alt="Enfants réunis lors d’une visite solidaire de Fondation Green Hand coop CA"
              aspectRatio="9:16"
              imagePosition="top"
              onClick={() => openLightboxById('gal-accueil-enfants')}
              caption="Présence attentive et proximité auprès des enfants lors de nos visites de terrain."
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-6 lg:col-span-7"
          >
            <p className="text-xs font-medium tracking-wider text-[#B45309] uppercase">
              L’essentiel de notre engagement
            </p>
            <h2 className="font-serif text-3xl leading-tight font-semibold text-[#1A1816] sm:text-4xl lg:text-[2.65rem]">
              Bien plus qu’un geste : une présence qui dit à chaque enfant qu’il compte
            </h2>
            <p className="max-w-prose text-base leading-relaxed text-[#4A453E] first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:font-serif first-letter:text-5xl first-letter:font-semibold first-letter:text-[#0F4C29] sm:text-lg">
              À travers chaque visite dans les écoles et à l’orphelinat Le Bon Berger, Fondation Green Hand coop CA s’engage aux côtés des directions, des équipes éducatives et des communautés locales. Nos actions visent à apporter un soutien concret aux élèves, à valoriser leur parcours scolaire et à renforcer les liens de solidarité.
            </p>
            <p className="max-w-prose text-base leading-relaxed text-[#5C564E]">
              Une démarche structurée, fondée sur l’écoute, le respect des établissements accueillants et la régularité de notre présence sur le terrain.
            </p>

            <div className="border-y border-[#D6CEBE] py-5">
              <blockquote className="font-serif text-xl leading-relaxed italic text-[#0F4C29] sm:text-2xl">
                « {ABOUT_CONTENT.editorialQuote} Merci ! »
              </blockquote>
              <p className="mt-2 text-xs text-[#5C564E]">
                Paroles d’accueil prononcées par des élèves lors d’une rencontre sur le terrain
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <motion.button
                type="button"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onNavigate('a-propos')}
                className="gh-btn-primary inline-flex min-h-[44px] items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-medium text-[#FCFBF7] shadow-xs"
              >
                <span>Découvrir notre histoire</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </motion.button>
              <motion.button
                type="button"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onNavigate('actions')}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#D6CEBE] bg-white px-5 py-2.5 text-sm font-medium text-[#1A1816] transition-colors hover:border-[#0F4C29] hover:text-[#0F4C29]"
              >
                <span>Nos actions caritatives</span>
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Section 3: Deep Forest Video Theater */}
      <section
        id="video-terrain"
        className="relative overflow-hidden bg-gradient-to-br from-[#051D10] via-[#0B3E22] to-[#176D3B] py-16 text-[#FCFBF7] lg:py-24"
      >
        <DarkSectionMotifs />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(246,213,122,0.16),transparent_65%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 left-0 h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(40,150,82,0.28),transparent_65%)]"
        />
        <div className="relative mx-auto max-w-6xl px-6">
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 text-xs font-medium tracking-wider text-[#FDE68A] uppercase">
              <Heart className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Témoignages de terrain</span>
            </div>
            <h2 className="font-serif text-3xl leading-tight font-medium text-[#FDFBF7] sm:text-4xl lg:text-5xl">
              Nos visites en images et en voix
            </h2>
            <p className="text-base leading-relaxed text-[#FDFBF7]/85 sm:text-lg">
              Ces trois vidéos documentent nos rencontres sur le terrain, l’accueil réservé par les établissements scolaires et les remises solidaires effectuées auprès des élèves.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {/* Video 1: Welcome Speech */}
            <div className="flex flex-col gap-5 rounded-xl border border-white/15 bg-gradient-to-b from-white/10 to-white/[0.03] p-6">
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
              <div className="space-y-2.5">
                <p className="text-xs font-medium text-[#FDE68A] uppercase">
                  Vidéo 01 · Cour d’école
                </p>
                <h3 className="font-serif text-xl font-medium text-[#FDFBF7]">
                  Le discours de bienvenue des élèves
                </h3>
                <p className="text-sm leading-relaxed text-[#FDFBF7]/85">
                  Réunis sous le soleil du matin, les élèves prennent la parole avec fierté et émotion pour accueillir notre équipe et partager leur joie.
                </p>
                <blockquote className="border-t border-white/15 pt-3 font-serif text-base italic text-[#FDE68A]">
                  « {ABOUT_CONTENT.editorialQuote} »
                </blockquote>
              </div>
            </div>

            {/* Video 2: Classroom Distribution */}
            <div className="flex flex-col gap-5 rounded-xl border border-white/15 bg-gradient-to-b from-white/10 to-white/[0.03] p-6">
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
              <div className="space-y-2.5">
                <p className="text-xs font-medium text-[#FDE68A] uppercase">
                  Vidéo 02 · Salle de classe
                </p>
                <h3 className="font-serif text-xl font-medium text-[#FDFBF7]">
                  La remise joyeuse en salle de classe
                </h3>
                <p className="text-sm leading-relaxed text-[#FDFBF7]/85">
                  Les plus jeunes élèves reçoivent chacun leur présent avec gravité et émerveillement, avant d’éclater en un grand merci à l’unisson.
                </p>
                <button
                  type="button"
                  onClick={() => onNavigate('galerie')}
                  className="inline-flex items-center gap-2 pt-2 text-sm font-medium text-[#FDE68A] underline underline-offset-4 hover:text-white"
                >
                  <span>Voir toute la galerie</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Video 3: Preschool Classroom Distribution */}
            <div className="flex flex-col gap-5 rounded-xl border border-white/15 bg-gradient-to-b from-white/10 to-white/[0.03] p-6 md:col-span-2 lg:col-span-1">
              <div className="mx-auto w-full max-w-[230px] shrink-0 overflow-hidden rounded-lg border border-white/20 bg-black shadow-xl">
                <video
                  controls
                  playsInline
                  preload="metadata"
                  poster={FIELD_MEDIA.preschoolPinkBagsClassroom}
                  className="aspect-[9/16] w-full object-cover"
                >
                  <source src={FIELD_MEDIA.preschoolMerciVideo} type="video/mp4" />
                  Votre navigateur ne prend pas en charge la lecture vidéo.
                </video>
              </div>
              <div className="space-y-2.5">
                <p className="text-xs font-medium text-[#FDE68A] uppercase">
                  Vidéo 03 · Maternelle
                </p>
                <h3 className="font-serif text-xl font-medium text-[#FDFBF7]">
                  La remise en maternelle, enfant par enfant
                </h3>
                <p className="text-sm leading-relaxed text-[#FDFBF7]/85">
                  De table en table, l’équipe remet individuellement un présent à chaque élève présent dans la classe, dans un esprit d’inclusion et de respect, sous les remerciements des enfants.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: Sequential Photo Moments */}
      <section className="mx-auto max-w-6xl px-6 py-16 lg:py-20">
        <div className="flex flex-col justify-between gap-4 border-b border-[#E5DDD0] pb-6 md:flex-row md:items-end">
          <div className="space-y-2">
            <p className="text-xs font-medium tracking-wider text-[#0F4C29] uppercase">
              Actions de terrain
            </p>
            <h2 className="font-serif text-3xl font-medium text-[#1A1816] sm:text-4xl">
              Moments clés de nos visites en images
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('galerie')}
            className="inline-flex items-center gap-2 self-start text-sm font-medium text-[#0F4C29] underline underline-offset-4 hover:text-[#166534] md:self-auto"
          >
            <span>Voir les {GALLERY_SLOTS.length} photos et vidéos dans la galerie</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mx-auto mt-10 max-w-5xl space-y-12">
          {featuredHomePhotos.map((item) => {
            const isPortrait = item.aspectRatio === '9:16' || item.aspectRatio === '3:4';
            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -3 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="overflow-hidden rounded-xl border border-[#E5DDD0] bg-gradient-to-br from-white/80 via-[#FDFBF7]/75 to-[#F5F9F6]/75 p-5 shadow-xs backdrop-blur-[2px] transition-all duration-300 hover:border-[#0F4C29]/35 hover:shadow-md sm:p-7"
              >
                {isPortrait ? (
                  <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
                    <div className="lg:col-span-6">
                      <MediaFrame
                        src={item.mediaUrl}
                        alt={item.title}
                        aspectRatio={item.aspectRatio}
                        imagePosition={item.imagePosition}
                        onClick={() => openLightboxById(item.id)}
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
                        onClick={() => openLightboxById(item.id)}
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
                      onClick={() => openLightboxById(item.id)}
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
                        onClick={() => openLightboxById(item.id)}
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

      {/* Section 5: Identified Establishments & Exact Reach Numbers (Without Images) */}
      <section id="portee-actions" className="mx-auto max-w-6xl px-6 pb-16 pt-4 lg:pb-20">
        <div className="flex flex-col justify-between gap-4 border-b border-[#E5DDD0] pb-6 md:flex-row md:items-end">
          <div className="space-y-2">
            <p className="text-xs font-medium tracking-wider text-[#0F4C29] uppercase">
              Chaque vie rencontrée compte
            </p>
            <h2 className="font-serif text-3xl font-medium text-[#1A1816] sm:text-4xl">
              14 écoles et l’orphelinat Le Bon Berger
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#5C564E]">
            Voici l’aperçu global en images de nos visites, suivi de la liste écrite des 14 écoles et de l’orphelinat Le Bon Berger accompagnés de leurs effectifs.
          </p>
        </div>

        <div className="mt-8">
          <SchoolsCollageFrame compact />
        </div>

        <div className="mt-8 divide-y divide-[#E5DDD0] overflow-hidden rounded-xl border border-[#E5DDD0] bg-gradient-to-b from-white/80 to-[#FCFBF8]/76 shadow-xs backdrop-blur-[2px]">
          {identifiedReachSchools.map((school) => (
            <div
              key={school.id}
              className="flex flex-col justify-between gap-4 px-6 py-5 transition-all duration-200 hover:bg-gradient-to-r hover:from-[#EFF6F2] hover:to-transparent sm:flex-row sm:items-center sm:px-8"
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
                <h3 className="font-serif text-xl font-medium text-[#1A1816] sm:text-2xl">
                  {school.name}
                </h3>
              </div>

              <div className="sm:text-right">
                {school.reachedCount !== undefined ? (
                  <div className="space-y-0.5">
                    <p className="inline-flex items-center gap-2 font-serif text-2xl font-semibold text-[#0F4C29] tabular-nums sm:text-2xl">
                      <Users className="h-4 w-4 shrink-0 sm:hidden" aria-hidden="true" />
                      <span>Effectif : {school.reachedCount}</span>
                    </p>
                    <p className="text-xs tracking-wider text-[#5C564E] uppercase">
                      {school.reachedUnit}
                    </p>
                  </div>
                ) : (
                  <p className="text-sm font-medium text-[#5C564E]">
                    Établissement visité à {school.location}
                  </p>
                )}
              </div>
            </div>
          ))}
          <div className="flex flex-col justify-between gap-2 bg-gradient-to-r from-[#EFF6F2]/80 via-[#FDFBF7]/76 to-[#FBF5E9]/80 px-6 py-5 sm:flex-row sm:items-center sm:px-8">
            <p className="text-sm font-medium text-[#1A1816]">
              Total (14 écoles et l’orphelinat Le Bon Berger)
            </p>
            <p className="font-serif text-2xl font-semibold text-[#0F4C29] tabular-nums">
              {totalIdentifiedReach.toLocaleString('fr-FR')} enfants et élèves
            </p>
          </div>
        </div>

        <div className="mt-8 flex justify-end">
          <motion.button
            type="button"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => onNavigate('ecoles')}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-gradient-to-r from-[#0F4C29] to-[#1A6B3C] px-5 py-2.5 text-sm font-medium text-[#FDFBF7] shadow-xs transition-all hover:from-[#145C32] hover:to-[#22854B] hover:shadow-md"
          >
            <span>Consulter Écoles et orphelinat</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </motion.button>
        </div>
      </section>

      {/* Section 6: Closing Invitation */}
      <section className="relative overflow-hidden border-t border-[#CFE0D4] bg-gradient-to-br from-[#E9F3EC]/55 via-[#FCFBF7]/45 to-[#FAF1DC]/55 py-16 lg:py-20">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <p className="text-xs font-semibold tracking-wider text-[#B45309] uppercase">
            Poursuivre l’élan du cœur
          </p>
          <h2 className="mt-3 font-serif text-3xl font-medium text-[#141C16] sm:text-4xl">
            Et si nous continuions à semer ces sourires ensemble ?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[#4B5A4F]">
            {SITE_IDENTITY.missionStatement}
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <motion.button
              type="button"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => onNavigate('contact')}
              className="gh-btn-primary inline-flex min-h-[44px] items-center justify-center rounded-lg px-6 py-2.5 text-sm font-medium text-[#FCFBF7] shadow-xs"
            >
              Écrire à l’équipe
            </motion.button>
            <motion.button
              type="button"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => onNavigate('a-propos')}
              className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-[#C9D9CE] bg-white px-6 py-2.5 text-sm font-medium text-[#141C16] transition-colors hover:border-[#1B7A43] hover:text-[#0F4C29]"
            >
              À propos de Fondation Green Hand coop CA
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
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#062012]/88 p-4 backdrop-blur-md sm:p-6"
            onClick={() => setLightboxIndex(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
              className="relative max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-[#CFE0D4] bg-gradient-to-b from-white via-[#FCFDF9] to-[#EFF6F1] p-5 shadow-2xl sm:p-8"
              onClick={(e) => e.stopPropagation()}
            >
              <div aria-hidden="true" className="gh-accent-line absolute inset-x-0 top-0 h-[3px]" />
              <div className="flex items-start justify-between gap-4 border-b border-[#D5E1D8] pb-4 pt-1">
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
