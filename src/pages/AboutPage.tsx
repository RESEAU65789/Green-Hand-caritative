import {
  ArrowRight,
  Ear,
  GraduationCap,
  HeartHandshake,
  Sun,
  Users,
} from 'lucide-react';
import { motion } from 'motion/react';
import { ObjectiveIconKey, PageId } from '../types/greenland';
import { ABOUT_CONTENT, FIELD_MEDIA } from '../data/greenlandContent';
import { MediaFrame } from '../components/MediaFrame';

const OBJECTIVE_ICONS: Record<ObjectiveIconKey, typeof HeartHandshake> = {
  heartHandshake: HeartHandshake,
  ear: Ear,
  users: Users,
  graduationCap: GraduationCap,
  sun: Sun,
};

interface AboutPageProps {
  onNavigate: (page: PageId) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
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
        <span className="text-[#1A1816]">À propos de Fondation Green Hand coop CA</span>
      </nav>

      <header className="max-w-3xl space-y-4 pb-8">
        <p className="text-xs font-semibold tracking-wider text-[#B45309] uppercase">
          Identité &amp; Vocation sociale
        </p>
        <h1 className="gh-text-gradient font-serif text-4xl font-medium tracking-tight sm:text-5xl">
          À propos de Fondation Green Hand coop CA
        </h1>
        <p className="text-base leading-relaxed text-[#4B5A4F] sm:text-lg">
          {ABOUT_CONTENT.visionTitle}
        </p>
        <div aria-hidden="true" className="gh-accent-line mt-6 h-[2px] w-28 rounded-full" />
      </header>

      <section className="mt-12 grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-7">
          <h2 className="font-serif text-3xl font-medium text-[#1A1816]">
            Une présence humaine, sincère et proche des enfants
          </h2>
          <p className="max-w-prose text-base leading-relaxed text-[#1A1816] first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:font-serif first-letter:text-5xl first-letter:font-medium first-letter:text-[#0F4C29]">
            {ABOUT_CONTENT.visionBody}
          </p>
          <p className="max-w-prose text-base leading-relaxed text-[#5C564E]">
            Sur le terrain, nos visites sont autant d’occasions de tisser des liens durables avec les équipes enseignantes, de saluer le courage des familles et de rappeler à chaque enfant qu’il mérite attention, respect et encouragement.
          </p>

          <div className="border-y border-[#E5DDD0] py-6">
            <p className="font-serif text-xl italic text-[#0F4C29]">
              « {ABOUT_CONTENT.editorialQuote} »
            </p>
          </div>
        </div>

        <div className="lg:col-span-5">
          <MediaFrame
            src={FIELD_MEDIA.teamInclusiveVisit}
            alt="Membres de l’équipe Fondation Green Hand coop CA en visite solidaire auprès des enfants"
            aspectRatio="9:16"
            imagePosition="top"
            figureLabel="Sur le terrain"
            caption="L’équipe Fondation Green Hand coop CA à l’écoute des enfants et des familles, dans un esprit d’accueil et d’inclusion."
          />
        </div>
      </section>

