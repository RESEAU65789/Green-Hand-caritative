import { ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { PageId } from '../types/greenland';
import { ABOUT_CONTENT, FIELD_MEDIA } from '../data/greenlandContent';
import { MediaFrame } from '../components/MediaFrame';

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
        <span className="text-[#1A1816]">À propos de Green Hand Œuvre Caritative</span>
      </nav>

      <header className="max-w-3xl space-y-4 border-b border-[#E5DDD0] pb-8">
        <p className="text-xs font-medium tracking-wider text-[#B45309] uppercase">
          Identité &amp; Vocation sociale
        </p>
        <h1 className="font-serif text-4xl font-medium tracking-tight text-[#1A1816] sm:text-5xl">
          À propos de Green Hand Œuvre Caritative
        </h1>
        <p className="text-base leading-relaxed text-[#5C564E] sm:text-lg">
          {ABOUT_CONTENT.visionTitle}
        </p>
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
            alt="Membres de l’équipe Green Hand Œuvre Caritative en visite solidaire auprès des enfants"
            aspectRatio="9:16"
            imagePosition="top"
            figureLabel="Sur le terrain"
            caption="L’équipe Green Hand Œuvre Caritative à l’écoute des enfants et des familles, dans un esprit d’accueil et d’inclusion."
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
              className="rounded-xl border border-[#E5DDD0] bg-gradient-to-br from-white via-[#FDFBF7] to-[#F4F8F5] p-7 shadow-xs transition-all duration-300 hover:border-[#0F4C29]/35 hover:shadow-md"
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
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-5">
            <p className="text-xs font-medium tracking-wider text-[#B45309] uppercase">
              Cap d’action
            </p>
            <h2 className="font-serif text-3xl font-medium text-[#1A1816]">
              Nos objectifs sur le terrain
            </h2>
            <MediaFrame
              src={FIELD_MEDIA.volunteerListeningChild}
              alt="Moment d’écoute attentive et de tendresse auprès d’une jeune enfant"
              aspectRatio="9:16"
              imagePosition="top"
            />
          </div>

          <div className="lg:col-span-7">
            <ol className="divide-y divide-[#E5DDD0] border-y border-[#E5DDD0]">
              {ABOUT_CONTENT.objectives.map((objective, idx) => (
                <li key={idx} className="flex items-baseline gap-5 py-5">
                  <span className="text-sm font-medium text-[#0F4C29] tabular-nums">
                    0{idx + 1}.
                  </span>
                  <p className="text-base leading-relaxed text-[#1A1816]">
                    {objective}
                  </p>
                </li>
              ))}
            </ol>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <motion.button
                type="button"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onNavigate('ecoles')}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-gradient-to-r from-[#0F4C29] to-[#1A6B3C] px-5 py-2.5 text-sm font-medium text-[#FDFBF7] shadow-xs transition-all hover:from-[#145C32] hover:to-[#22854B] hover:shadow-md"
              >
                <span>Découvrir nos écoles</span>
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