      <section className="mt-16 border-t border-[#E5DDD0] pt-14">
        <div className="max-w-2xl space-y-2">
          <p className="text-xs font-medium tracking-wider text-[#B45309] uppercase">
            Ce qui nous guide
          </p>
          <h2 className="font-serif text-3xl font-medium text-[#1A1816]">
            Nos valeurs fondamentales
          </h2>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          {ABOUT_CONTENT.values.map((val, idx) => (
            <motion.div
              key={val.index}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -3 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
              className="rounded-xl border border-[#E5DDD0] bg-gradient-to-br from-white/80 via-[#FDFBF7]/75 to-[#F4F8F5]/75 p-7 shadow-xs backdrop-blur-[2px] transition-all duration-300 hover:border-[#0F4C29]/35 hover:shadow-md"
            >
              <p className="text-xs font-medium text-[#B45309] tabular-nums">
                {val.index}.
              </p>
              <h3 className="mt-2 font-serif text-2xl font-medium text-[#1A1816]">
                {val.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#5C564E]">
                {val.description}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="mt-16 border-t border-[#E5DDD0] pt-14">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
          <div className="space-y-5 lg:sticky lg:top-24 lg:col-span-5">
            <div className="space-y-3">
              <p className="text-xs font-medium tracking-wider text-[#B45309] uppercase">
                Notre boussole personnelle
              </p>
              <h2 className="font-serif text-3xl leading-tight font-medium text-[#1A1816] sm:text-4xl">
                Nos objectifs sur le terrain
              </h2>
              <p className="max-w-prose text-sm leading-relaxed text-[#5C564E] sm:text-base">
                {ABOUT_CONTENT.objectivesIntro}
              </p>
            </div>
            <MediaFrame
              src={FIELD_MEDIA.toddlerHopefulPortrait}
              alt="Jeune enfant accueilli lors d’une visite solidaire de Fondation Green Hand coop CA"
              aspectRatio="9:16"
              imagePosition="top"
              caption="Chaque initiative vise à accompagner durablement les enfants et les établissements visités."
            />
          </div>

          <div className="lg:col-span-7">
            <ol className="space-y-5">
              {ABOUT_CONTENT.objectives.map((objective, idx) => {
                const Icon = OBJECTIVE_ICONS[objective.iconKey];
                return (
                  <motion.li
                    key={objective.index}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    whileHover={{ y: -3 }}
                    viewport={{ once: true, margin: '-30px' }}
                    transition={{
                      duration: 0.35,
                      delay: idx * 0.05,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="group relative overflow-hidden rounded-xl border border-[#E5DDD0] bg-gradient-to-br from-white/80 via-[#FDFBF7]/75 to-[#F3F8F4]/75 p-6 shadow-xs backdrop-blur-[2px] transition-all duration-300 hover:border-[#0F4C29]/40 hover:shadow-md sm:p-7"
                  >
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#0F4C29]/40 to-[#B45309]/40 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    />

                    <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:gap-5">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-[#0F4C29] to-[#1A6B3C] text-[#FDFBF7] shadow-xs transition-transform duration-300 group-hover:scale-105">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>

                      <div className="min-w-0 flex-1 space-y-2.5">
                        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs">
                          <span className="font-semibold text-[#0F4C29] tabular-nums">
                            {objective.index}.
                          </span>
                          <span className="font-medium tracking-wider text-[#B45309] uppercase">
                            {objective.focusLabel}
                          </span>
                          <span aria-hidden="true" className="text-[#C7BEB0]">
                            ·
                          </span>
                          <span className="text-[#5C564E]">
                            {objective.horizon}
                          </span>
                        </div>

                        <h3 className="font-serif text-xl leading-snug font-medium text-[#1A1816] sm:text-2xl">
                          {objective.title}
                        </h3>

                        <p className="text-sm leading-relaxed text-[#4A453E] sm:text-[0.95rem]">
                          {objective.description}
                        </p>

                        <p className="border-t border-[#E5DDD0]/80 pt-3 font-serif text-[0.95rem] italic text-[#0F4C29]">
                          « {objective.promise} »
                        </p>
                      </div>
                    </div>
                  </motion.li>
                );
              })}
            </ol>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="mt-8 rounded-xl border border-[#D8E5DC] bg-gradient-to-r from-[#EFF6F2]/78 via-[#FDFBF7]/74 to-[#FBF5E9]/78 p-6 backdrop-blur-[2px]"
            >
              <p className="font-serif text-lg leading-relaxed italic text-[#0F4C29] sm:text-xl">
                {ABOUT_CONTENT.objectivesSignature}
              </p>
              <p className="mt-2 text-xs font-medium tracking-wider text-[#B45309] uppercase">
                Fondation Green Hand coop CA
              </p>
            </motion.div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <motion.button
                type="button"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onNavigate('ecoles')}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-gradient-to-r from-[#0F4C29] to-[#1A6B3C] px-5 py-2.5 text-sm font-medium text-[#FDFBF7] shadow-xs transition-all hover:from-[#145C32] hover:to-[#22854B] hover:shadow-md"
              >
                <span>Découvrir nos écoles et l’orphelinat</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </motion.button>
              <motion.button
                type="button"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onNavigate('galerie')}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-[#D6CEBE] bg-white px-5 py-2.5 text-sm font-medium text-[#1A1816] transition-colors hover:border-[#0F4C29] hover:text-[#0F4C29]"
              >
                <span>Parcourir la galerie photo &amp; vidéo</span>
              </motion.button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
